import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import { 
  Users, Calendar, AlertCircle, UserCheck, Plus, Eye, MessageSquare, 
  UserPlus, Flag, X, CheckCircle, ChevronRight, ArrowLeft, Search
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface GroupMentoring {
  id: string;
  name: string;
  academicStage: 'UG' | 'Masters' | 'PhD' | 'Mixed';
  focusArea: string;
  status: 'active' | 'upcoming' | 'completed' | 'needs-attention';
  mentors: string[];
  menteeCount: number;
  nextSession: string;
  attendanceRate: number;
  lastActivity: string;
}

interface Mentor {
  id: string;
  name: string;
  discipline: string;
  isAvailable: boolean;
}

interface Mentee {
  id: string;
  name: string;
  academicStage: 'UG' | 'Masters' | 'PhD';
  discipline: string;
}

export default function GroupMentoringPage() {
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [showCreateWizard, setShowCreateWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showMembersModal, setShowMembersModal] = useState(false);
  const [showFlagModal, setShowFlagModal] = useState(false);
  
  const [selectedGroup, setSelectedGroup] = useState<GroupMentoring | null>(null);
  const [messageText, setMessageText] = useState('');
  const [flagReason, setFlagReason] = useState('');
  
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Wizard form state
  const [groupName, setGroupName] = useState('');
  const [groupStage, setGroupStage] = useState<'UG' | 'Masters' | 'PhD' | 'Mixed'>('Masters');
  const [groupFocus, setGroupFocus] = useState('');
  const [selectedMentors, setSelectedMentors] = useState<string[]>([]);
  const [selectedMentees, setSelectedMentees] = useState<string[]>([]);
  const [sessionSchedule, setSessionSchedule] = useState('');

  const [groups] = useState<GroupMentoring[]>([
    {
      id: '1',
      name: 'PhD Application Bootcamp',
      academicStage: 'Masters',
      focusArea: 'Applications',
      status: 'active',
      mentors: ['Dr. Aisha Patel', 'Prof. Rajesh Kumar'],
      menteeCount: 12,
      nextSession: '1/25/2024',
      attendanceRate: 92,
      lastActivity: '1/20/2024'
    },
    {
      id: '2',
      name: 'Research Methodology Workshop',
      academicStage: 'PhD',
      focusArea: 'Research',
      status: 'active',
      mentors: ['Dr. Priya Sharma'],
      menteeCount: 8,
      nextSession: '1/27/2024',
      attendanceRate: 88,
      lastActivity: '1/18/2024'
    },
    {
      id: '3',
      name: 'Statement of Purpose Writing',
      academicStage: 'UG',
      focusArea: 'Writing',
      status: 'upcoming',
      mentors: ['Dr. Vikram Mehta'],
      menteeCount: 15,
      nextSession: '2/1/2024',
      attendanceRate: 0,
      lastActivity: '1/15/2024'
    },
    {
      id: '4',
      name: 'Summer Research Planning',
      academicStage: 'Mixed',
      focusArea: 'Research',
      status: 'needs-attention',
      mentors: ['Prof. Suresh Iyer'],
      menteeCount: 6,
      nextSession: '1/30/2024',
      attendanceRate: 65,
      lastActivity: '12/20/2023'
    }
  ]);

  const availableMentors: Mentor[] = [
    { id: '1', name: 'Dr. Aisha Patel', discipline: 'Computer Science', isAvailable: true },
    { id: '2', name: 'Prof. Rajesh Kumar', discipline: 'Physics', isAvailable: true },
    { id: '3', name: 'Dr. Priya Sharma', discipline: 'Biology', isAvailable: false },
    { id: '4', name: 'Dr. Vikram Mehta', discipline: 'Mathematics', isAvailable: true }
  ];

  const availableMentees: Mentee[] = [
    { id: '1', name: 'Amit Singh', academicStage: 'PhD', discipline: 'Computer Science' },
    { id: '2', name: 'Neha Desai', academicStage: 'Masters', discipline: 'Physics' },
    { id: '3', name: 'Rohan Verma', academicStage: 'UG', discipline: 'Biology' },
    { id: '4', name: 'Anjali Rao', academicStage: 'PhD', discipline: 'Mathematics' }
  ];

  const stats = {
    active: groups.filter(g => g.status === 'active').length,
    upcoming: groups.reduce((sum, g) => sum + (g.nextSession ? 1 : 0), 0),
    needsAttention: groups.filter(g => g.status === 'needs-attention').length,
    totalParticipants: groups.reduce((sum, g) => sum + g.menteeCount, 0)
  };

  const filteredGroups = groups.filter(g => {
    if (filterStatus === 'active' && g.status !== 'active') return false;
    if (filterStatus === 'upcoming' && g.status !== 'upcoming') return false;
    if (filterStatus === 'needs-attention' && g.status !== 'needs-attention') return false;
    if (searchQuery && !g.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'active':
        return { color: 'bg-green-100 text-green-700 border-green-200', label: 'Active' };
      case 'upcoming':
        return { color: 'bg-blue-100 text-blue-700 border-blue-200', label: 'Upcoming' };
      case 'completed':
        return { color: 'bg-gray-100 text-gray-700 border-gray-200', label: 'Completed' };
      case 'needs-attention':
        return { color: 'bg-amber-100 text-amber-700 border-amber-200', label: 'Needs Attention' };
      default:
        return { color: 'bg-gray-100 text-gray-700 border-gray-200', label: 'Unknown' };
    }
  };

  const getAttendanceColor = (rate: number) => {
    if (rate >= 80) return 'text-green-600';
    if (rate >= 60) return 'text-amber-600';
    return 'text-red-600';
  };

  const handleViewGroup = (group: GroupMentoring) => {
    navigate(`/admin/group-mentoring/${group.id}`);
  };

  const handleMessageGroup = (group: GroupMentoring) => {
    setSelectedGroup(group);
    setShowMessageModal(true);
  };

  const handleManageMembers = (group: GroupMentoring) => {
    setSelectedGroup(group);
    setShowMembersModal(true);
  };

  const handleFlagGroup = (group: GroupMentoring) => {
    setSelectedGroup(group);
    setShowFlagModal(true);
  };

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    setShowToast(true);
    setToastMessage('Message sent to group members');
    setShowMessageModal(false);
    setMessageText('');
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleFlagConfirm = () => {
    if (!flagReason.trim()) return;
    setShowToast(true);
    setToastMessage('Group flagged for review');
    setShowFlagModal(false);
    setFlagReason('');
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleNextStep = () => {
    if (wizardStep < 5) {
      setWizardStep(wizardStep + 1);
    } else {
      // Create group
      setShowToast(true);
      setToastMessage('Group mentoring cohort created successfully!');
      setShowCreateWizard(false);
      setWizardStep(1);
      // Reset form
      setGroupName('');
      setGroupStage('Masters');
      setGroupFocus('');
      setSelectedMentors([]);
      setSelectedMentees([]);
      setSessionSchedule('');
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const handlePrevStep = () => {
    if (wizardStep > 1) {
      setWizardStep(wizardStep - 1);
    }
  };

  const toggleMentor = (mentorId: string) => {
    setSelectedMentors(prev => 
      prev.includes(mentorId) 
        ? prev.filter(id => id !== mentorId)
        : [...prev, mentorId]
    );
  };

  const toggleMentee = (menteeId: string) => {
    setSelectedMentees(prev => 
      prev.includes(menteeId) 
        ? prev.filter(id => id !== menteeId)
        : [...prev, menteeId]
    );
  };

  const canProceed = () => {
    switch (wizardStep) {
      case 1: return groupName.trim() && groupFocus.trim();
      case 2: return selectedMentors.length > 0;
      case 3: return selectedMentees.length > 0;
      case 4: return sessionSchedule.trim();
      case 5: return true;
      default: return false;
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Group Mentoring</h1>
            <p className="text-gray-600 mt-2">Manage group mentoring cohorts and sessions</p>
          </div>
          <button
            onClick={() => setShowCreateWizard(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
          >
            <Plus className="w-5 h-5" />
            Create Group
          </button>
        </div>

        {/* Summary Cards - Clickable Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <button
            onClick={() => setFilterStatus('active')}
            className={`text-left p-5 rounded-xl border-2 transition-all ${
              filterStatus === 'active' 
                ? 'bg-green-50 border-green-500' 
                : 'bg-white border-gray-200 hover:border-green-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Active Groups</h3>
              <UserCheck className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-600">{stats.active}</p>
            <p className="text-xs text-gray-500 mt-1">Currently running</p>
          </button>

          <button
            onClick={() => setFilterStatus('upcoming')}
            className={`text-left p-5 rounded-xl border-2 transition-all ${
              filterStatus === 'upcoming' 
                ? 'bg-blue-50 border-blue-500' 
                : 'bg-white border-gray-200 hover:border-blue-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Upcoming Sessions</h3>
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-blue-600">{stats.upcoming}</p>
            <p className="text-xs text-gray-500 mt-1">Scheduled sessions</p>
          </button>

          <button
            onClick={() => setFilterStatus('needs-attention')}
            className={`text-left p-5 rounded-xl border-2 transition-all ${
              filterStatus === 'needs-attention' 
                ? 'bg-amber-50 border-amber-500' 
                : 'bg-white border-gray-200 hover:border-amber-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Needs Attention</h3>
              <AlertCircle className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-3xl font-bold text-amber-600">{stats.needsAttention}</p>
            <p className="text-xs text-gray-500 mt-1">Require intervention</p>
          </button>

          <button
            onClick={() => setFilterStatus('all')}
            className={`text-left p-5 rounded-xl border-2 transition-all ${
              filterStatus === 'all' 
                ? 'bg-purple-50 border-purple-500' 
                : 'bg-white border-gray-200 hover:border-purple-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Total Participants</h3>
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-purple-600">{stats.totalParticipants}</p>
            <p className="text-xs text-gray-500 mt-1">Across all groups</p>
          </button>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <input
            type="text"
            placeholder="Search groups..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Group Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredGroups.map((group) => {
            const statusConfig = getStatusConfig(group.status);
            
            return (
              <div key={group.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{group.name}</h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-1 text-xs font-medium bg-purple-50 text-purple-700 rounded border border-purple-200">
                        {group.academicStage}
                      </span>
                      <span className="px-2 py-1 text-xs font-medium bg-blue-50 text-blue-700 rounded border border-blue-200">
                        {group.focusArea}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded border ${statusConfig.color}`}>
                        {statusConfig.label}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Mentor(s):</span>
                    <span className="font-medium text-gray-900">{group.mentors.join(', ')}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Mentees:</span>
                    <span className="font-semibold text-gray-900">{group.menteeCount} participants</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Next Session:</span>
                    <span className="font-medium text-gray-900">{group.nextSession || 'Not scheduled'}</span>
                  </div>

                  {group.attendanceRate > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Attendance Rate:</span>
                      <span className={`font-semibold ${getAttendanceColor(group.attendanceRate)}`}>
                        {group.attendanceRate}%
                      </span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleViewGroup(group)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    View Group
                  </button>

                  <button
                    onClick={() => handleMessageGroup(group)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleManageMembers(group)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                  >
                    <UserPlus className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleFlagGroup(group)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    <Flag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredGroups.length === 0 && (
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No groups found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your filters or search query</p>
            <button
              onClick={() => setShowCreateWizard(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
            >
              <Plus className="w-5 h-5" />
              Create Your First Group
            </button>
          </div>
        )}
      </div>

      {/* Create Group Wizard */}
      {showCreateWizard && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-xl">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Create Group Mentoring Cohort</h2>
                <button onClick={() => setShowCreateWizard(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Steps */}
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((step) => (
                  <div key={step} className="flex-1 flex items-center gap-2">
                    <div className={`flex-1 h-2 rounded-full ${
                      wizardStep >= step ? 'bg-blue-600' : 'bg-gray-200'
                    }`} />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-600">Step {wizardStep} of 5</span>
                <span className="text-xs font-medium text-gray-900">
                  {wizardStep === 1 && 'Group Details'}
                  {wizardStep === 2 && 'Assign Mentors'}
                  {wizardStep === 3 && 'Add Mentees'}
                  {wizardStep === 4 && 'Schedule Sessions'}
                  {wizardStep === 5 && 'Review & Create'}
                </span>
              </div>
            </div>

            {/* Wizard Content */}
            <div className="p-6">
              {/* Step 1: Group Details */}
              {wizardStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Group Name *</label>
                    <input
                      type="text"
                      value={groupName}
                      onChange={(e) => setGroupName(e.target.value)}
                      placeholder="e.g., PhD Application Bootcamp"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Academic Stage *</label>
                    <div className="grid grid-cols-4 gap-3">
                      {['UG', 'Masters', 'PhD', 'Mixed'].map((stage) => (
                        <button
                          key={stage}
                          onClick={() => setGroupStage(stage as any)}
                          className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                            groupStage === stage
                              ? 'bg-blue-50 border-blue-500 text-blue-700'
                              : 'bg-white border-gray-200 text-gray-700 hover:border-blue-300'
                          }`}
                        >
                          {stage}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Focus Area *</label>
                    <select
                      value={groupFocus}
                      onChange={(e) => setGroupFocus(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select focus area</option>
                      <option value="Applications">Applications</option>
                      <option value="Research">Research</option>
                      <option value="Writing">Writing</option>
                      <option value="Interview Prep">Interview Prep</option>
                      <option value="Career Planning">Career Planning</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 2: Assign Mentors */}
              {wizardStep === 2 && (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600">Select one or more mentors to lead this group</p>
                  {availableMentors.map((mentor) => (
                    <label
                      key={mentor.id}
                      className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedMentors.includes(mentor.id)
                          ? 'bg-blue-50 border-blue-500'
                          : 'bg-white border-gray-200 hover:border-blue-300'
                      } ${!mentor.isAvailable ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedMentors.includes(mentor.id)}
                        onChange={() => toggleMentor(mentor.id)}
                        disabled={!mentor.isAvailable}
                        className="w-4 h-4 text-blue-600"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{mentor.name}</p>
                        <p className="text-sm text-gray-600">{mentor.discipline}</p>
                      </div>
                      {!mentor.isAvailable && (
                        <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">Unavailable</span>
                      )}
                    </label>
                  ))}
                </div>
              )}

              {/* Step 3: Add Mentees */}
              {wizardStep === 3 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <Search className="w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search mentees..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <p className="text-sm text-gray-600">Select mentees to add to this group ({selectedMentees.length} selected)</p>
                  
                  {availableMentees.map((mentee) => (
                    <label
                      key={mentee.id}
                      className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedMentees.includes(mentee.id)
                          ? 'bg-green-50 border-green-500'
                          : 'bg-white border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedMentees.includes(mentee.id)}
                        onChange={() => toggleMentee(mentee.id)}
                        className="w-4 h-4 text-green-600"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{mentee.name}</p>
                        <p className="text-sm text-gray-600">{mentee.academicStage} • {mentee.discipline}</p>
                      </div>
                    </label>
                  ))}
                </div>
              )}

              {/* Step 4: Schedule Sessions */}
              {wizardStep === 4 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Session Schedule *</label>
                    <select
                      value={sessionSchedule}
                      onChange={(e) => setSessionSchedule(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select schedule</option>
                      <option value="weekly">Weekly</option>
                      <option value="biweekly">Bi-weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">First Session Date</label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Session Duration</label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                      <option value="60">60 minutes</option>
                      <option value="90">90 minutes</option>
                      <option value="120">120 minutes</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 5: Review */}
              {wizardStep === 5 && (
                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Review Group Details</h3>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-600">Group Name:</span>
                        <span className="text-sm font-semibold text-gray-900">{groupName}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-600">Academic Stage:</span>
                        <span className="text-sm font-semibold text-gray-900">{groupStage}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-600">Focus Area:</span>
                        <span className="text-sm font-semibold text-gray-900">{groupFocus}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-600">Mentors:</span>
                        <span className="text-sm font-semibold text-gray-900">{selectedMentors.length} selected</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-600">Mentees:</span>
                        <span className="text-sm font-semibold text-gray-900">{selectedMentees.length} participants</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-600">Schedule:</span>
                        <span className="text-sm font-semibold text-gray-900">{sessionSchedule}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                    <p className="text-sm text-amber-800">
                      <strong>Note:</strong> After creating this group, all selected participants will be notified and the first session will be scheduled.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 rounded-b-xl flex items-center justify-between">
              <button
                onClick={handlePrevStep}
                disabled={wizardStep === 1}
                className="inline-flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <button
                onClick={handleNextStep}
                disabled={!canProceed()}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {wizardStep === 5 ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Create Group
                  </>
                ) : (
                  <>
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Message Modal */}
      {showMessageModal && selectedGroup && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Message Group</h2>
              <button onClick={() => setShowMessageModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600">
                To: {selectedGroup.name} ({selectedGroup.menteeCount} mentees + {selectedGroup.mentors.length} mentor(s))
              </p>
            </div>

            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              rows={8}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none mb-6"
              placeholder="Type your message to all group members..."
            />

            <div className="flex gap-3">
              <button onClick={handleSendMessage} className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
                Send Message
              </button>
              <button onClick={() => setShowMessageModal(false)} className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manage Members Modal */}
      {showMembersModal && selectedGroup && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Manage Members</h2>
              <button onClick={() => setShowMembersModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center py-8">
              <UserPlus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Add or remove members from {selectedGroup.name}</p>
              <p className="text-sm text-gray-500">This feature would open a member management interface</p>
            </div>

            <button onClick={() => setShowMembersModal(false)} className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold">
              Close
            </button>
          </div>
        </div>
      )}

      {/* Flag Modal */}
      {showFlagModal && selectedGroup && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Flag for Review</h2>
              <button onClick={() => setShowFlagModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">Provide a reason for flagging {selectedGroup.name}</p>

            <textarea
              value={flagReason}
              onChange={(e) => setFlagReason(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 resize-none mb-6"
              placeholder="Enter reason for review..."
            />

            <div className="flex gap-3">
              <button onClick={handleFlagConfirm} disabled={!flagReason.trim()} className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold disabled:opacity-50">
                Flag Group
              </button>
              <button onClick={() => setShowFlagModal(false)} className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-white rounded-xl shadow-2xl border-2 border-green-500 p-4 max-w-md animate-slide-up">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <p className="font-semibold text-gray-900">{toastMessage}</p>
            <button onClick={() => setShowToast(false)}>
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.3s ease-out; }
      `}</style>
    </AdminLayout>
  );
}
