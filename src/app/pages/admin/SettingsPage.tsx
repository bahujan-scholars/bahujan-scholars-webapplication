import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import {
  Shield, Users, CheckCircle, Settings, Bell, Lock,
  Clock, Activity, AlertTriangle, Sparkles, Save, Info,
  ChevronRight, History, FileText, ArrowRight, Zap,
  MessageSquare, Upload, PauseCircle, GraduationCap,
  Target, BookOpen, Calendar, TrendingUp, Brain
} from 'lucide-react';

type TabType = 'overview' | 'mentor-rules' | 'scholar-rules' | 'approvals' | 'business' | 'security';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [toastMessage, setToastMessage] = useState('');
  
  // Mentor Rules
  const [maxScholarsPerMentor, setMaxScholarsPerMentor] = useState('5');
  const [allowedMentoringTypes, setAllowedMentoringTypes] = useState({
    oneToOne: true,
    group: true,
  });
  const [sessionFrequencyLimit, setSessionFrequencyLimit] = useState('weekly');
  const [messagingPermission, setMessagingPermission] = useState('enabled');
  const [resourceUploadPermission, setResourceUploadPermission] = useState('enabled');
  const [autoPauseCondition, setAutoPauseCondition] = useState('3-missed-sessions');

  // Scholar Rules
  const [eligibilityCriteria, setEligibilityCriteria] = useState('application-review');
  const [opportunityVisibility, setOpportunityVisibility] = useState('all');
  const [courseEnrollmentPermission, setCourseEnrollmentPermission] = useState('unlimited');
  const [groupMentoringAccess, setGroupMentoringAccess] = useState('all-programs');
  const [aiRecommendations, setAiRecommendations] = useState('enabled');

  // Approval Workflows
  const [mentorApprovalFlow, setMentorApprovalFlow] = useState('manual');
  const [scholarApprovalFlow, setScholarApprovalFlow] = useState('manual');
  const [autoApprovalThreshold, setAutoApprovalThreshold] = useState('80');

  // AI & Automation
  const [matchingLogic, setMatchingLogic] = useState('ai-assisted');
  const [opportunityGeneration, setOpportunityGeneration] = useState('enabled');
  const [riskDetection, setRiskDetection] = useState('enabled');

  // Security
  const [sessionTimeout, setSessionTimeout] = useState('30');
  const [auditRetention, setAuditRetention] = useState('365');

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleSaveMentorRules = () => {
    showToast('✅ Mentor rules saved and audit logged');
  };

  const handleSaveScholarRules = () => {
    showToast('✅ Scholar rules saved and audit logged');
  };

  const handleSaveApprovalWorkflows = () => {
    showToast('✅ Approval workflows saved and audit logged');
  };

  const handleSaveAISettings = () => {
    showToast('✅ AI & automation settings saved and audit logged');
  };

  const handleSaveSecuritySettings = () => {
    showToast('✅ Security settings saved and audit logged');
  };

  const tabs = [
    { id: 'overview' as TabType, label: 'Role Overview', icon: Shield },
    { id: 'mentor-rules' as TabType, label: 'Mentor Rules', icon: Users },
    { id: 'scholar-rules' as TabType, label: 'Scholar Rules', icon: GraduationCap },
    { id: 'approvals' as TabType, label: 'Approval Workflows', icon: CheckCircle },
    { id: 'business' as TabType, label: 'AI & Automation', icon: Sparkles },
    { id: 'security' as TabType, label: 'Security & Audit', icon: Lock },
  ];

  return (
    <AdminLayout>
      <div className="p-6 max-w-[1400px] mx-auto">
        {/* Toast */}
        {toastMessage && (
          <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
            <CheckCircle className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings & Roles</h1>
          <p className="text-gray-600 mb-3">Configure platform rules, workflows, and system behavior</p>
          <div className="text-sm text-gray-500">
            Last updated by <span className="font-semibold text-gray-700">Admin User</span> on <span className="font-semibold">Jan 24, 2026</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 font-semibold text-sm whitespace-nowrap transition-colors flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {/* TAB 1: Role Overview (READ-ONLY) */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* System Notice */}
              <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-blue-900 mb-2">System-Defined Roles</h3>
                    <p className="text-blue-800 mb-2">
                      Roles are immutable platform identities that ensure fairness, accountability, and AI accuracy.
                    </p>
                    <p className="text-blue-800 font-semibold">
                      Admins configure rules and workflows that govern how each role behaves.
                    </p>
                  </div>
                </div>
              </div>

              {/* Mentor Role Card */}
              <div className="bg-white rounded-xl border-2 border-green-300 overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-green-50 to-teal-50 border-b-2 border-green-300 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Users className="w-6 h-6 text-green-600" />
                        <h3 className="text-2xl font-bold text-gray-900">Mentor</h3>
                        <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-300 rounded-full text-xs font-bold uppercase">
                          System Role
                        </span>
                      </div>
                      <p className="text-gray-700 font-medium">Guides scholars via mentoring</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">Fixed Abilities</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Target className="w-5 h-5 text-green-600" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">Mentor scholars</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-green-600" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">Conduct sessions</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-green-600" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">Submit notes</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('mentor-rules')}
                    className="w-full px-6 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    Configure Mentor Rules
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Scholar Role Card */}
              <div className="bg-white rounded-xl border-2 border-purple-300 overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-b-2 border-purple-300 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <GraduationCap className="w-6 h-6 text-purple-600" />
                        <h3 className="text-2xl font-bold text-gray-900">Scholar</h3>
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 border border-purple-300 rounded-full text-xs font-bold uppercase">
                          System Role
                        </span>
                      </div>
                      <p className="text-gray-700 font-medium">Approved beneficiary receiving mentorship</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">Fixed Abilities</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-purple-600" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">Receive mentoring</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-purple-600" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">Attend sessions</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('scholar-rules')}
                    className="w-full px-6 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    Configure Scholar Rules
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Admin & Community Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Shield className="w-6 h-6 text-blue-600" />
                    <h4 className="text-lg font-bold text-gray-900">Admin</h4>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">SYSTEM</span>
                  </div>
                  <p className="text-sm text-gray-700">
                    Full platform governance. Configure all rules, workflows, and system behavior.
                  </p>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Users className="w-6 h-6 text-gray-600" />
                    <h4 className="text-lg font-bold text-gray-900">Community Member</h4>
                    <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs font-bold rounded">SYSTEM</span>
                  </div>
                  <p className="text-sm text-gray-700">
                    Public participant with access to events, resources, and limited opportunities.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Mentor Rules */}
          {activeTab === 'mentor-rules' && (
            <div className="space-y-6">
              {/* Back Button */}
              <button
                onClick={() => setActiveTab('overview')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-semibold transition-colors"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
                Back to Role Overview
              </button>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-green-900">
                  Configure behavioral rules and limits for all mentors. These rules ensure quality mentorship and platform sustainability.
                </p>
              </div>

              {/* Max Scholars Per Mentor */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Max Scholars per Mentor</h3>
                <p className="text-sm text-gray-600 mb-4">Set the maximum number of scholars a single mentor can guide simultaneously</p>
                <div className="flex items-center gap-4">
                  <input
                    type="number"
                    value={maxScholarsPerMentor}
                    onChange={(e) => setMaxScholarsPerMentor(e.target.value)}
                    className="w-32 px-4 py-2 border border-gray-300 rounded-lg text-gray-900 font-semibold focus:ring-2 focus:ring-green-500"
                    min="1"
                    max="20"
                  />
                  <span className="text-sm text-gray-600">scholars per mentor</span>
                </div>
              </div>

              {/* Allowed Mentoring Types */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Allowed Mentoring Types</h3>
                <p className="text-sm text-gray-600 mb-4">Define which mentoring formats mentors can participate in</p>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={allowedMentoringTypes.oneToOne}
                      onChange={(e) => setAllowedMentoringTypes(prev => ({ ...prev, oneToOne: e.target.checked }))}
                      className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-2 focus:ring-green-500"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">One-to-One Mentoring</p>
                      <p className="text-sm text-gray-600">Direct, personalized guidance for individual scholars</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={allowedMentoringTypes.group}
                      onChange={(e) => setAllowedMentoringTypes(prev => ({ ...prev, group: e.target.checked }))}
                      className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-2 focus:ring-green-500"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">Group Mentoring</p>
                      <p className="text-sm text-gray-600">Webinars, workshops, and collective learning sessions</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Session Frequency Limits */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Session Frequency Limits</h3>
                <p className="text-sm text-gray-600 mb-4">Minimum expected session frequency to maintain active status</p>
                <select
                  value={sessionFrequencyLimit}
                  onChange={(e) => setSessionFrequencyLimit(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-green-500"
                >
                  <option value="weekly">At least once per week</option>
                  <option value="biweekly">At least once every 2 weeks</option>
                  <option value="monthly">At least once per month</option>
                  <option value="flexible">Flexible (no minimum)</option>
                </select>
              </div>

              {/* Messaging Permissions */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Messaging Permissions</h3>
                <p className="text-sm text-gray-600 mb-4">Control mentor ability to message scholars outside of sessions</p>
                <select
                  value={messagingPermission}
                  onChange={(e) => setMessagingPermission(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-green-500"
                >
                  <option value="enabled">Enabled (unrestricted)</option>
                  <option value="assigned-only">Only assigned scholars</option>
                  <option value="approval-required">Requires scholar approval</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>

              {/* Resource Upload Permissions */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Resource Upload Permissions</h3>
                <p className="text-sm text-gray-600 mb-4">Allow mentors to upload resources to the platform</p>
                <select
                  value={resourceUploadPermission}
                  onChange={(e) => setResourceUploadPermission(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-green-500"
                >
                  <option value="enabled">Enabled (all file types)</option>
                  <option value="documents-only">Documents only (PDF, DOCX)</option>
                  <option value="approval-required">Requires admin approval</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>

              {/* Auto-Pause Conditions */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Auto-Pause Conditions</h3>
                <p className="text-sm text-gray-600 mb-4">Automatically pause mentorships when certain conditions are met</p>
                <select
                  value={autoPauseCondition}
                  onChange={(e) => setAutoPauseCondition(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-green-500"
                >
                  <option value="2-missed-sessions">After 2 missed sessions</option>
                  <option value="3-missed-sessions">After 3 missed sessions</option>
                  <option value="30-days-inactive">After 30 days of inactivity</option>
                  <option value="60-days-inactive">After 60 days of inactivity</option>
                  <option value="never">Never auto-pause</option>
                </select>
              </div>

              {/* Save Button */}
              <div className="flex items-center justify-between p-6 bg-gray-50 border border-gray-200 rounded-xl">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <History className="w-4 h-4" />
                  <span>Changes will be audit logged</span>
                </div>
                <button
                  onClick={handleSaveMentorRules}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Mentor Rules
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: Scholar Rules */}
          {activeTab === 'scholar-rules' && (
            <div className="space-y-6">
              {/* Back Button */}
              <button
                onClick={() => setActiveTab('overview')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-semibold transition-colors"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
                Back to Role Overview
              </button>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-purple-900">
                  Configure access rules and eligibility criteria for scholars. These rules ensure fair access to opportunities and resources.
                </p>
              </div>

              {/* Eligibility Criteria */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Eligibility Criteria</h3>
                <p className="text-sm text-gray-600 mb-4">Define how scholars become eligible for the platform</p>
                <select
                  value={eligibilityCriteria}
                  onChange={(e) => setEligibilityCriteria(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-purple-500"
                >
                  <option value="application-review">Application + Manual Review</option>
                  <option value="institutional-verification">Institutional Verification Required</option>
                  <option value="invitation-only">Invitation Only</option>
                  <option value="open-registration">Open Registration</option>
                </select>
              </div>

              {/* Opportunity Visibility Rules */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Opportunity Visibility Rules</h3>
                <p className="text-sm text-gray-600 mb-4">Control which opportunities scholars can see and access</p>
                <select
                  value={opportunityVisibility}
                  onChange={(e) => setOpportunityVisibility(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-purple-500"
                >
                  <option value="all">All opportunities (full access)</option>
                  <option value="academic-stage">Filtered by academic stage</option>
                  <option value="ai-matched">AI-matched to profile only</option>
                  <option value="mentor-approved">Mentor-approved only</option>
                </select>
              </div>

              {/* Course Enrollment Permissions */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Course Enrollment Permissions</h3>
                <p className="text-sm text-gray-600 mb-4">Set limits on course enrollment for scholars</p>
                <select
                  value={courseEnrollmentPermission}
                  onChange={(e) => setCourseEnrollmentPermission(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-purple-500"
                >
                  <option value="unlimited">Unlimited enrollment</option>
                  <option value="max-3-active">Max 3 active courses</option>
                  <option value="max-5-active">Max 5 active courses</option>
                  <option value="mentor-approval">Requires mentor approval</option>
                  <option value="restricted">Restricted (invite only)</option>
                </select>
              </div>

              {/* Group Mentoring Access */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Group Mentoring Access</h3>
                <p className="text-sm text-gray-600 mb-4">Define scholar access to group mentoring programs</p>
                <select
                  value={groupMentoringAccess}
                  onChange={(e) => setGroupMentoringAccess(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-purple-500"
                >
                  <option value="all-programs">All programs (unrestricted)</option>
                  <option value="academic-stage">Filtered by academic stage</option>
                  <option value="approval-required">Registration requires approval</option>
                  <option value="invitation-only">Invitation only</option>
                </select>
              </div>

              {/* AI Recommendation Settings */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">AI Recommendation Settings</h3>
                <p className="text-sm text-gray-600 mb-4">Control AI-powered personalized recommendations for scholars</p>
                <select
                  value={aiRecommendations}
                  onChange={(e) => setAiRecommendations(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-purple-500"
                >
                  <option value="enabled">Enabled (full AI recommendations)</option>
                  <option value="opportunities-only">Opportunities only</option>
                  <option value="courses-only">Courses only</option>
                  <option value="opt-in">Opt-in (scholar choice)</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>

              {/* Save Button */}
              <div className="flex items-center justify-between p-6 bg-gray-50 border border-gray-200 rounded-xl">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <History className="w-4 h-4" />
                  <span>Changes will be audit logged</span>
                </div>
                <button
                  onClick={handleSaveScholarRules}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-bold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Scholar Rules
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: Approval Workflows */}
          {activeTab === 'approvals' && (
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-blue-900">
                  Configure approval processes for mentor and scholar applications to maintain quality and safety.
                </p>
              </div>

              {/* Mentor Approval Flow */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Mentor Approval Flow</h3>
                <p className="text-sm text-gray-600 mb-4">Define the approval process for new mentor applications</p>
                <select
                  value={mentorApprovalFlow}
                  onChange={(e) => setMentorApprovalFlow(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-blue-500"
                >
                  <option value="manual">Manual Review (admin approval)</option>
                  <option value="ai-assisted">AI-Assisted Review (recommendations)</option>
                  <option value="staged">Staged (screening + interview)</option>
                  <option value="auto-qualified">Auto-approve if qualified</option>
                </select>
              </div>

              {/* Scholar Approval Flow */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Scholar Approval Flow</h3>
                <p className="text-sm text-gray-600 mb-4">Define the approval process for new scholar applications</p>
                <select
                  value={scholarApprovalFlow}
                  onChange={(e) => setScholarApprovalFlow(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-blue-500"
                >
                  <option value="manual">Manual Review (admin approval)</option>
                  <option value="ai-assisted">AI-Assisted Review (recommendations)</option>
                  <option value="institutional">Institutional Verification</option>
                  <option value="auto-qualified">Auto-approve if qualified</option>
                </select>
              </div>

              {/* Auto-Approval Threshold */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Auto-Approval Threshold</h3>
                <p className="text-sm text-gray-600 mb-4">AI confidence score required for automatic approval (when enabled)</p>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    value={autoApprovalThreshold}
                    onChange={(e) => setAutoApprovalThreshold(e.target.value)}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    min="50"
                    max="100"
                    step="5"
                  />
                  <span className="text-2xl font-bold text-blue-600 w-20 text-center">{autoApprovalThreshold}%</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">Higher threshold = stricter auto-approval (recommended: 80%+)</p>
              </div>

              {/* Save Button */}
              <div className="flex items-center justify-between p-6 bg-gray-50 border border-gray-200 rounded-xl">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <History className="w-4 h-4" />
                  <span>Changes will be audit logged</span>
                </div>
                <button
                  onClick={handleSaveApprovalWorkflows}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Approval Workflows
                </button>
              </div>
            </div>
          )}

          {/* TAB 5: AI & Automation */}
          {activeTab === 'business' && (
            <div className="space-y-6">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-purple-900">
                  Configure AI-powered features that enhance matching, discovery, and safety across the platform.
                </p>
              </div>

              {/* Matching Logic */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                  Matching Logic
                </h3>
                <p className="text-sm text-gray-600 mb-4">Control how mentors and scholars are matched</p>
                <select
                  value={matchingLogic}
                  onChange={(e) => setMatchingLogic(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-purple-500"
                >
                  <option value="ai-assisted">AI-Assisted (recommendations + manual)</option>
                  <option value="ai-primary">AI-Primary (auto-suggest top 3)</option>
                  <option value="manual-only">Manual Only (admin assigns)</option>
                  <option value="scholar-choice">Scholar Choice (browse mentors)</option>
                </select>
              </div>

              {/* Opportunity Generation */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                  Opportunity Generation
                </h3>
                <p className="text-sm text-gray-600 mb-4">AI-powered discovery of scholarships, fellowships, and funding</p>
                <select
                  value={opportunityGeneration}
                  onChange={(e) => setOpportunityGeneration(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-purple-500"
                >
                  <option value="enabled">Enabled (daily crawl + auto-tag)</option>
                  <option value="manual-review">Enabled (requires manual review)</option>
                  <option value="weekly">Enabled (weekly crawl only)</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>

              {/* Risk Detection */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  Risk Detection
                </h3>
                <p className="text-sm text-gray-600 mb-4">Monitor for inactive mentorships, low engagement, or quality issues</p>
                <select
                  value={riskDetection}
                  onChange={(e) => setRiskDetection(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-purple-500"
                >
                  <option value="enabled">Enabled (real-time alerts)</option>
                  <option value="weekly-digest">Weekly Digest Only</option>
                  <option value="manual">Manual Monitoring</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>

              {/* AI Performance Stats */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-200 p-6">
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-purple-600" />
                  AI Performance (Read-Only)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white rounded-lg p-4 border border-purple-200">
                    <p className="text-sm text-gray-600 mb-1">Matches Created (30d)</p>
                    <p className="text-2xl font-bold text-gray-900">42</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-purple-200">
                    <p className="text-sm text-gray-600 mb-1">Opportunities Found (7d)</p>
                    <p className="text-2xl font-bold text-gray-900">18</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-purple-200">
                    <p className="text-sm text-gray-600 mb-1">Risk Alerts (7d)</p>
                    <p className="text-2xl font-bold text-gray-900">3</p>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <div className="flex items-center justify-between p-6 bg-gray-50 border border-gray-200 rounded-xl">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <History className="w-4 h-4" />
                  <span>Changes will be audit logged</span>
                </div>
                <button
                  onClick={handleSaveAISettings}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-bold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save AI Settings
                </button>
              </div>
            </div>
          )}

          {/* TAB 6: Security & Audit */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                <Lock className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-900">
                  Configure security policies and audit logging to ensure platform safety and accountability.
                </p>
              </div>

              {/* Session Timeout */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Session Timeout</h3>
                <p className="text-sm text-gray-600 mb-4">Automatically log out inactive users after a set time</p>
                <select
                  value={sessionTimeout}
                  onChange={(e) => setSessionTimeout(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-red-500"
                >
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="120">2 hours</option>
                  <option value="never">Never (not recommended)</option>
                </select>
              </div>

              {/* Audit Log Retention */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Audit Log Retention</h3>
                <p className="text-sm text-gray-600 mb-4">How long to keep audit logs before archiving</p>
                <select
                  value={auditRetention}
                  onChange={(e) => setAuditRetention(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 font-semibold focus:ring-2 focus:ring-red-500"
                >
                  <option value="90">90 days</option>
                  <option value="180">180 days</option>
                  <option value="365">1 year</option>
                  <option value="730">2 years</option>
                  <option value="unlimited">Unlimited (not recommended)</option>
                </select>
              </div>

              {/* Recent Audit Events */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <History className="w-5 h-5 text-blue-600" />
                  Recent Audit Events (Read-Only)
                </h3>
                <div className="space-y-2">
                  {[
                    { action: 'Mentor Rules Updated', user: 'Admin User', time: '5 minutes ago' },
                    { action: 'Scholar Approved', user: 'Admin User', time: '23 minutes ago' },
                    { action: 'Mentor Rules Updated', user: 'Admin User', time: '1 hour ago' },
                    { action: 'AI Settings Changed', user: 'Admin User', time: '2 hours ago' },
                  ].map((event, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <FileText className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{event.action}</p>
                          <p className="text-xs text-gray-600">by {event.user}</p>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500">{event.time}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Save Button */}
              <div className="flex items-center justify-between p-6 bg-gray-50 border border-gray-200 rounded-xl">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <History className="w-4 h-4" />
                  <span>Changes will be audit logged</span>
                </div>
                <button
                  onClick={handleSaveSecuritySettings}
                  className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-bold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Security Settings
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Notice */}
        <div className="mt-8 bg-gray-50 border border-gray-300 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center gap-6 text-sm text-gray-700">
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-600" />
              <strong>Role identities are system-enforced</strong>
            </span>
            <span className="flex items-center gap-2">
              <History className="w-4 h-4 text-gray-600" />
              <strong>All rule changes are audit logged</strong>
            </span>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}