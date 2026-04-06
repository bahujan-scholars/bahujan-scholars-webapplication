import { MentorLayout } from '@/app/components/MentorLayout';
import { useAuth } from '@/app/contexts/AuthContext';
import { 
  Users, 
  MessageSquare, 
  Calendar, 
  ChevronRight, 
  Clock, 
  UserCheck, 
  FileText, 
  Video,
  AlertCircle,
  Send,
  Eye,
  Edit3,
  ClipboardList,
  FolderOpen,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowRight,
  X,
  Save,
  ThumbsUp,
  ThumbsDown,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  Target,
  BookOpen,
  Info
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

interface ActionItem {
  id: string;
  type: 'feedback' | 'session' | 'notes';
  scholarName: string;
  scholarId: string;
  description: string;
  deadline?: string;
  sessionTime?: string;
  urgent: boolean;
}

interface Scholar {
  id: string;
  name: string;
  initials: string;
  academicStage: string;
  field: string;
  currentMilestone: string;
  milestoneStatus: 'on-track' | 'needs-attention' | 'delayed';
  lastInteraction: string;
  unreadMessages: number;
  progress: number;
}

interface UpcomingSession {
  id: string;
  scholarName: string;
  scholarId: string;
  date: string;
  time: string;
  topic: string;
  type: '1:1' | 'group';
  hasAgenda: boolean;
  notesCompleted: boolean;
}

interface Message {
  id: string;
  from: string;
  fromId: string;
  preview: string;
  time: string;
  unread: boolean;
}

export default function MentorDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Modal states
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [notesModalOpen, setNotesModalOpen] = useState(false);
  const [selectedActionItem, setSelectedActionItem] = useState<ActionItem | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [sessionNotes, setSessionNotes] = useState({
    summary: '',
    discussionPoints: '',
    actionItems: '',
    followUpRequired: false
  });

  // Mock action items
  const actionItems: ActionItem[] = [
    {
      id: '1',
      type: 'feedback',
      scholarName: 'Priya Sharma',
      scholarId: '2',
      description: 'Research Proposal Draft - Awaiting your feedback',
      deadline: '2026-01-25',
      urgent: true
    },
    {
      id: '2',
      type: 'session',
      scholarName: 'Rajesh Kumar',
      scholarId: '1',
      description: 'One-to-One Session: PhD Application Strategy',
      sessionTime: '2026-01-24T14:00:00',
      urgent: true
    },
    {
      id: '3',
      type: 'notes',
      scholarName: 'Anita Desai',
      scholarId: '3',
      description: 'Session notes pending for last week meeting',
      deadline: '2026-01-24',
      urgent: false
    },
    {
      id: '4',
      type: 'session',
      scholarName: 'PhD Application Success Cohort',
      scholarId: 'group001',
      description: 'Group Session: Statement of Purpose Workshop',
      sessionTime: '2026-01-25T16:00:00',
      urgent: false
    },
    {
      id: '5',
      type: 'feedback',
      scholarName: 'Vikram Patel',
      scholarId: '4',
      description: 'CV Review - Awaiting your feedback',
      deadline: '2026-01-26',
      urgent: false
    }
  ];

  // Mock scholars requiring attention
  const scholarsNeedingAttention: Scholar[] = [
    {
      id: '3',
      name: 'Anita Desai',
      initials: 'AD',
      academicStage: 'PhD Applicant',
      field: 'Economics',
      currentMilestone: 'Research Statement Draft',
      milestoneStatus: 'delayed',
      lastInteraction: '7 days ago',
      unreadMessages: 2,
      progress: 40
    },
    {
      id: '5',
      name: 'Meera Singh',
      initials: 'MS',
      academicStage: "Master's Student",
      field: 'Public Health',
      currentMilestone: 'Literature Review',
      milestoneStatus: 'needs-attention',
      lastInteraction: '4 days ago',
      unreadMessages: 1,
      progress: 55
    }
  ];

  // Mock all scholars
  const allScholars: Scholar[] = [
    {
      id: '2',
      name: 'Priya Sharma',
      initials: 'PS',
      academicStage: 'PhD Applicant',
      field: 'Data Science',
      currentMilestone: 'Research Proposal',
      milestoneStatus: 'on-track',
      lastInteraction: '1 day ago',
      unreadMessages: 0,
      progress: 75
    },
    {
      id: '1',
      name: 'Rajesh Kumar',
      initials: 'RK',
      academicStage: 'PhD Applicant',
      field: 'Computer Science',
      currentMilestone: 'Application Submitted',
      milestoneStatus: 'on-track',
      lastInteraction: '2 days ago',
      unreadMessages: 1,
      progress: 85
    },
    ...scholarsNeedingAttention,
    {
      id: '4',
      name: 'Vikram Patel',
      initials: 'VP',
      academicStage: 'Undergraduate',
      field: 'Computer Engineering',
      currentMilestone: 'Statement of Purpose Draft',
      milestoneStatus: 'on-track',
      lastInteraction: '3 days ago',
      unreadMessages: 0,
      progress: 90
    }
  ];

  // Mock upcoming sessions
  const upcomingSessions: UpcomingSession[] = [
    {
      id: 'sess001',
      scholarName: 'Rajesh Kumar',
      scholarId: 'sch002',
      date: '2026-01-24',
      time: '2:00 PM EST',
      topic: 'PhD Application Strategy Review',
      type: '1:1',
      hasAgenda: true,
      notesCompleted: false
    },
    {
      id: 'sess002',
      scholarName: 'PhD Application Success Cohort',
      scholarId: 'group001',
      date: '2026-01-25',
      time: '4:00 PM EST',
      topic: 'Statement of Purpose Workshop',
      type: 'group',
      hasAgenda: true,
      notesCompleted: false
    },
    {
      id: 'sess003',
      scholarName: 'Priya Sharma',
      scholarId: 'sch001',
      date: '2026-01-26',
      time: '11:00 AM EST',
      topic: 'Research Methodology Discussion',
      type: '1:1',
      hasAgenda: false,
      notesCompleted: false
    }
  ];

  // Mock recent messages
  const recentMessages: Message[] = [
    {
      id: 'msg001',
      from: 'Priya Sharma',
      fromId: 'sch001',
      preview: 'I\'ve uploaded my revised research proposal. Could you please review it when you have a chance?',
      time: '2 hours ago',
      unread: true
    },
    {
      id: 'msg002',
      from: 'Anita Desai',
      fromId: 'sch003',
      preview: 'Thank you for the feedback! I have some follow-up questions about the suggestions...',
      time: '5 hours ago',
      unread: true
    },
    {
      id: 'msg003',
      from: 'Rajesh Kumar',
      fromId: 'sch002',
      preview: 'Looking forward to tomorrow\'s session. I\'ve prepared the questions we discussed.',
      time: '1 day ago',
      unread: false
    },
    {
      id: 'msg004',
      from: 'Suresh Kumar',
      fromId: 'sch004',
      preview: 'Could we schedule an additional session to discuss my CV revisions?',
      time: '2 days ago',
      unread: false
    }
  ];

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const getStatusColor = (status: Scholar['milestoneStatus']) => {
    switch (status) {
      case 'on-track':
        return 'bg-green-100 text-green-800';
      case 'needs-attention':
        return 'bg-yellow-100 text-yellow-800';
      case 'delayed':
        return 'bg-red-100 text-red-800';
    }
  };

  const getStatusIcon = (status: Scholar['milestoneStatus']) => {
    switch (status) {
      case 'on-track':
        return <TrendingUp className="w-3 h-3" />;
      case 'needs-attention':
        return <Minus className="w-3 h-3" />;
      case 'delayed':
        return <TrendingDown className="w-3 h-3" />;
    }
  };

  const getStatusLabel = (status: Scholar['milestoneStatus']) => {
    switch (status) {
      case 'on-track':
        return 'On Track';
      case 'needs-attention':
        return 'Needs Attention';
      case 'delayed':
        return 'Delayed';
    }
  };

  const handleActionClick = (item: ActionItem) => {
    switch (item.type) {
      case 'feedback':
        // In real app, would open feedback modal or navigate to scholar profile
        console.log('Review feedback for:', item.scholarName);
        setSelectedActionItem(item);
        setFeedbackModalOpen(true);
        break;
      case 'session':
        // Navigate to session or join meeting
        console.log('Join session for:', item.scholarName);
        navigate('/meeting/join');
        break;
      case 'notes':
        // Navigate to session notes
        setSelectedActionItem(item);
        setNotesModalOpen(true);
        break;
    }
  };

  const urgentActions = actionItems.filter(item => item.urgent);
  const totalScholars = allScholars.length;
  const scholarsNeedingHelp = scholarsNeedingAttention.length;
  const unreadMessageCount = recentMessages.filter(m => m.unread).length;

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-gray-600">
            Here's what needs your attention today
          </p>
        </div>

        {/* Action Required Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-6 h-6 text-red-600" />
            <h2 className="text-xl font-semibold text-gray-900">Action Required</h2>
            {urgentActions.length > 0 && (
              <span className="px-2.5 py-0.5 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                {urgentActions.length} urgent
              </span>
            )}
          </div>

          {actionItems.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
              <p className="text-gray-600 font-medium">All caught up!</p>
              <p className="text-sm text-gray-500 mt-1">No pending actions at the moment</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {actionItems.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white rounded-xl border-2 p-5 hover:shadow-md transition-all ${
                    item.urgent ? 'border-red-200 bg-red-50/30' : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {item.type === 'feedback' && (
                          <div className="p-1.5 bg-blue-100 rounded-lg">
                            <FileText className="w-4 h-4 text-blue-600" />
                          </div>
                        )}
                        {item.type === 'session' && (
                          <div className="p-1.5 bg-purple-100 rounded-lg">
                            <Video className="w-4 h-4 text-purple-600" />
                          </div>
                        )}
                        {item.type === 'notes' && (
                          <div className="p-1.5 bg-green-100 rounded-lg">
                            <ClipboardList className="w-4 h-4 text-green-600" />
                          </div>
                        )}
                        <h3 className="font-semibold text-gray-900">{item.scholarName}</h3>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{item.description}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-600">
                        {item.deadline && (
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Due {formatDate(item.deadline)}
                          </div>
                        )}
                        {item.sessionTime && (
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDateTime(item.sessionTime)}
                          </div>
                        )}
                      </div>
                    </div>
                    {item.urgent && (
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium flex-shrink-0">
                        Urgent
                      </span>
                    )}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => handleActionClick(item)}
                    className={`w-full px-4 py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2 ${
                      item.type === 'feedback'
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : item.type === 'session'
                        ? 'bg-purple-600 hover:bg-purple-700 text-white'
                        : 'bg-green-600 hover:bg-green-700 text-white'
                    }`}
                  >
                    {item.type === 'feedback' && (
                      <>
                        <Eye className="w-4 h-4" />
                        Review Draft
                      </>
                    )}
                    {item.type === 'session' && (
                      <>
                        <Video className="w-4 h-4" />
                        Join Session
                      </>
                    )}
                    {item.type === 'notes' && (
                      <>
                        <Edit3 className="w-4 h-4" />
                        Add Notes
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Scholars Requiring Attention */}
        {scholarsNeedingAttention.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
                <h2 className="text-xl font-semibold text-gray-900">Scholars Requiring Attention</h2>
                <span className="px-2.5 py-0.5 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                  {scholarsNeedingAttention.length}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {scholarsNeedingAttention.map((scholar) => (
                <div
                  key={scholar.id}
                  className="bg-white rounded-xl border-2 border-yellow-200 bg-yellow-50/20 p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center font-bold text-white flex-shrink-0">
                      {scholar.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 mb-1">{scholar.name}</h3>
                      <p className="text-sm text-gray-600">{scholar.academicStage}</p>
                      <p className="text-xs text-gray-500">{scholar.field}</p>
                    </div>
                    {scholar.unreadMessages > 0 && (
                      <span className="w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                        {scholar.unreadMessages}
                      </span>
                    )}
                  </div>

                  <div className="bg-white rounded-lg p-3 mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-600">Current Milestone</span>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(scholar.milestoneStatus)}`}>
                        {getStatusIcon(scholar.milestoneStatus)}
                        {getStatusLabel(scholar.milestoneStatus)}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{scholar.currentMilestone}</p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
                    <span>Last interaction: {scholar.lastInteraction}</span>
                    <span className="font-medium">{scholar.progress}% complete</span>
                  </div>

                  <Link
                    to={`/mentor/scholars/${scholar.id}/profile`}
                    className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <UserCheck className="w-4 h-4" />
                    View Scholar Profile
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* My Scholars Overview */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">My Scholars Overview</h2>
              <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                {totalScholars} scholars
              </span>
            </div>
            <Link
              to="/mentor/scholars"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
            >
              View All Scholars
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          
          {/* Progress Clarification */}
          <p className="text-sm text-gray-600 mb-4 flex items-center gap-1.5">
            <Info className="w-4 h-4 text-gray-500" />
            Progress is calculated based on completed milestone tasks.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allScholars.slice(0, 6).map((scholar) => (
              <div
                key={scholar.id}
                className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center font-bold text-white text-sm flex-shrink-0">
                    {scholar.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm truncate">{scholar.name}</h3>
                    <p className="text-xs text-gray-500 truncate">{scholar.field}</p>
                  </div>
                  {scholar.unreadMessages > 0 && (
                    <span className="w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                      {scholar.unreadMessages}
                    </span>
                  )}
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Progress</span>
                    <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium ${getStatusColor(scholar.milestoneStatus)}`}>
                      {getStatusIcon(scholar.milestoneStatus)}
                      {scholar.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 h-1.5 rounded-full">
                    <div
                      className={`h-1.5 rounded-full transition-all ${
                        scholar.milestoneStatus === 'on-track'
                          ? 'bg-green-500'
                          : scholar.milestoneStatus === 'needs-attention'
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${scholar.progress}%` }}
                    />
                  </div>
                </div>

                <Link
                  to={`/mentor/scholars/${scholar.id}/profile`}
                  className="w-full px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium text-xs transition-colors flex items-center justify-center gap-1"
                >
                  View Profile
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* My Upcoming Sessions */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">My Upcoming Sessions</h2>
              </div>
              <Link
                to="/mentor/sessions/upcoming"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                View All
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {upcomingSessions.map((session) => (
                <div
                  key={session.id}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        {session.type === '1:1' ? (
                          <UserCheck className="w-4 h-4 text-blue-600" />
                        ) : (
                          <Users className="w-4 h-4 text-purple-600" />
                        )}
                        <h3 className="font-semibold text-gray-900 text-sm">{session.scholarName}</h3>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{session.topic}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatDate(session.date)}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {session.time}
                        </div>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium flex-shrink-0 ${
                      session.type === '1:1'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {session.type === '1:1' ? 'One-to-One' : 'Group'}
                    </span>
                  </div>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => navigate('/meeting/join')}
                      className="flex-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1"
                    >
                      <Video className="w-3 h-3" />
                      Join
                    </button>
                    {session.hasAgenda && (
                      <button className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition-colors">
                        Agenda
                      </button>
                    )}
                    <button
                      onClick={() => navigate('/mentor/groups/notes')}
                      className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition-colors"
                    >
                      Notes
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Messages */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Recent Messages</h2>
                {unreadMessageCount > 0 && (
                  <span className="px-2 py-0.5 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                    {unreadMessageCount} new
                  </span>
                )}
              </div>
              <Link
                to="/mentor/messages/scholars"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                View All
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {recentMessages.map((message) => (
                <Link
                  key={message.id}
                  to={`/mentor/messages/scholars?scholar=${message.fromId}`}
                  className={`flex items-start gap-3 p-3 rounded-lg transition-colors border ${
                    message.unread
                      ? 'bg-blue-50 border-blue-200 hover:bg-blue-100'
                      : 'bg-white border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white text-xs">
                    {message.from.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-gray-900 text-sm">{message.from}</p>
                      {message.unread && (
                        <span className="w-2 h-2 bg-blue-600 rounded-full" />
                      )}
                    </div>
                    <p className="text-xs text-gray-700 line-clamp-2 mb-1">{message.preview}</p>
                    <p className="text-xs text-gray-500">{message.time}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Mentor Tools Quick Access */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <ClipboardList className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Mentor Tools</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/mentor/groups/notes"
              className="p-5 bg-white rounded-xl border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all group"
            >
              <div className="p-2 bg-blue-100 rounded-lg w-fit mb-3 group-hover:bg-blue-200 transition-colors">
                <ClipboardList className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Session Notes & Feedback</h3>
              <p className="text-sm text-gray-600">Document session insights</p>
            </Link>

            <Link
              to="/mentor/groups/resources"
              className="p-5 bg-white rounded-xl border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all group"
            >
              <div className="p-2 bg-green-100 rounded-lg w-fit mb-3 group-hover:bg-green-200 transition-colors">
                <FolderOpen className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Shared Resources</h3>
              <p className="text-sm text-gray-600">Share materials with scholars</p>
            </Link>

            <Link
              to="/mentor/scholars"
              className="p-5 bg-white rounded-xl border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all group"
            >
              <div className="p-2 bg-purple-100 rounded-lg w-fit mb-3 group-hover:bg-purple-200 transition-colors">
                <UserCheck className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">My Scholars</h3>
              <p className="text-sm text-gray-600">View all assigned scholars</p>
            </Link>

            <Link
              to="/mentor/groups/active"
              className="p-5 bg-white rounded-xl border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all group"
            >
              <div className="p-2 bg-orange-100 rounded-lg w-fit mb-3 group-hover:bg-orange-200 transition-colors">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Group Sessions</h3>
              <p className="text-sm text-gray-600">Manage group mentoring</p>
            </Link>
          </div>
        </div>
      </div>

      {/* Feedback Review Modal */}
      {feedbackModalOpen && selectedActionItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Review Scholar Submission</h2>
                <p className="text-sm text-gray-600 mt-1">
                  {selectedActionItem.scholarName} • {selectedActionItem.description}
                </p>
              </div>
              <button
                onClick={() => {
                  setFeedbackModalOpen(false);
                  setFeedbackText('');
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Document Preview Section */}
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold text-gray-900">Scholar's Submission</h3>
                </div>
                
                {/* Mock Document Content */}
                <div className="bg-white rounded-lg p-6 border border-gray-200 max-h-96 overflow-y-auto">
                  <h4 className="text-lg font-bold text-gray-900 mb-4">Research Proposal: Machine Learning Applications in Healthcare</h4>
                  
                  <p className="text-sm text-gray-700 mb-4">
                    <strong>Abstract:</strong> This research proposes to investigate the application of machine learning algorithms 
                    in early disease detection systems. The study will focus on developing predictive models that can analyze 
                    patient data to identify potential health risks before symptoms manifest.
                  </p>
                  
                  <p className="text-sm text-gray-700 mb-4">
                    <strong>Research Questions:</strong>
                  </p>
                  <ul className="list-disc list-inside text-sm text-gray-700 mb-4 space-y-1">
                    <li>How can machine learning improve early detection of chronic diseases?</li>
                    <li>What ethical considerations must be addressed in healthcare AI systems?</li>
                    <li>How can we ensure model fairness across diverse patient populations?</li>
                  </ul>
                  
                  <p className="text-sm text-gray-700 mb-4">
                    <strong>Methodology:</strong> The study will employ a mixed-methods approach, combining quantitative 
                    analysis of existing healthcare datasets with qualitative interviews of healthcare professionals. 
                    Various machine learning algorithms will be tested and evaluated for accuracy and reliability.
                  </p>

                  <p className="text-sm text-gray-700">
                    <strong>Expected Outcomes:</strong> This research aims to develop a framework for implementing 
                    machine learning systems in clinical settings while addressing key ethical and practical challenges.
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <button className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    View Full Document
                  </button>
                  <button
                    onClick={() => navigate(`/mentor/scholars/${selectedActionItem.scholarId}/profile`)}
                    className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                  >
                    <UserCheck className="w-4 h-4" />
                    Scholar Profile
                  </button>
                </div>
              </div>

              {/* Feedback Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Feedback <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={8}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Provide constructive feedback on the research proposal. Highlight strengths and suggest areas for improvement..."
                />
                <p className="text-xs text-gray-500 mt-2">
                  Your feedback will be shared with the scholar to help them improve their work
                </p>
              </div>

              {/* Quick Feedback Suggestions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Quick Feedback Templates (Optional)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setFeedbackText(prev => prev + (prev ? '\n\n' : '') + 'Strengths: Well-structured research questions and clear methodology. The abstract effectively summarizes the core objectives.')}
                    className="px-3 py-2 text-left border border-gray-200 hover:border-blue-300 hover:bg-blue-50 rounded-lg text-xs text-gray-700 transition-colors"
                  >
                    <ThumbsUp className="w-3 h-3 inline mr-1 text-green-600" />
                    Add Positive Feedback
                  </button>
                  <button
                    onClick={() => setFeedbackText(prev => prev + (prev ? '\n\n' : '') + 'Areas for Improvement: Consider expanding the methodology section with more specific details about data collection and analysis techniques.')}
                    className="px-3 py-2 text-left border border-gray-200 hover:border-yellow-300 hover:bg-yellow-50 rounded-lg text-xs text-gray-700 transition-colors"
                  >
                    <AlertCircle className="w-3 h-3 inline mr-1 text-yellow-600" />
                    Add Constructive Suggestions
                  </button>
                </div>
              </div>

              {/* Info Notice */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-900 mb-1">Feedback Guidelines</p>
                    <ul className="text-xs text-blue-700 space-y-1">
                      <li>• Be specific and actionable in your suggestions</li>
                      <li>• Balance criticism with encouragement</li>
                      <li>• Highlight both strengths and areas for improvement</li>
                      <li>• Provide examples or resources when possible</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3 sticky bottom-0">
              <button
                onClick={() => {
                  setFeedbackModalOpen(false);
                  setFeedbackText('');
                }}
                className="px-4 py-2 text-gray-700 text-sm font-medium hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  console.log('Saving feedback draft:', feedbackText);
                  setFeedbackModalOpen(false);
                  setFeedbackText('');
                }}
                className="px-5 py-2 border border-gray-300 hover:bg-white text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Draft
              </button>
              <button
                onClick={() => {
                  console.log('Submitting feedback:', feedbackText);
                  setFeedbackModalOpen(false);
                  setFeedbackText('');
                }}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Send Feedback
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Session Notes Modal */}
      {notesModalOpen && selectedActionItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Add Session Notes</h2>
                <p className="text-sm text-gray-600 mt-1">
                  {selectedActionItem.scholarName} • {selectedActionItem.description}
                </p>
              </div>
              <button
                onClick={() => {
                  setNotesModalOpen(false);
                  setSessionNotes({
                    summary: '',
                    discussionPoints: '',
                    actionItems: '',
                    followUpRequired: false
                  });
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Session Summary */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Session Summary <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={sessionNotes.summary}
                  onChange={(e) => setSessionNotes({ ...sessionNotes, summary: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Provide a brief overview of the session's main focus and outcomes..."
                />
              </div>

              {/* Key Discussion Points */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Key Discussion Points
                </label>
                <textarea
                  rows={5}
                  value={sessionNotes.discussionPoints}
                  onChange={(e) => setSessionNotes({ ...sessionNotes, discussionPoints: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="• First main discussion point&#10;• Second main discussion point&#10;• Third main discussion point"
                />
              </div>

              {/* Action Items */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Action Items & Next Steps
                </label>
                <textarea
                  rows={4}
                  value={sessionNotes.actionItems}
                  onChange={(e) => setSessionNotes({ ...sessionNotes, actionItems: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="• Action item for scholar to complete&#10;• Follow-up task or deadline&#10;• Resources to review before next session"
                />
              </div>

              {/* Follow-up Required */}
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sessionNotes.followUpRequired}
                    onChange={(e) => setSessionNotes({ ...sessionNotes, followUpRequired: e.target.checked })}
                    className="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-orange-600" />
                      <span className="text-sm font-medium text-gray-900">Follow-up Required</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      Mark this session for follow-up to track completion of action items
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3 sticky bottom-0">
              <button
                onClick={() => {
                  setNotesModalOpen(false);
                  setSessionNotes({
                    summary: '',
                    discussionPoints: '',
                    actionItems: '',
                    followUpRequired: false
                  });
                }}
                className="px-4 py-2 text-gray-700 text-sm font-medium hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  console.log('Saving notes draft:', sessionNotes);
                  setNotesModalOpen(false);
                  setSessionNotes({
                    summary: '',
                    discussionPoints: '',
                    actionItems: '',
                    followUpRequired: false
                  });
                }}
                className="px-5 py-2 border border-gray-300 hover:bg-white text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Draft
              </button>
              <button
                onClick={() => {
                  console.log('Submitting notes:', sessionNotes);
                  setNotesModalOpen(false);
                  setSessionNotes({
                    summary: '',
                    discussionPoints: '',
                    actionItems: '',
                    followUpRequired: false
                  });
                }}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Submit to Scholar
              </button>
            </div>
          </div>
        </div>
      )}
    </MentorLayout>
  );
}