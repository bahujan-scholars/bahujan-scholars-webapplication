import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, AlertCircle, UserX, Clock, Filter, Search, Eye, 
  MessageSquare, Bell, RefreshCw, TrendingUp, CheckCircle, 
  XCircle, X, ChevronDown, Send, User, MoreVertical,
  PauseCircle, StopCircle, Flag, Calendar, Target, Activity
} from 'lucide-react';

type MentorshipStatus = 'Active' | 'Needs Attention' | 'At Risk' | 'Paused' | 'Completed';
type AcademicStage = 'Pre-Application' | 'Application Stage' | 'Admitted' | 'Enrolled' | 'Advanced';

interface Mentorship {
  id: string;
  scholar: {
    id: string;
    name: string;
    stage: AcademicStage;
    email: string;
  };
  mentor: {
    id: string;
    name: string;
    expertise: string[];
    email: string;
  };
  discipline: string;
  sessionsCompleted: number;
  totalSessions: number;
  lastSessionDate: string;
  nextMilestone: string;
  status: MentorshipStatus;
  startDate: string;
  riskFactors?: string[];
}

export default function OneToOneMentoringPage() {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [disciplineFilter, setDisciplineFilter] = useState<string>('all');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Modal and drawer states
  const [showMessageDrawer, setShowMessageDrawer] = useState(false);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [showReassignModal, setShowReassignModal] = useState(false);
  const [showPauseModal, setShowPauseModal] = useState(false);
  const [showEndModal, setShowEndModal] = useState(false);
  const [showFlagModal, setShowFlagModal] = useState(false);
  const [selectedMentorship, setSelectedMentorship] = useState<Mentorship | null>(null);
  const [activeMoreMenu, setActiveMoreMenu] = useState<string | null>(null);

  // Message drawer states
  const [messageTab, setMessageTab] = useState<'mentor' | 'scholar'>('mentor');
  const [messageSubject, setMessageSubject] = useState('');
  const [messageBody, setMessageBody] = useState('');

  // Reminder modal states
  const [reminderRecipient, setReminderRecipient] = useState<'mentor' | 'scholar' | 'both'>('both');
  const [reminderTemplate, setReminderTemplate] = useState('');
  const [reminderMessage, setReminderMessage] = useState('');

  // Reassign modal states
  const [mentorSearch, setMentorSearch] = useState('');
  const [selectedNewMentor, setSelectedNewMentor] = useState<string | null>(null);
  const [reassignReason, setReassignReason] = useState('');

  // Pause/End/Flag states
  const [pauseReason, setPauseReason] = useState('');
  const [endReason, setEndReason] = useState('');
  const [endNotes, setEndNotes] = useState('');
  const [flagReason, setFlagReason] = useState('');
  const [flagNotes, setFlagNotes] = useState('');

  // Toast notification
  const [toastMessage, setToastMessage] = useState('');

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Mock data
  const mentorships: Mentorship[] = [
    {
      id: '1',
      scholar: { id: 's1', name: 'Priya Sharma', stage: 'Application Stage', email: 'priya@example.com' },
      mentor: { id: 'm1', name: 'Dr. Rajesh Kumar', expertise: ['Computer Science', 'AI/ML'], email: 'rajesh@example.com' },
      discipline: 'Computer Science',
      sessionsCompleted: 8,
      totalSessions: 12,
      lastSessionDate: '2026-01-20',
      nextMilestone: 'Submit GRE Scores',
      status: 'Active',
      startDate: '2025-10-15'
    },
    {
      id: '2',
      scholar: { id: 's2', name: 'Amit Patel', stage: 'Pre-Application', email: 'amit@example.com' },
      mentor: { id: 'm2', name: 'Prof. Sunita Reddy', expertise: ['Economics', 'Public Policy'], email: 'sunita@example.com' },
      discipline: 'Economics',
      sessionsCompleted: 3,
      totalSessions: 12,
      lastSessionDate: '2025-12-10',
      nextMilestone: 'Research Universities',
      status: 'Needs Attention',
      startDate: '2025-11-01',
      riskFactors: ['Low session frequency', 'No contact in 6+ weeks']
    },
    {
      id: '3',
      scholar: { id: 's3', name: 'Kavita Nair', stage: 'Admitted', email: 'kavita@example.com' },
      mentor: { id: 'm3', name: 'Dr. Arun Mehta', expertise: ['Biology', 'Genomics'], email: 'arun@example.com' },
      discipline: 'Biology',
      sessionsCompleted: 10,
      totalSessions: 12,
      lastSessionDate: '2026-01-18',
      nextMilestone: 'Visa Application',
      status: 'Active',
      startDate: '2025-09-20'
    },
    {
      id: '4',
      scholar: { id: 's4', name: 'Deepak Verma', stage: 'Pre-Application', email: 'deepak@example.com' },
      mentor: { id: 'm4', name: 'Prof. Meera Iyer', expertise: ['Physics', 'Quantum Computing'], email: 'meera@example.com' },
      discipline: 'Physics',
      sessionsCompleted: 2,
      totalSessions: 12,
      lastSessionDate: '2025-11-25',
      nextMilestone: 'Identify Research Areas',
      status: 'At Risk',
      startDate: '2025-10-01',
      riskFactors: ['Missed 3 sessions', 'No response to messages', 'No progress on milestones']
    },
    {
      id: '5',
      scholar: { id: 's5', name: 'Anjali Das', stage: 'Enrolled', email: 'anjali@example.com' },
      mentor: { id: 'm5', name: 'Dr. Vikram Singh', expertise: ['Chemistry', 'Materials Science'], email: 'vikram@example.com' },
      discipline: 'Chemistry',
      sessionsCompleted: 12,
      totalSessions: 12,
      lastSessionDate: '2026-01-15',
      nextMilestone: 'Complete Orientation',
      status: 'Active',
      startDate: '2025-08-10'
    }
  ];

  // Available mentors for reassignment
  const availableMentors = [
    { id: 'm1', name: 'Dr. Rajesh Kumar', expertise: ['Computer Science', 'AI/ML'], email: 'rajesh@example.com', currentLoad: 2, capacity: 5, matchScore: 95, availability: 'Available' },
    { id: 'm2', name: 'Prof. Sunita Reddy', expertise: ['Economics', 'Public Policy'], email: 'sunita@example.com', currentLoad: 1, capacity: 4, matchScore: 88, availability: 'Available' },
    { id: 'm3', name: 'Dr. Arun Mehta', expertise: ['Biology', 'Genomics'], email: 'arun@example.com', currentLoad: 3, capacity: 5, matchScore: 92, availability: 'Available' },
    { id: 'm4', name: 'Prof. Meera Iyer', expertise: ['Physics', 'Quantum Computing'], email: 'meera@example.com', currentLoad: 4, capacity: 4, matchScore: 85, availability: 'Limited' },
    { id: 'm5', name: 'Dr. Vikram Singh', expertise: ['Chemistry', 'Materials Science'], email: 'vikram@example.com', currentLoad: 1, capacity: 5, matchScore: 90, availability: 'Available' }
  ];

  // Reminder templates
  const reminderTemplates = [
    { value: '', label: 'Custom Message' },
    { value: 'session', label: 'Upcoming Session Reminder', message: 'This is a friendly reminder about your upcoming mentorship session. Please confirm your attendance and prepare any questions or topics you\'d like to discuss.' },
    { value: 'milestone', label: 'Milestone Deadline Reminder', message: 'Your next milestone deadline is approaching. Please review your progress and reach out if you need any support or guidance.' },
    { value: 'checkin', label: 'General Check-in', message: 'It\'s been a while since we last connected. How is your mentorship journey going? Please schedule a session if you need any assistance.' }
  ];

  // Calculate summary stats
  const stats = {
    active: mentorships.filter(m => m.status === 'Active').length,
    needsAttention: mentorships.filter(m => m.status === 'Needs Attention').length,
    atRisk: mentorships.filter(m => m.status === 'At Risk').length,
    unassigned: 12
  };

  // Filtering logic
  const filteredMentorships = mentorships.filter(m => {
    if (selectedFilter === 'active' && m.status !== 'Active') return false;
    if (selectedFilter === 'attention' && m.status !== 'Needs Attention') return false;
    if (selectedFilter === 'risk' && m.status !== 'At Risk') return false;
    
    if (statusFilter !== 'all' && m.status !== statusFilter) return false;
    if (disciplineFilter !== 'all' && m.discipline !== disciplineFilter) return false;
    if (stageFilter !== 'all' && m.scholar.stage !== stageFilter) return false;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        m.scholar.name.toLowerCase().includes(query) ||
        m.mentor.name.toLowerCase().includes(query) ||
        m.discipline.toLowerCase().includes(query)
      );
    }
    
    return true;
  });

  const getStatusColor = (status: MentorshipStatus) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 border-green-200';
      case 'Needs Attention': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'At Risk': return 'bg-red-100 text-red-800 border-red-200';
      case 'Paused': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Completed': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getProgressPercentage = (completed: number, total: number) => {
    return Math.round((completed / total) * 100);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const filteredAvailableMentors = availableMentors.filter(m =>
    m.name.toLowerCase().includes(mentorSearch.toLowerCase()) ||
    m.email.toLowerCase().includes(mentorSearch.toLowerCase()) ||
    m.expertise.some(e => e.toLowerCase().includes(mentorSearch.toLowerCase()))
  ).sort((a, b) => b.matchScore - a.matchScore);

  // Handler functions
  const handleSendMessage = () => {
    if (!messageSubject.trim() || !messageBody.trim()) {
      showToastMessage('Please fill in subject and message');
      return;
    }
    const recipient = messageTab === 'mentor' ? selectedMentorship?.mentor.name : selectedMentorship?.scholar.name;
    showToastMessage(`Message sent to ${recipient}`);
    setShowMessageDrawer(false);
    setMessageSubject('');
    setMessageBody('');
    setSelectedMentorship(null);
  };

  const handleSendReminder = () => {
    if (!reminderMessage.trim()) {
      showToastMessage('Please enter a reminder message');
      return;
    }
    const recipientText = reminderRecipient === 'both' ? 'both mentor and scholar' : reminderRecipient;
    showToastMessage(`Reminder sent to ${recipientText}`);
    setShowReminderModal(false);
    setReminderRecipient('both');
    setReminderTemplate('');
    setReminderMessage('');
    setSelectedMentorship(null);
  };

  const handleReassignMentor = () => {
    if (!selectedNewMentor || !reassignReason.trim()) {
      showToastMessage('Please select a mentor and provide a reason');
      return;
    }
    const newMentor = availableMentors.find(m => m.id === selectedNewMentor);
    showToastMessage(`Mentor reassigned to ${newMentor?.name}`);
    setShowReassignModal(false);
    setSelectedMentorship(null);
    setSelectedNewMentor(null);
    setMentorSearch('');
    setReassignReason('');
  };

  const handlePauseMentorship = () => {
    if (!pauseReason.trim()) {
      showToastMessage('Please provide a reason for pausing');
      return;
    }
    showToastMessage(`Mentorship with ${selectedMentorship?.scholar.name} paused`);
    setShowPauseModal(false);
    setPauseReason('');
    setSelectedMentorship(null);
  };

  const handleEndMentorship = () => {
    if (!endReason) {
      showToastMessage('Please select a reason for ending');
      return;
    }
    showToastMessage(`Mentorship with ${selectedMentorship?.scholar.name} ended`);
    setShowEndModal(false);
    setEndReason('');
    setEndNotes('');
    setSelectedMentorship(null);
  };

  const handleFlagForReview = () => {
    if (!flagReason) {
      showToastMessage('Please select a reason for flagging');
      return;
    }
    showToastMessage(`Mentorship flagged for review`);
    setShowFlagModal(false);
    setFlagReason('');
    setFlagNotes('');
    setSelectedMentorship(null);
  };

  const handleRowClick = (mentorshipId: string) => {
    navigate(`/admin/one-to-one-mentoring/${mentorshipId}`);
  };

  const handleTemplateChange = (templateValue: string) => {
    setReminderTemplate(templateValue);
    const template = reminderTemplates.find(t => t.value === templateValue);
    if (template && template.message) {
      setReminderMessage(template.message);
    } else {
      setReminderMessage('');
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 max-w-[1600px] mx-auto">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
            <CheckCircle className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">One-on-One Mentoring</h1>
          <p className="text-gray-600">Manage individual mentor–scholar relationships</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <button
            onClick={() => setSelectedFilter(selectedFilter === 'active' ? 'all' : 'active')}
            className={`p-6 rounded-xl border-2 transition-all text-left ${
              selectedFilter === 'active' 
                ? 'border-green-600 bg-green-50 shadow-lg' 
                : 'border-gray-200 bg-white hover:border-green-300 hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <CheckCircle className={`w-5 h-5 ${selectedFilter === 'active' ? 'text-green-600' : 'text-gray-300'}`} />
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.active}</p>
            <p className="text-sm font-semibold text-gray-700">Active Mentorships</p>
          </button>

          <button
            onClick={() => setSelectedFilter(selectedFilter === 'attention' ? 'all' : 'attention')}
            className={`p-6 rounded-xl border-2 transition-all text-left ${
              selectedFilter === 'attention' 
                ? 'border-amber-600 bg-amber-50 shadow-lg' 
                : 'border-gray-200 bg-white hover:border-amber-300 hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-amber-100 rounded-lg">
                <AlertCircle className="w-6 h-6 text-amber-600" />
              </div>
              <CheckCircle className={`w-5 h-5 ${selectedFilter === 'attention' ? 'text-amber-600' : 'text-gray-300'}`} />
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.needsAttention}</p>
            <p className="text-sm font-semibold text-gray-700">Needs Attention</p>
          </button>

          <button
            onClick={() => setSelectedFilter(selectedFilter === 'risk' ? 'all' : 'risk')}
            className={`p-6 rounded-xl border-2 transition-all text-left ${
              selectedFilter === 'risk' 
                ? 'border-red-600 bg-red-50 shadow-lg' 
                : 'border-gray-200 bg-white hover:border-red-300 hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-red-100 rounded-lg">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <CheckCircle className={`w-5 h-5 ${selectedFilter === 'risk' ? 'text-red-600' : 'text-gray-300'}`} />
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.atRisk}</p>
            <p className="text-sm font-semibold text-gray-700">At Risk</p>
          </button>

          <button
            onClick={() => navigate('/admin/one-to-one-mentoring/unassigned')}
            className="p-6 rounded-xl border-2 border-gray-200 bg-white hover:border-blue-300 hover:shadow-md transition-all text-left"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <UserX className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.unassigned}</p>
            <p className="text-sm font-semibold text-gray-700">Unassigned Scholars</p>
          </button>
        </div>

        {/* Filters Bar */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="relative flex-1 min-w-[250px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by scholar, mentor, or discipline..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2.5 rounded-lg border font-medium flex items-center gap-2 transition-colors ${
                showFilters ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Filter className="w-4 h-4" />
              Filters
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {(selectedFilter !== 'all' || statusFilter !== 'all' || disciplineFilter !== 'all' || stageFilter !== 'all' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedFilter('all');
                  setStatusFilter('all');
                  setDisciplineFilter('all');
                  setStageFilter('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
              >
                Clear All
              </button>
            )}
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-200">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Needs Attention">Needs Attention</option>
                  <option value="At Risk">At Risk</option>
                  <option value="Paused">Paused</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Discipline</label>
                <select
                  value={disciplineFilter}
                  onChange={(e) => setDisciplineFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Disciplines</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Economics">Economics</option>
                  <option value="Biology">Biology</option>
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Academic Stage</label>
                <select
                  value={stageFilter}
                  onChange={(e) => setStageFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Stages</option>
                  <option value="Pre-Application">Pre-Application</option>
                  <option value="Application Stage">Application Stage</option>
                  <option value="Admitted">Admitted</option>
                  <option value="Enrolled">Enrolled</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredMentorships.length}</span> of <span className="font-semibold text-gray-900">{mentorships.length}</span> mentorships
          </p>
        </div>

        {/* Mentorship List */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Scholar</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Mentor</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Discipline</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Progress</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Last Session</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Next Milestone</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredMentorships.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-16 text-center">
                      <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-900 font-semibold mb-2">No mentorships found</p>
                      <p className="text-sm text-gray-500">Try adjusting your filters or search criteria</p>
                    </td>
                  </tr>
                ) : (
                  filteredMentorships.map((mentorship) => (
                    <tr 
                      key={mentorship.id} 
                      onClick={() => handleRowClick(mentorship.id)}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <td className="px-4 py-4">
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{mentorship.scholar.name}</p>
                          <p className="text-xs text-gray-500">{mentorship.scholar.stage}</p>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{mentorship.mentor.name}</p>
                          <p className="text-xs text-gray-500">{mentorship.mentor.expertise.join(', ')}</p>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <span className="text-sm text-gray-700">{mentorship.discipline}</span>
                      </td>

                      <td className="px-4 py-4">
                        <div className="w-28">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-semibold text-gray-700">{getProgressPercentage(mentorship.sessionsCompleted, mentorship.totalSessions)}%</span>
                            <span className="text-xs text-gray-500">{mentorship.sessionsCompleted}/{mentorship.totalSessions}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all"
                              style={{ width: `${getProgressPercentage(mentorship.sessionsCompleted, mentorship.totalSessions)}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-gray-400" />
                          <span className="text-sm text-gray-600">{formatDate(mentorship.lastSessionDate)}</span>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1.5">
                          <TrendingUp className="w-3.5 h-3.5 text-blue-500" />
                          <span className="text-sm text-gray-700">{mentorship.nextMilestone}</span>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full border ${getStatusColor(mentorship.status)}`}>
                          {mentorship.status}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/admin/one-to-one-mentoring/${mentorship.id}`);
                            }}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group relative"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                              View Details
                            </span>
                          </button>
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedMentorship(mentorship);
                              setMessageTab('mentor');
                              setShowMessageDrawer(true);
                            }}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors group relative"
                            title="Message"
                          >
                            <MessageSquare className="w-4 h-4" />
                            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                              Message
                            </span>
                          </button>
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedMentorship(mentorship);
                              setShowReminderModal(true);
                            }}
                            className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors group relative"
                            title="Send Reminder"
                          >
                            <Bell className="w-4 h-4" />
                            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                              Send Reminder
                            </span>
                          </button>
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedMentorship(mentorship);
                              setShowReassignModal(true);
                            }}
                            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors group relative"
                            title="Reassign Mentor"
                          >
                            <RefreshCw className="w-4 h-4" />
                            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                              Reassign Mentor
                            </span>
                          </button>
                          
                          <div className="relative">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveMoreMenu(activeMoreMenu === mentorship.id ? null : mentorship.id);
                              }}
                              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors group relative"
                              title="More Options"
                            >
                              <MoreVertical className="w-4 h-4" />
                              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                More
                              </span>
                            </button>
                            
                            {activeMoreMenu === mentorship.id && (
                              <>
                                <div 
                                  className="fixed inset-0 z-10" 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveMoreMenu(null);
                                  }}
                                />
                                <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-20">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedMentorship(mentorship);
                                      setShowPauseModal(true);
                                      setActiveMoreMenu(null);
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                  >
                                    <PauseCircle className="w-4 h-4 text-gray-500" />
                                    Pause Mentorship
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedMentorship(mentorship);
                                      setShowEndModal(true);
                                      setActiveMoreMenu(null);
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                  >
                                    <StopCircle className="w-4 h-4" />
                                    End Mentorship
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedMentorship(mentorship);
                                      setShowFlagModal(true);
                                      setActiveMoreMenu(null);
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-amber-600 hover:bg-amber-50 flex items-center gap-2"
                                  >
                                    <Flag className="w-4 h-4" />
                                    Flag for Review
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Message Drawer */}
        {showMessageDrawer && selectedMentorship && (
          <>
            <div 
              className="fixed inset-0 bg-black/40 z-40" 
              onClick={() => {
                setShowMessageDrawer(false);
                setMessageSubject('');
                setMessageBody('');
              }}
            />
            <div className="fixed right-0 top-0 h-full w-full max-w-2xl bg-white shadow-2xl z-50 flex flex-col animate-slide-in-right">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">Send Message</h2>
                  <button 
                    onClick={() => {
                      setShowMessageDrawer(false);
                      setMessageSubject('');
                      setMessageBody('');
                    }} 
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => setMessageTab('mentor')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                      messageTab === 'mentor' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <User className="w-4 h-4" />
                      Mentor
                    </div>
                  </button>
                  <button
                    onClick={() => setMessageTab('scholar')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                      messageTab === 'scholar' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <User className="w-4 h-4" />
                      Scholar
                    </div>
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-900">
                    <strong>To:</strong> {messageTab === 'mentor' ? selectedMentorship.mentor.name : selectedMentorship.scholar.name}<br />
                    <strong>Email:</strong> {messageTab === 'mentor' ? selectedMentorship.mentor.email : selectedMentorship.scholar.email}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                    <input
                      type="text"
                      value={messageSubject}
                      onChange={(e) => setMessageSubject(e.target.value)}
                      placeholder="Enter subject..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                    <textarea
                      value={messageBody}
                      onChange={(e) => setMessageBody(e.target.value)}
                      placeholder="Type your message..."
                      rows={12}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 bg-gray-50">
                <div className="flex gap-3">
                  <button
                    onClick={handleSendMessage}
                    className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                  <button
                    onClick={() => {
                      setShowMessageDrawer(false);
                      setMessageSubject('');
                      setMessageBody('');
                    }}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-white font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Send Reminder Modal */}
        {showReminderModal && selectedMentorship && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowReminderModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Send Reminder</h2>
                <button onClick={() => setShowReminderModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-sm text-amber-900">
                  <strong>Scholar:</strong> {selectedMentorship.scholar.name} ({selectedMentorship.scholar.stage})<br />
                  <strong>Mentor:</strong> {selectedMentorship.mentor.name}
                </p>
              </div>

              <div className="mb-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Send To</label>
                  <div className="flex gap-3">
                    <label className="flex-1 flex items-center p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input
                        type="radio"
                        name="recipient"
                        value="mentor"
                        checked={reminderRecipient === 'mentor'}
                        onChange={(e) => setReminderRecipient(e.target.value as 'mentor' | 'scholar' | 'both')}
                        className="w-4 h-4 text-amber-600"
                      />
                      <span className="ml-3 text-sm font-medium text-gray-700">Mentor Only</span>
                    </label>
                    <label className="flex-1 flex items-center p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input
                        type="radio"
                        name="recipient"
                        value="scholar"
                        checked={reminderRecipient === 'scholar'}
                        onChange={(e) => setReminderRecipient(e.target.value as 'mentor' | 'scholar' | 'both')}
                        className="w-4 h-4 text-amber-600"
                      />
                      <span className="ml-3 text-sm font-medium text-gray-700">Scholar Only</span>
                    </label>
                    <label className="flex-1 flex items-center p-3 border-2 border-amber-600 bg-amber-50 rounded-lg cursor-pointer hover:bg-amber-100 transition-colors">
                      <input
                        type="radio"
                        name="recipient"
                        value="both"
                        checked={reminderRecipient === 'both'}
                        onChange={(e) => setReminderRecipient(e.target.value as 'mentor' | 'scholar' | 'both')}
                        className="w-4 h-4 text-amber-600"
                      />
                      <span className="ml-3 text-sm font-medium text-gray-900">Both</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Reminder Template</label>
                  <select
                    value={reminderTemplate}
                    onChange={(e) => handleTemplateChange(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  >
                    {reminderTemplates.map(template => (
                      <option key={template.value} value={template.value}>{template.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                  <textarea
                    value={reminderMessage}
                    onChange={(e) => setReminderMessage(e.target.value)}
                    placeholder="Enter your reminder message..."
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">This message will be logged in the mentorship timeline</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleSendReminder}
                  className="flex-1 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-semibold flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Reminder
                </button>
                <button
                  onClick={() => setShowReminderModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Reassign Mentor Modal */}
        {showReassignModal && selectedMentorship && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowReassignModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">Reassign Mentor</h2>
                  <button onClick={() => setShowReassignModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div>
                    <p className="text-xs text-blue-700 font-semibold mb-1">Current Pairing</p>
                    <p className="text-sm text-blue-900">
                      <strong>Scholar:</strong> {selectedMentorship.scholar.name}<br />
                      <strong>Mentor:</strong> {selectedMentorship.mentor.name}<br />
                      <strong>Discipline:</strong> {selectedMentorship.discipline}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-blue-700 font-semibold mb-1">Progress</p>
                    <p className="text-sm text-blue-900">
                      {selectedMentorship.sessionsCompleted} of {selectedMentorship.totalSessions} sessions completed<br />
                      Started: {new Date(selectedMentorship.startDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 flex-1 overflow-y-auto">
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Search Available Mentors</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={mentorSearch}
                      onChange={(e) => setMentorSearch(e.target.value)}
                      placeholder="Search by name, expertise, or email..."
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {selectedNewMentor && (
                  <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200 flex items-center justify-between">
                    <p className="text-sm font-semibold text-green-900">
                      ✓ New mentor selected: {availableMentors.find(m => m.id === selectedNewMentor)?.name}
                    </p>
                    <button
                      onClick={() => setSelectedNewMentor(null)}
                      className="text-green-700 hover:text-green-900"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="border border-gray-200 rounded-lg overflow-hidden mb-4">
                  {filteredAvailableMentors.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                      <Users className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                      <p className="font-semibold text-gray-900 mb-1">No mentors found</p>
                      <p className="text-sm">Try adjusting your search criteria</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-100">
                      {filteredAvailableMentors.map((mentor) => (
                        <label
                          key={mentor.id}
                          className={`flex items-start gap-4 p-4 cursor-pointer hover:bg-blue-50 transition-colors ${
                            selectedNewMentor === mentor.id ? 'bg-blue-100 border-l-4 border-l-blue-600' : ''
                          }`}
                        >
                          <input
                            type="radio"
                            name="newMentor"
                            value={mentor.id}
                            checked={selectedNewMentor === mentor.id}
                            onChange={() => setSelectedNewMentor(mentor.id)}
                            className="mt-1 w-5 h-5 text-blue-600 border-gray-300 focus:ring-2 focus:ring-blue-500"
                          />
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <p className="text-sm font-semibold text-gray-900">{mentor.name}</p>
                                <p className="text-xs text-gray-500">{mentor.email}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`inline-block px-2 py-1 text-xs font-medium rounded border ${
                                  mentor.availability === 'Available' 
                                    ? 'bg-green-100 text-green-700 border-green-200' 
                                    : 'bg-amber-100 text-amber-700 border-amber-200'
                                }`}>
                                  {mentor.availability}
                                </span>
                                <span className="inline-block px-2 py-1 text-xs font-medium rounded border bg-blue-50 text-blue-700 border-blue-200">
                                  {mentor.matchScore}% Match
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              {mentor.expertise.map((exp, idx) => (
                                <span key={idx} className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded">
                                  {exp}
                                </span>
                              ))}
                            </div>
                            <p className="text-xs text-gray-600">
                              Capacity: {mentor.currentLoad}/{mentor.capacity} scholars
                            </p>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Reason for Reassignment <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    value={reassignReason}
                    onChange={(e) => setReassignReason(e.target.value)}
                    placeholder="Please provide a detailed reason for reassigning the mentor..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 bg-gray-50">
                <div className="flex gap-3">
                  <button
                    onClick={handleReassignMentor}
                    disabled={!selectedNewMentor || !reassignReason.trim()}
                    className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Confirm Reassignment
                  </button>
                  <button
                    onClick={() => {
                      setShowReassignModal(false);
                      setSelectedNewMentor(null);
                      setMentorSearch('');
                      setReassignReason('');
                    }}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-white font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Pause Mentorship Modal */}
        {showPauseModal && selectedMentorship && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowPauseModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Pause Mentorship</h2>
                <button onClick={() => setShowPauseModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex gap-3 mb-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-amber-900 mb-2">
                      Pause mentorship between {selectedMentorship.scholar.name} and {selectedMentorship.mentor.name}?
                    </p>
                    <p className="text-xs text-amber-800">
                      This will temporarily suspend all scheduled sessions. Both parties will be notified. The mentorship can be resumed at any time.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Reason for Pausing <span className="text-red-600">*</span>
                </label>
                <textarea
                  value={pauseReason}
                  onChange={(e) => setPauseReason(e.target.value)}
                  placeholder="Provide a clear reason for pausing this mentorship..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handlePauseMentorship}
                  className="flex-1 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-semibold flex items-center justify-center gap-2"
                >
                  <PauseCircle className="w-4 h-4" />
                  Pause Mentorship
                </button>
                <button
                  onClick={() => {
                    setShowPauseModal(false);
                    setPauseReason('');
                  }}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* End Mentorship Modal */}
        {showEndModal && selectedMentorship && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowEndModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">End Mentorship</h2>
                <button onClick={() => setShowEndModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex gap-3">
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-red-900 mb-2">
                      Permanently end mentorship between {selectedMentorship.scholar.name} and {selectedMentorship.mentor.name}?
                    </p>
                    <p className="text-xs text-red-800">
                      This action cannot be undone. All scheduled sessions will be cancelled and the mentorship will be marked as completed.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Reason for Ending <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={endReason}
                    onChange={(e) => setEndReason(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                  >
                    <option value="">Select reason...</option>
                    <option value="completed">Program Completed Successfully</option>
                    <option value="scholar-request">Scholar Request</option>
                    <option value="mentor-request">Mentor Request</option>
                    <option value="inactive">Prolonged Inactivity</option>
                    <option value="mismatch">Poor Pairing Match</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Additional Notes</label>
                  <textarea
                    value={endNotes}
                    onChange={(e) => setEndNotes(e.target.value)}
                    placeholder="Add any additional context..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleEndMentorship}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold flex items-center justify-center gap-2"
                >
                  <StopCircle className="w-4 h-4" />
                  End Mentorship
                </button>
                <button
                  onClick={() => {
                    setShowEndModal(false);
                    setEndReason('');
                    setEndNotes('');
                  }}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Flag for Review Modal */}
        {showFlagModal && selectedMentorship && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowFlagModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Flag for Review</h2>
                <button onClick={() => setShowFlagModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex gap-3">
                  <Flag className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-amber-900 mb-2">
                      Flag mentorship: {selectedMentorship.scholar.name} & {selectedMentorship.mentor.name}
                    </p>
                    <p className="text-xs text-amber-800">
                      This will mark the mentorship for admin review. Both parties will be notified that an administrator will be in touch.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Reason for Flagging <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={flagReason}
                    onChange={(e) => setFlagReason(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="">Select reason...</option>
                    <option value="communication">Communication Issues</option>
                    <option value="expectations">Misaligned Expectations</option>
                    <option value="conduct">Conduct Concerns</option>
                    <option value="progress">Lack of Progress</option>
                    <option value="scheduling">Persistent Scheduling Conflicts</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Details</label>
                  <textarea
                    value={flagNotes}
                    onChange={(e) => setFlagNotes(e.target.value)}
                    placeholder="Provide specific details about the issue..."
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleFlagForReview}
                  className="flex-1 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-semibold flex items-center justify-center gap-2"
                >
                  <Flag className="w-4 h-4" />
                  Flag for Review
                </button>
                <button
                  onClick={() => {
                    setShowFlagModal(false);
                    setFlagReason('');
                    setFlagNotes('');
                  }}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
