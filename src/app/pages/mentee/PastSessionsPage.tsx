import { MenteeLayout } from '@/app/components/MenteeLayout';
import { 
  Calendar, 
  Clock, 
  Video, 
  FileText, 
  Download,
  CheckCircle,
  XCircle,
  User,
  Users,
  MessageSquare,
  CheckSquare,
  PlayCircle,
  FileDown,
  Tag,
  RefreshCw,
  Search,
  Filter,
  Eye,
  BookOpen,
  AlertCircle,
  X
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type SessionType = 'all' | 'one-on-one' | 'group';
type SessionStatus = 'all' | 'completed' | 'missed';

interface FollowUpTask {
  id: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'completed';
  uploadRequired: boolean;
  uploadedFile?: string;
}

interface Resource {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedBy: string;
  url: string;
}

interface PastSession {
  id: string;
  type: 'one-on-one' | 'group';
  title: string;
  mentorOrFacilitator: string;
  mentorRole?: string;
  date: string;
  time: string;
  duration: string;
  status: 'completed' | 'missed';
  topics: string[];
  agenda: string;
  summary?: string;
  feedback?: {
    id: string;
    content: string;
    strengths: string[];
    areasForImprovement: string[];
    nextSteps: string[];
    acknowledged: boolean;
  };
  recording?: {
    available: boolean;
    url?: string;
    duration?: string;
  };
  resources?: Resource[];
  followUpTasks?: FollowUpTask[];
  sessionNumber?: number;
  totalSessions?: number;
  attendees?: number;
}

export default function PastSessionsPage() {
  const navigate = useNavigate();
  const [typeFilter, setTypeFilter] = useState<SessionType>('all');
  const [statusFilter, setStatusFilter] = useState<SessionStatus>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  
  // Modal states
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showRecordingModal, setShowRecordingModal] = useState(false);
  const [showResourcesModal, setShowResourcesModal] = useState(false);
  const [showTasksModal, setShowTasksModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState<PastSession | null>(null);
  
  // State for task completion
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [acknowledgedFeedback, setAcknowledgedFeedback] = useState<Set<string>>(new Set());

  // Mock data - past sessions
  const pastSessions: PastSession[] = [
    {
      id: 'session-1',
      type: 'one-on-one',
      title: 'Introduction & Goal Setting',
      mentorOrFacilitator: 'Dr. Priya Sharma',
      mentorRole: 'Associate Professor, MIT',
      date: '2025-12-15',
      time: '2:00 PM',
      duration: '60 minutes',
      status: 'completed',
      topics: ['Introduction', 'Goal Setting', 'Timeline Planning'],
      agenda: 'Get to know each other, discuss academic background, set mentorship goals, and outline expectations.',
      summary: 'Had an excellent introductory session. Discussed my background in computer science and aspiration to pursue PhD in AI/ML. Identified key areas of focus: research experience, publication strategy, and GRE preparation. Set monthly milestones for the mentorship program.',
      feedback: {
        id: 'feedback-1',
        content: 'Great first session! You have a clear vision of your goals and strong academic foundation. Your research interests are well-aligned with current trends in AI/ML.',
        strengths: [
          'Clear articulation of research interests',
          'Strong undergraduate performance',
          'Demonstrated leadership in student organizations'
        ],
        areasForImprovement: [
          'Need more research publications',
          'GRE preparation should start soon',
          'Expand network with faculty at target institutions'
        ],
        nextSteps: [
          'Share CV and research statement draft',
          'Identify 3-5 target PhD programs',
          'Begin GRE prep with 3-month timeline'
        ],
        acknowledged: false
      },
      recording: {
        available: true,
        url: 'https://example.com/recording1',
        duration: '58 minutes'
      },
      resources: [
        {
          id: 'res-1',
          name: 'PhD Application Timeline.pdf',
          type: 'PDF',
          size: '245 KB',
          uploadedBy: 'Dr. Priya Sharma',
          url: '#'
        },
        {
          id: 'res-2',
          name: 'Sample Research Statements.zip',
          type: 'ZIP',
          size: '1.2 MB',
          uploadedBy: 'Dr. Priya Sharma',
          url: '#'
        }
      ],
      followUpTasks: [
        {
          id: 'task-1',
          description: 'Upload current CV for review',
          dueDate: '2025-12-20',
          status: 'completed',
          uploadRequired: true,
          uploadedFile: 'CV_December2025.pdf'
        },
        {
          id: 'task-2',
          description: 'Research 5 potential PhD advisors in AI/ML',
          dueDate: '2025-12-22',
          status: 'completed',
          uploadRequired: false
        },
        {
          id: 'task-3',
          description: 'Draft research statement (1-page)',
          dueDate: '2025-12-25',
          status: 'pending',
          uploadRequired: true
        }
      ],
      sessionNumber: 1,
      totalSessions: 12
    },
    {
      id: 'session-2',
      type: 'group',
      title: 'Writing a Strong Statement of Purpose',
      mentorOrFacilitator: 'Dr. Amit Patel',
      mentorRole: 'Senior Advisor',
      date: '2025-12-18',
      time: '6:00 PM',
      duration: '90 minutes',
      status: 'completed',
      topics: ['SOP Structure', 'Storytelling', 'Common Mistakes'],
      agenda: 'Learn how to craft compelling statements of purpose that highlight your unique journey and research potential.',
      summary: 'Comprehensive workshop on SOP writing. Learned about narrative structure, how to connect personal story with academic goals, and common pitfalls to avoid. Reviewed 3 sample SOPs from successful applicants.',
      feedback: {
        id: 'feedback-2',
        content: 'Active participation during the workshop. Great questions about balancing personal narrative with academic achievements.',
        strengths: [
          'Engaged actively in discussions',
          'Asked insightful questions',
          'Showed understanding of core concepts'
        ],
        areasForImprovement: [
          'Practice writing multiple drafts',
          'Seek feedback from multiple readers'
        ],
        nextSteps: [
          'Complete SOP first draft',
          'Share for peer review in next group session'
        ],
        acknowledged: false
      },
      recording: {
        available: true,
        url: 'https://example.com/recording2',
        duration: '87 minutes'
      },
      resources: [
        {
          id: 'res-3',
          name: 'SOP Writing Guide.pdf',
          type: 'PDF',
          size: '567 KB',
          uploadedBy: 'Dr. Amit Patel',
          url: '#'
        },
        {
          id: 'res-4',
          name: 'Sample SOPs - Successful Applicants.pdf',
          type: 'PDF',
          size: '890 KB',
          uploadedBy: 'Dr. Amit Patel',
          url: '#'
        },
        {
          id: 'res-5',
          name: 'SOP Checklist.docx',
          type: 'DOCX',
          size: '45 KB',
          uploadedBy: 'Dr. Amit Patel',
          url: '#'
        }
      ],
      followUpTasks: [
        {
          id: 'task-4',
          description: 'Write first draft of SOP (2 pages)',
          dueDate: '2025-12-28',
          status: 'pending',
          uploadRequired: true
        }
      ],
      attendees: 24
    },
    {
      id: 'session-3',
      type: 'one-on-one',
      title: 'CV Review & Enhancement',
      mentorOrFacilitator: 'Dr. Priya Sharma',
      mentorRole: 'Associate Professor, MIT',
      date: '2025-12-22',
      time: '2:00 PM',
      duration: '60 minutes',
      status: 'completed',
      topics: ['CV Structure', 'Research Experience', 'Publications'],
      agenda: 'Review and provide detailed feedback on your CV, focusing on research experience presentation and achievement highlights.',
      summary: 'In-depth review of my CV. Made significant improvements to research experience descriptions, added quantifiable achievements, and reorganized sections for better impact. Discussed strategies for highlighting leadership roles.',
      feedback: {
        id: 'feedback-3',
        content: 'Excellent progress on your CV! The revisions make your research contributions much clearer. Your leadership experience is now well-highlighted.',
        strengths: [
          'Research experience clearly articulated',
          'Strong academic performance highlighted',
          'Leadership roles well-documented'
        ],
        areasForImprovement: [
          'Add more metrics and outcomes',
          'Consider including relevant coursework section',
          'Expand technical skills section'
        ],
        nextSteps: [
          'Incorporate suggested changes',
          'Add metrics to project descriptions',
          'Prepare for mock interviews'
        ],
        acknowledged: true
      },
      recording: {
        available: false
      },
      resources: [
        {
          id: 'res-6',
          name: 'CV_Reviewed_with_comments.pdf',
          type: 'PDF',
          size: '389 KB',
          uploadedBy: 'Dr. Priya Sharma',
          url: '#'
        },
        {
          id: 'res-7',
          name: 'Academic CV Templates.zip',
          type: 'ZIP',
          size: '2.1 MB',
          uploadedBy: 'Dr. Priya Sharma',
          url: '#'
        }
      ],
      followUpTasks: [
        {
          id: 'task-5',
          description: 'Update CV with feedback and resubmit',
          dueDate: '2025-12-27',
          status: 'completed',
          uploadRequired: true,
          uploadedFile: 'CV_Final_December2025.pdf'
        }
      ],
      sessionNumber: 2,
      totalSessions: 12
    },
    {
      id: 'session-4',
      type: 'one-on-one',
      title: 'Research Interests Discussion',
      mentorOrFacilitator: 'Dr. Priya Sharma',
      mentorRole: 'Associate Professor, MIT',
      date: '2025-12-29',
      time: '2:00 PM',
      duration: '60 minutes',
      status: 'missed',
      topics: ['Research Areas', 'Faculty Matching'],
      agenda: 'Deep dive into research interests, identify potential faculty advisors, and discuss research fit.',
      sessionNumber: 3,
      totalSessions: 12
    },
    {
      id: 'session-5',
      type: 'group',
      title: 'Funding & Scholarship Opportunities',
      mentorOrFacilitator: 'Dr. Meera Desai',
      mentorRole: 'Funding Specialist',
      date: '2026-01-05',
      time: '5:00 PM',
      duration: '75 minutes',
      status: 'completed',
      topics: ['Scholarships', 'Fellowships', 'Grants', 'Application Tips'],
      agenda: 'Explore funding opportunities specifically available for Bahujan students pursuing graduate education.',
      summary: 'Comprehensive overview of funding sources including Ford Foundation, Fulbright, and university-specific fellowships. Learned about application strategies and deadlines.',
      recording: {
        available: true,
        url: 'https://example.com/recording3',
        duration: '72 minutes'
      },
      resources: [
        {
          id: 'res-8',
          name: 'Funding Opportunities Database.xlsx',
          type: 'XLSX',
          size: '156 KB',
          uploadedBy: 'Dr. Meera Desai',
          url: '#'
        },
        {
          id: 'res-9',
          name: 'Fellowship Application Guide.pdf',
          type: 'PDF',
          size: '678 KB',
          uploadedBy: 'Dr. Meera Desai',
          url: '#'
        }
      ],
      followUpTasks: [
        {
          id: 'task-6',
          description: 'Research 5 funding opportunities that match your profile',
          dueDate: '2026-01-10',
          status: 'pending',
          uploadRequired: false
        },
        {
          id: 'task-7',
          description: 'Start Ford Foundation fellowship application',
          dueDate: '2026-01-15',
          status: 'pending',
          uploadRequired: false
        }
      ],
      attendees: 38
    }
  ];

  // Filter sessions
  const filteredSessions = pastSessions.filter(session => {
    const matchesType = typeFilter === 'all' || session.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || session.status === statusFilter;
    
    let matchesDateRange = true;
    if (dateFrom || dateTo) {
      const sessionDate = new Date(session.date);
      if (dateFrom) matchesDateRange = matchesDateRange && sessionDate >= new Date(dateFrom);
      if (dateTo) matchesDateRange = matchesDateRange && sessionDate <= new Date(dateTo);
    }
    
    return matchesType && matchesStatus && matchesDateRange;
  });

  // Handler functions
  const handleViewSummary = (session: PastSession) => {
    setSelectedSession(session);
    setShowSummaryModal(true);
  };

  const handleViewFeedback = (session: PastSession) => {
    setSelectedSession(session);
    setShowFeedbackModal(true);
  };

  const handleViewRecording = (session: PastSession) => {
    if (!session.recording?.available) return;
    setSelectedSession(session);
    setShowRecordingModal(true);
  };

  const handleViewResources = (session: PastSession) => {
    setSelectedSession(session);
    setShowResourcesModal(true);
  };

  const handleViewTasks = (session: PastSession) => {
    setSelectedSession(session);
    setShowTasksModal(true);
  };

  const handleAcknowledgeFeedback = (feedbackId: string) => {
    setAcknowledgedFeedback(prev => new Set([...prev, feedbackId]));
  };

  const handleToggleTask = (taskId: string) => {
    setCompletedTasks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(taskId)) {
        newSet.delete(taskId);
      } else {
        newSet.add(taskId);
      }
      return newSet;
    });
  };

  const handleDownloadResource = (resource: Resource) => {
    // Simulate file download by creating a temporary anchor element
    const link = document.createElement('a');
    link.href = resource.url;
    link.download = resource.name;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleRescheduleMissedSession = (session: PastSession) => {
    navigate('/mentee/my-mentor');
  };

  const isFeedbackAcknowledged = (session: PastSession): boolean => {
    if (!session.feedback) return false;
    return session.feedback.acknowledged || acknowledgedFeedback.has(session.feedback.id);
  };

  return (
    <MenteeLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Past Sessions</h1>
          <p className="text-gray-600">
            Review completed mentoring sessions and feedback
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Filters</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Date From */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date From
              </label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>

            {/* Date To */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date To
              </label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>

            {/* Session Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Session Type
              </label>
              <select
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as SessionType)}
              >
                <option value="all">All Types</option>
                <option value="one-on-one">One-on-One</option>
                <option value="group">Group Sessions</option>
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as SessionStatus)}
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="missed">Missed</option>
              </select>
            </div>
          </div>

          {/* Clear Filters */}
          {(dateFrom || dateTo || typeFilter !== 'all' || statusFilter !== 'all') && (
            <button
              onClick={() => {
                setDateFrom('');
                setDateTo('');
                setTypeFilter('all');
                setStatusFilter('all');
              }}
              className="mt-4 text-sm text-purple-700 hover:text-purple-900 font-medium flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              Clear Filters
            </button>
          )}
        </div>

        {/* Sessions List */}
        {filteredSessions.length > 0 ? (
          <div className="space-y-4">
            {filteredSessions.map((session) => (
              <div
                key={session.id}
                className={`bg-white rounded-xl border-2 p-6 transition-all hover:shadow-lg ${
                  session.status === 'missed' 
                    ? 'border-red-200 bg-red-50/30' 
                    : 'border-gray-200'
                }`}
              >
                {/* Session Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      {/* Session Type Badge */}
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        session.type === 'one-on-one'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {session.type === 'one-on-one' ? (
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            One-on-One
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            Group Session
                          </span>
                        )}
                      </span>

                      {/* Status Badge */}
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                        session.status === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {session.status === 'completed' ? (
                          <>
                            <CheckCircle className="w-3 h-3" />
                            Completed
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3" />
                            Missed
                          </>
                        )}
                      </span>

                      {/* Session Number */}
                      {session.sessionNumber && (
                        <span className="text-xs text-gray-500 font-medium">
                          Session {session.sessionNumber}/{session.totalSessions}
                        </span>
                      )}

                      {/* Feedback Acknowledged Badge */}
                      {session.feedback && isFeedbackAcknowledged(session) && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Feedback Viewed
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {session.title}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-gray-600 mb-3">
                      <span className="font-medium">{session.mentorOrFacilitator}</span>
                      {session.mentorRole && (
                        <>
                          <span className="text-gray-400">•</span>
                          <span className="text-sm">{session.mentorRole}</span>
                        </>
                      )}
                      {session.attendees && (
                        <>
                          <span className="text-gray-400">•</span>
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="text-sm">{session.attendees} attendees</span>
                        </>
                      )}
                    </div>

                    {/* Date and Time */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span>
                          {new Date(session.date).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>{session.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">•</span>
                        <span>{session.duration}</span>
                      </div>
                    </div>

                    {/* Topics */}
                    {session.topics && session.topics.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {session.topics.map((topic, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium flex items-center gap-1"
                          >
                            <Tag className="w-3 h-3" />
                            {topic}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                {session.status === 'completed' ? (
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => handleViewSummary(session)}
                      disabled={!session.summary}
                      className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                        session.summary
                          ? 'bg-purple-100 text-purple-800 hover:bg-purple-200'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <Eye className="w-4 h-4" />
                      View Summary
                    </button>

                    <button
                      onClick={() => handleViewFeedback(session)}
                      disabled={!session.feedback}
                      className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 relative ${
                        session.feedback
                          ? 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <MessageSquare className="w-4 h-4" />
                      View Feedback
                      {session.feedback && !isFeedbackAcknowledged(session) && (
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
                      )}
                    </button>

                    <button
                      onClick={() => handleViewRecording(session)}
                      disabled={!session.recording?.available}
                      className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                        session.recording?.available
                          ? 'bg-green-100 text-green-800 hover:bg-green-200'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                      title={!session.recording?.available ? 'Recording not available' : ''}
                    >
                      <PlayCircle className="w-4 h-4" />
                      View Recording
                    </button>

                    <button
                      onClick={() => handleViewResources(session)}
                      disabled={!session.resources || session.resources.length === 0}
                      className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                        session.resources && session.resources.length > 0
                          ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <FileDown className="w-4 h-4" />
                      Resources ({session.resources?.length || 0})
                    </button>

                    <button
                      onClick={() => handleViewTasks(session)}
                      disabled={!session.followUpTasks || session.followUpTasks.length === 0}
                      className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                        session.followUpTasks && session.followUpTasks.length > 0
                          ? 'bg-indigo-100 text-indigo-800 hover:bg-indigo-200'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <CheckSquare className="w-4 h-4" />
                      Follow-up Tasks ({session.followUpTasks?.filter(t => t.status === 'pending').length || 0})
                    </button>
                  </div>
                ) : (
                  /* Missed Session Actions */
                  <div className="flex items-center gap-4">
                    <p className="text-sm text-red-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      You missed this session
                    </p>
                    <button
                      onClick={() => handleRescheduleMissedSession(session)}
                      className="px-4 py-2 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Request Reschedule
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No Past Sessions Found
              </h3>
              <p className="text-gray-600 mb-6">
                {dateFrom || dateTo || typeFilter !== 'all' || statusFilter !== 'all'
                  ? 'Try adjusting your filters to see more sessions.'
                  : 'You haven\'t completed any mentoring sessions yet. Your session history will appear here after your first session.'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* SUMMARY MODAL */}
      {showSummaryModal && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold mb-1">{selectedSession.title}</h3>
                <p className="text-sm text-gray-600">
                  {new Date(selectedSession.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })} • {selectedSession.duration}
                </p>
              </div>
              <button
                onClick={() => setShowSummaryModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Agenda */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-600" />
                Session Agenda
              </h4>
              <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">
                {selectedSession.agenda}
              </p>
            </div>

            {/* Summary */}
            {selectedSession.summary && (
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                  Discussion Summary
                </h4>
                <p className="text-gray-700 leading-relaxed bg-blue-50 p-4 rounded-lg border border-blue-200">
                  {selectedSession.summary}
                </p>
              </div>
            )}

            <button
              onClick={() => setShowSummaryModal(false)}
              className="w-full px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* FEEDBACK MODAL */}
      {showFeedbackModal && selectedSession?.feedback && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold mb-1">Mentor Feedback</h3>
                <p className="text-sm text-gray-600">
                  {selectedSession.title} • {selectedSession.mentorOrFacilitator}
                </p>
              </div>
              <button
                onClick={() => setShowFeedbackModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Overall Feedback */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">Overall Feedback</h4>
              <p className="text-gray-700 leading-relaxed bg-blue-50 p-4 rounded-lg border border-blue-200">
                {selectedSession.feedback.content}
              </p>
            </div>

            {/* Strengths */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Strengths
              </h4>
              <ul className="space-y-2">
                {selectedSession.feedback.strengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-700">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas for Improvement */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                Areas for Improvement
              </h4>
              <ul className="space-y-2">
                {selectedSession.feedback.areasForImprovement.map((area, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-700">
                    <span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Next Steps */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-purple-600" />
                Recommended Next Steps
              </h4>
              <ul className="space-y-2">
                {selectedSession.feedback.nextSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-700">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Acknowledgment */}
            {!isFeedbackAcknowledged(selectedSession) && (
              <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="acknowledge"
                    onChange={(e) => {
                      if (e.target.checked) {
                        handleAcknowledgeFeedback(selectedSession.feedback!.id);
                      }
                    }}
                    className="mt-1 w-4 h-4 text-purple-600 rounded"
                  />
                  <label htmlFor="acknowledge" className="text-sm text-gray-700">
                    I have read and understood the feedback provided by my mentor
                  </label>
                </div>
              </div>
            )}

            {isFeedbackAcknowledged(selectedSession) && (
              <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  You have acknowledged this feedback
                </p>
              </div>
            )}

            <button
              onClick={() => setShowFeedbackModal(false)}
              className="w-full px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* RECORDING MODAL */}
      {showRecordingModal && selectedSession?.recording?.available && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold mb-1">Session Recording</h3>
                <p className="text-sm text-gray-600">
                  {selectedSession.title} • Duration: {selectedSession.recording.duration}
                </p>
              </div>
              <button
                onClick={() => setShowRecordingModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player Placeholder */}
            <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center mb-6">
              <div className="text-center">
                <PlayCircle className="w-16 h-16 text-white mx-auto mb-4" />
                <p className="text-white text-lg font-medium">Video Player</p>
                <p className="text-gray-300 text-sm mt-2">Recording playback would appear here</p>
                <button className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium">
                  Play Recording
                </button>
              </div>
            </div>

            {/* Recording Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> This recording will be available for 90 days. Download it if you need to keep it for reference.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => alert('Downloading recording...')}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Recording
              </button>
              <button
                onClick={() => setShowRecordingModal(false)}
                className="flex-1 px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESOURCES MODAL */}
      {showResourcesModal && selectedSession?.resources && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold mb-1">Session Resources</h3>
                <p className="text-sm text-gray-600">
                  {selectedSession.title}
                </p>
              </div>
              <button
                onClick={() => setShowResourcesModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedSession.resources.length > 0 ? (
              <div className="space-y-3 mb-6">
                {selectedSession.resources.map((resource) => (
                  <div
                    key={resource.id}
                    className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-purple-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{resource.name}</p>
                        <p className="text-xs text-gray-600">
                          {resource.type} • {resource.size} • by {resource.uploadedBy}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDownloadResource(resource)}
                      className="ml-3 px-4 py-2 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium text-sm flex items-center gap-2 flex-shrink-0"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No resources shared for this session</p>
              </div>
            )}

            <button
              onClick={() => setShowResourcesModal(false)}
              className="w-full px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* TASKS MODAL */}
      {showTasksModal && selectedSession?.followUpTasks && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold mb-1">Follow-up Tasks</h3>
                <p className="text-sm text-gray-600">
                  {selectedSession.title}
                </p>
              </div>
              <button
                onClick={() => setShowTasksModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedSession.followUpTasks.length > 0 ? (
              <div className="space-y-4 mb-6">
                {selectedSession.followUpTasks.map((task) => {
                  const isCompleted = task.status === 'completed' || completedTasks.has(task.id);
                  const isPastDue = new Date(task.dueDate) < new Date() && !isCompleted;
                  
                  return (
                    <div
                      key={task.id}
                      className={`p-4 border-2 rounded-lg transition-all ${
                        isCompleted 
                          ? 'bg-green-50 border-green-200' 
                          : isPastDue
                          ? 'bg-red-50 border-red-200'
                          : 'bg-white border-gray-200'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          onClick={() => handleToggleTask(task.id)}
                          disabled={task.status === 'completed'}
                          className={`mt-1 flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                            isCompleted
                              ? 'bg-green-600 border-green-600'
                              : 'border-gray-300 hover:border-purple-600'
                          }`}
                        >
                          {isCompleted && <CheckCircle className="w-4 h-4 text-white" />}
                        </button>
                        
                        <div className="flex-1">
                          <p className={`font-medium mb-1 ${
                            isCompleted ? 'text-green-900 line-through' : 'text-gray-900'
                          }`}>
                            {task.description}
                          </p>
                          
                          <div className="flex flex-wrap items-center gap-3 text-sm">
                            <span className={`flex items-center gap-1 ${
                              isPastDue ? 'text-red-700 font-semibold' : 'text-gray-600'
                            }`}>
                              <Calendar className="w-3.5 h-3.5" />
                              Due: {new Date(task.dueDate).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              })}
                              {isPastDue && ' (Overdue)'}
                            </span>
                            
                            {task.uploadRequired && (
                              <span className="px-2 py-0.5 bg-purple-100 text-purple-800 rounded text-xs font-semibold">
                                Upload Required
                              </span>
                            )}
                            
                            {isCompleted && task.uploadedFile && (
                              <span className="flex items-center gap-1 text-green-700">
                                <CheckCircle className="w-3.5 h-3.5" />
                                Uploaded: {task.uploadedFile}
                              </span>
                            )}
                          </div>
                          
                          {task.uploadRequired && !isCompleted && (
                            <button className="mt-3 px-4 py-2 bg-purple-900 text-white text-sm rounded-lg hover:bg-purple-800 transition-colors font-medium">
                              Upload File
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No follow-up tasks for this session</p>
              </div>
            )}

            <button
              onClick={() => setShowTasksModal(false)}
              className="w-full px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </MenteeLayout>
  );
}