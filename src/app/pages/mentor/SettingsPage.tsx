import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import {
  Bell,
  Clock,
  Shield,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Monitor,
  Smartphone,
  LogOut,
  Save
} from 'lucide-react';

type TabType = 'notifications' | 'availability' | 'privacy' | 'security';

export default function MentorSettingsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('notifications');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Notifications settings
  const [notifications, setNotifications] = useState({
    emailNewMessage: true,
    emailSessionReminder: true,
    emailScholarSubmission: true,
    emailWeeklySummary: false,
    appNewMessage: true,
    appSessionReminder: true,
    appScholarActivity: true,
    reminderTime: '24'
  });

  // Availability settings
  const [availabilitySettings, setAvailabilitySettings] = useState({
    defaultSessionDuration: '60',
    bufferTime: '15',
    autoAccept: false,
    maxSessionsPerWeek: '10',
    advanceBooking: '7'
  });

  // Privacy settings
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'all',
    emailVisibility: 'scholars',
    allowDirectContact: true,
    showInDirectory: true
  });

  // Security settings
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({});

  // Mock active sessions
  const activeSessions = [
    {
      id: '1',
      device: 'Chrome on MacBook Pro',
      location: 'San Francisco, CA',
      lastActive: '2 minutes ago',
      current: true
    },
    {
      id: '2',
      device: 'Safari on iPhone 13',
      location: 'San Francisco, CA',
      lastActive: '3 hours ago',
      current: false
    },
    {
      id: '3',
      device: 'Chrome on Windows',
      location: 'San Jose, CA',
      lastActive: '2 days ago',
      current: false
    }
  ];

  const handleSaveNotifications = () => {
    console.log('Saving notifications:', notifications);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleSaveAvailability = () => {
    console.log('Saving availability:', availabilitySettings);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleSavePrivacy = () => {
    console.log('Saving privacy:', privacySettings);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const validatePassword = () => {
    const errors: Record<string, string> = {};

    if (!passwordForm.currentPassword) {
      errors.currentPassword = 'Current password is required';
    }
    if (!passwordForm.newPassword) {
      errors.newPassword = 'New password is required';
    } else if (passwordForm.newPassword.length < 8) {
      errors.newPassword = 'Password must be at least 8 characters';
    }
    if (!passwordForm.confirmPassword) {
      errors.confirmPassword = 'Please confirm your new password';
    } else if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChangePassword = () => {
    if (!validatePassword()) {
      return;
    }

    console.log('Changing password');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleLogoutDevice = (sessionId: string) => {
    console.log('Logging out session:', sessionId);
  };

  const handleLogoutAllDevices = () => {
    if (confirm('Are you sure you want to logout from all devices except this one?')) {
      console.log('Logging out all devices');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  const tabs = [
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'availability', label: 'Availability & Sessions', icon: Clock },
    { id: 'privacy', label: 'Privacy', icon: Eye },
    { id: 'security', label: 'Security', icon: Shield }
  ];

  return (
    <MentorLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-600">
            Manage your account preferences and settings
          </p>
        </div>

        {/* Success Toast */}
        {showSuccess && (
          <div className="fixed top-20 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50 animate-in slide-in-from-right">
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">Settings saved successfully!</span>
          </div>
        )}

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Tabs Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 p-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Notification Preferences</h2>

                <div className="space-y-8">
                  {/* Email Notifications */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Bell className="w-4 h-4 text-blue-600" />
                      Email Notifications
                    </h3>
                    <div className="space-y-4">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifications.emailNewMessage}
                          onChange={(e) => setNotifications({ ...notifications, emailNewMessage: e.target.checked })}
                          className="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">New Messages</p>
                          <p className="text-sm text-gray-600">Get notified when scholars send you a message</p>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifications.emailSessionReminder}
                          onChange={(e) => setNotifications({ ...notifications, emailSessionReminder: e.target.checked })}
                          className="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">Session Reminders</p>
                          <p className="text-sm text-gray-600">Receive reminders before scheduled sessions</p>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifications.emailScholarSubmission}
                          onChange={(e) => setNotifications({ ...notifications, emailScholarSubmission: e.target.checked })}
                          className="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">Scholar Submissions</p>
                          <p className="text-sm text-gray-600">Notify when scholars submit work for review</p>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifications.emailWeeklySummary}
                          onChange={(e) => setNotifications({ ...notifications, emailWeeklySummary: e.target.checked })}
                          className="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">Weekly Summary</p>
                          <p className="text-sm text-gray-600">Get a weekly summary of your mentoring activities</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* In-App Notifications */}
                  <div className="pt-6 border-t border-gray-200">
                    <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Monitor className="w-4 h-4 text-blue-600" />
                      In-App Notifications
                    </h3>
                    <div className="space-y-4">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifications.appNewMessage}
                          onChange={(e) => setNotifications({ ...notifications, appNewMessage: e.target.checked })}
                          className="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">New Messages</p>
                          <p className="text-sm text-gray-600">Show notification badge for new messages</p>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifications.appSessionReminder}
                          onChange={(e) => setNotifications({ ...notifications, appSessionReminder: e.target.checked })}
                          className="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">Session Reminders</p>
                          <p className="text-sm text-gray-600">Display upcoming session alerts</p>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifications.appScholarActivity}
                          onChange={(e) => setNotifications({ ...notifications, appScholarActivity: e.target.checked })}
                          className="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">Scholar Activity</p>
                          <p className="text-sm text-gray-600">Notify about scholar milestone completions</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Reminder Timing */}
                  <div className="pt-6 border-t border-gray-200">
                    <h3 className="text-sm font-semibold text-gray-900 mb-4">Session Reminder Timing</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Send reminders before sessions
                      </label>
                      <select
                        value={notifications.reminderTime}
                        onChange={(e) => setNotifications({ ...notifications, reminderTime: e.target.value })}
                        className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="15">15 minutes before</option>
                        <option value="30">30 minutes before</option>
                        <option value="60">1 hour before</option>
                        <option value="120">2 hours before</option>
                        <option value="24">24 hours before</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-6 border-t border-gray-200 mt-6">
                  <button
                    onClick={handleSaveNotifications}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    Save Preferences
                  </button>
                </div>
              </div>
            )}

            {/* Availability & Sessions Tab */}
            {activeTab === 'availability' && (
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Availability & Session Settings</h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Default Session Duration
                    </label>
                    <select
                      value={availabilitySettings.defaultSessionDuration}
                      onChange={(e) => setAvailabilitySettings({ ...availabilitySettings, defaultSessionDuration: e.target.value })}
                      className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="30">30 minutes</option>
                      <option value="45">45 minutes</option>
                      <option value="60">60 minutes</option>
                      <option value="90">90 minutes</option>
                      <option value="120">120 minutes</option>
                    </select>
                    <p className="text-sm text-gray-500 mt-1">
                      Standard length for your mentoring sessions
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Buffer Time Between Sessions
                    </label>
                    <select
                      value={availabilitySettings.bufferTime}
                      onChange={(e) => setAvailabilitySettings({ ...availabilitySettings, bufferTime: e.target.value })}
                      className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="0">No buffer</option>
                      <option value="10">10 minutes</option>
                      <option value="15">15 minutes</option>
                      <option value="30">30 minutes</option>
                    </select>
                    <p className="text-sm text-gray-500 mt-1">
                      Minimum break time between consecutive sessions
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maximum Sessions Per Week
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={availabilitySettings.maxSessionsPerWeek}
                      onChange={(e) => setAvailabilitySettings({ ...availabilitySettings, maxSessionsPerWeek: e.target.value })}
                      className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Limit the number of sessions you can schedule per week
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Advance Booking Window
                    </label>
                    <select
                      value={availabilitySettings.advanceBooking}
                      onChange={(e) => setAvailabilitySettings({ ...availabilitySettings, advanceBooking: e.target.value })}
                      className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="1">1 day in advance</option>
                      <option value="3">3 days in advance</option>
                      <option value="7">7 days in advance</option>
                      <option value="14">14 days in advance</option>
                      <option value="30">30 days in advance</option>
                    </select>
                    <p className="text-sm text-gray-500 mt-1">
                      Minimum notice required for session bookings
                    </p>
                  </div>

                  <div className="pt-6 border-t border-gray-200">
                    <h3 className="text-sm font-semibold text-gray-900 mb-4">Auto-Accept Rules</h3>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={availabilitySettings.autoAccept}
                        onChange={(e) => setAvailabilitySettings({ ...availabilitySettings, autoAccept: e.target.checked })}
                        className="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <div>
                        <p className="font-medium text-gray-900">Auto-accept session requests</p>
                        <p className="text-sm text-gray-600">
                          Automatically accept session requests from assigned scholars during your available hours
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end pt-6 border-t border-gray-200 mt-6">
                  <button
                    onClick={handleSaveAvailability}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    Save Settings
                  </button>
                </div>
              </div>
            )}

            {/* Privacy Tab */}
            {activeTab === 'privacy' && (
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Privacy Settings</h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Profile Visibility
                    </label>
                    <select
                      value={privacySettings.profileVisibility}
                      onChange={(e) => setPrivacySettings({ ...privacySettings, profileVisibility: e.target.value })}
                      className="w-full md:w-96 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">Everyone on platform</option>
                      <option value="scholars">My assigned scholars only</option>
                      <option value="admins">Platform administrators only</option>
                    </select>
                    <p className="text-sm text-gray-500 mt-1">
                      Control who can view your mentor profile
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Visibility
                    </label>
                    <select
                      value={privacySettings.emailVisibility}
                      onChange={(e) => setPrivacySettings({ ...privacySettings, emailVisibility: e.target.value })}
                      className="w-full md:w-96 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="public">Public (visible to all)</option>
                      <option value="scholars">My assigned scholars only</option>
                      <option value="hidden">Hidden (platform messages only)</option>
                    </select>
                    <p className="text-sm text-gray-500 mt-1">
                      Who can see your email address
                    </p>
                  </div>

                  <div className="pt-6 border-t border-gray-200">
                    <div className="space-y-4">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={privacySettings.allowDirectContact}
                          onChange={(e) => setPrivacySettings({ ...privacySettings, allowDirectContact: e.target.checked })}
                          className="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">Allow direct contact</p>
                          <p className="text-sm text-gray-600">
                            Let scholars contact you directly via email or phone
                          </p>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={privacySettings.showInDirectory}
                          onChange={(e) => setPrivacySettings({ ...privacySettings, showInDirectory: e.target.checked })}
                          className="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">Show in mentor directory</p>
                          <p className="text-sm text-gray-600">
                            Display your profile in the platform's mentor directory
                          </p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex gap-3">
                      <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-900 mb-1">Privacy Notice</p>
                        <p className="text-sm text-blue-700">
                          Your privacy is important. Platform administrators may still access your information for platform management purposes.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-6 border-t border-gray-200 mt-6">
                  <button
                    onClick={handleSavePrivacy}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    Save Settings
                  </button>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                {/* Change Password */}
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Change Password</h2>

                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={passwordForm.currentPassword}
                          onChange={(e) => {
                            setPasswordForm({ ...passwordForm, currentPassword: e.target.value });
                            if (passwordErrors.currentPassword) {
                              setPasswordErrors({ ...passwordErrors, currentPassword: '' });
                            }
                          }}
                          className={`w-full px-4 py-2 border rounded-lg pr-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            passwordErrors.currentPassword ? 'border-red-300' : 'border-gray-300'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {passwordErrors.currentPassword && (
                        <p className="text-sm text-red-600 mt-1">{passwordErrors.currentPassword}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        New Password
                      </label>
                      <div className="relative">
                        <input
                          type={showNewPassword ? 'text' : 'password'}
                          value={passwordForm.newPassword}
                          onChange={(e) => {
                            setPasswordForm({ ...passwordForm, newPassword: e.target.value });
                            if (passwordErrors.newPassword) {
                              setPasswordErrors({ ...passwordErrors, newPassword: '' });
                            }
                          }}
                          className={`w-full px-4 py-2 border rounded-lg pr-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            passwordErrors.newPassword ? 'border-red-300' : 'border-gray-300'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {passwordErrors.newPassword && (
                        <p className="text-sm text-red-600 mt-1">{passwordErrors.newPassword}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Confirm New Password
                      </label>
                      <div className="relative">
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={passwordForm.confirmPassword}
                          onChange={(e) => {
                            setPasswordForm({ ...passwordForm, confirmPassword: e.target.value });
                            if (passwordErrors.confirmPassword) {
                              setPasswordErrors({ ...passwordErrors, confirmPassword: '' });
                            }
                          }}
                          className={`w-full px-4 py-2 border rounded-lg pr-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            passwordErrors.confirmPassword ? 'border-red-300' : 'border-gray-300'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {passwordErrors.confirmPassword && (
                        <p className="text-sm text-red-600 mt-1">{passwordErrors.confirmPassword}</p>
                      )}
                    </div>

                    <button
                      onClick={handleChangePassword}
                      className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
                    >
                      <Lock className="w-4 h-4" />
                      Change Password
                    </button>
                  </div>
                </div>

                {/* Active Sessions */}
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">Active Sessions</h2>
                    <button
                      onClick={handleLogoutAllDevices}
                      className="px-4 py-2 text-sm border border-red-200 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
                    >
                      Logout All Devices
                    </button>
                  </div>

                  <div className="space-y-3">
                    {activeSessions.map((session) => (
                      <div
                        key={session.id}
                        className="flex items-start justify-between p-4 border border-gray-200 rounded-lg"
                      >
                        <div className="flex gap-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            {session.device.includes('iPhone') ? (
                              <Smartphone className="w-5 h-5 text-blue-600" />
                            ) : (
                              <Monitor className="w-5 h-5 text-blue-600" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-gray-900">{session.device}</p>
                              {session.current && (
                                <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-medium">
                                  Current
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">{session.location}</p>
                            <p className="text-xs text-gray-500 mt-1">Last active: {session.lastActive}</p>
                          </div>
                        </div>
                        {!session.current && (
                          <button
                            onClick={() => handleLogoutDevice(session.id)}
                            className="px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
                          >
                            Logout
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex gap-3">
                      <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-yellow-900 mb-1">Security Tip</p>
                        <p className="text-sm text-yellow-700">
                          If you see an unfamiliar device, logout from that session immediately and change your password.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </MentorLayout>
  );
}
