import { AdminLayout } from '@/app/components/AdminLayout';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { adminAPI } from '@/app/utils/api';
import { toast } from 'sonner';
import {
  Settings, Shield, Users, Bell, Lock, Globe,
  Mail, Save, ChevronRight, Info, CheckCircle
} from 'lucide-react';

const defaultSettings = {
  // Role Permissions
  mentorCanViewAllMentees: true,
  menteeCanSearchMentors: false,
  memberDirectoryPublic: false,
  autoApproveMentors: false,
  autoApproveMentees: false,

  // Platform Settings
  platformName: 'Bahujan Scholars',
  supportEmail: 'support@bahujanscholars.org',
  maxMenteesPerMentor: 5,
  sessionDuration: 60,

  // Notification Settings
  emailNotifications: true,
  mentorApprovalNotify: true,
  menteeApprovalNotify: true,
  newUserNotify: true,
};

export default function AdminSettingsPage() {
  const [showSaveNotification, setShowSaveNotification] = useState(false);
  const [settings, setSettings] = useState(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      setLoading(true);
      const response = await adminAPI.getSettings();
      if (response.success) {
        setSettings({ ...defaultSettings, ...response.settings });
      } else {
        toast.error(response.error || 'Failed to load settings');
      }
      setLoading(false);
    };

    fetchSettings();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    const response = await adminAPI.updateSettings(settings);
    if (response.success) {
      setSettings({ ...defaultSettings, ...response.settings });
      setShowSaveNotification(true);
      setTimeout(() => setShowSaveNotification(false), 3000);
    } else {
      toast.error(response.error || 'Failed to save settings');
    }
    setSaving(false);
  };

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const updateNumericSetting = (key: 'maxMenteesPerMentor' | 'sessionDuration', value: string, fallback: number) => {
    const parsed = Number.parseInt(value, 10);
    if (!Number.isFinite(parsed)) {
      updateSetting(key, fallback);
      return;
    }

    updateSetting(key, parsed);
  };

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link to="/admin" className="hover:text-blue-600">Dashboard</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Settings</span>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Controls</h1>
          <p className="text-gray-600">
            {loading ? 'Loading saved settings...' : 'Manage role-based permissions and platform settings'}
          </p>
        </div>

        {/* Save Notification */}
        {showSaveNotification && (
          <div className="fixed top-4 right-4 z-50 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3 flex items-center gap-3 shadow-lg animate-in slide-in-from-top-2">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-900">Settings saved successfully!</span>
          </div>
        )}

        <div className="space-y-6">
          {/* Role-Based Permissions */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-blue-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Role-Based Permissions</h2>
                  <p className="text-sm text-gray-600">Control access levels for different user roles</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {/* Mentor Permissions */}
              <div className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Mentors can view all mentees</h3>
                  <p className="text-sm text-gray-600">Allow mentors to browse and view all mentee profiles</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.mentorCanViewAllMentees}
                    onChange={(e) => updateSetting('mentorCanViewAllMentees', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Mentees can search mentors</h3>
                  <p className="text-sm text-gray-600">Allow mentees to search and browse mentor directory</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.menteeCanSearchMentors}
                    onChange={(e) => updateSetting('menteeCanSearchMentors', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Public member directory</h3>
                  <p className="text-sm text-gray-600">Make member directory visible to unauthenticated users</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.memberDirectoryPublic}
                    onChange={(e) => updateSetting('memberDirectoryPublic', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              {/* Auto Approval */}
              <div className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Auto-approve mentors</h3>
                  <p className="text-sm text-gray-600">Automatically approve mentor applications without manual review</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.autoApproveMentors}
                    onChange={(e) => updateSetting('autoApproveMentors', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-start justify-between py-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Auto-approve mentees</h3>
                  <p className="text-sm text-gray-600">Automatically approve mentee applications without manual review</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.autoApproveMentees}
                    onChange={(e) => updateSetting('autoApproveMentees', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Platform Settings */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-emerald-50 to-emerald-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center">
                  <Settings className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Platform Settings</h2>
                  <p className="text-sm text-gray-600">Configure basic platform parameters</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Platform Name
                </label>
                <input
                  type="text"
                  value={settings.platformName}
                  onChange={(e) => updateSetting('platformName', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Support Email
                </label>
                <input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => updateSetting('supportEmail', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Max Mentees per Mentor
                  </label>
                  <input
                    type="number"
                    value={settings.maxMenteesPerMentor}
                    onChange={(e) => updateNumericSetting('maxMenteesPerMentor', e.target.value, defaultSettings.maxMenteesPerMentor)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    min="1"
                    max="20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Session Duration (minutes)
                  </label>
                  <input
                    type="number"
                    value={settings.sessionDuration}
                    onChange={(e) => updateNumericSetting('sessionDuration', e.target.value, defaultSettings.sessionDuration)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    min="15"
                    step="15"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-purple-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-600 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Notification Settings</h2>
                  <p className="text-sm text-gray-600">Configure email notifications for admin events</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Email notifications</h3>
                  <p className="text-sm text-gray-600">Receive email alerts for important events</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.emailNotifications}
                    onChange={(e) => updateSetting('emailNotifications', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>

              <div className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Mentor approval notifications</h3>
                  <p className="text-sm text-gray-600">Get notified when new mentor applications are submitted</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.mentorApprovalNotify}
                    onChange={(e) => updateSetting('mentorApprovalNotify', e.target.checked)}
                    disabled={!settings.emailNotifications}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600 peer-disabled:opacity-50"></div>
                </label>
              </div>

              <div className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Mentee approval notifications</h3>
                  <p className="text-sm text-gray-600">Get notified when new mentee applications are submitted</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.menteeApprovalNotify}
                    onChange={(e) => updateSetting('menteeApprovalNotify', e.target.checked)}
                    disabled={!settings.emailNotifications}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600 peer-disabled:opacity-50"></div>
                </label>
              </div>

              <div className="flex items-start justify-between py-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">New user notifications</h3>
                  <p className="text-sm text-gray-600">Get notified when new users register on the platform</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={settings.newUserNotify}
                    onChange={(e) => updateSetting('newUserNotify', e.target.checked)}
                    disabled={!settings.emailNotifications}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600 peer-disabled:opacity-50"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end gap-4 pt-4">
            <Link
              to="/admin"
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors"
            >
              Cancel
            </Link>
            <button
              onClick={handleSave}
              disabled={saving || loading}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
