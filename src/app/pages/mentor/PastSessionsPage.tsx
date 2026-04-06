import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar,
  Clock,
  FileText,
  Edit,
  Upload,
  CheckCircle,
  Circle,
  Search,
  Filter,
  ChevronDown,
  Download,
  Eye,
  User
} from 'lucide-react';

type SessionType = 'application-review' | 'research-discussion' | 'career-planning' | 'check-in' | 'feedback-session';

interface FollowUpTask {
  id: string;
  task: string;
  completed: boolean;
}

interface PastSession {
  id: string;
  scholarId: string;
  scholarName: string;
  scholarAvatar: string;
  academicStage: string;
  date: string;
  time: string;
  duration: number; // in minutes
  sessionType: SessionType;
  summary: string;
  notes: string;
  followUpTasks: FollowUpTask[];
  hasRecording: boolean;
  recordingUrl?: string;
}

export default function PastSessionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterScholar, setFilterScholar] = useState<string>('all');
  const [filterType, setFilterType] = useState<SessionType | 'all'>('all');
  const [showScholarDropdown, setShowScholarDropdown] = useState(false);
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [selectedSession, setSelectedSession] = useState<PastSession | null>(null);
  const [editingNotes, setEditingNotes] = useState(false);
  const [notesText, setNotesText] = useState('');

  // Mock past sessions data
  const sessions: PastSession[] = [
    {
      id: '1',
      scholarId: '1',
      scholarName: 'Rajesh Kumar',
      scholarAvatar: 'RK',
      academicStage: 'PhD',
      date: '2026-01-13',
      time: '2:00 PM EST',
      duration: 60,
      sessionType: 'research-discussion',
      summary: 'Reviewed dissertation proposal draft and discussed methodology improvements. Provided detailed feedback on literature review section.',
      notes: 'Rajesh has made excellent progress on his proposal. The research questions are well-defined, but the methodology section needs refinement.\n\nKey Discussion Points:\n• Literature review is comprehensive and well-organized\n• Research questions are clear and focused\n• Methodology needs more detail on data collection procedures\n• Timeline is realistic but should include buffer time\n\nStrengths:\n• Strong theoretical framework\n• Clear articulation of research contribution\n• Good understanding of relevant literature\n\nAreas for Improvement:\n• Add more detail to sampling strategy\n• Clarify data analysis approach\n• Include ethical considerations section\n\nNext Steps:\n• Revise methodology section\n• Identify 3 potential committee members\n• Schedule meetings with potential advisors',
      followUpTasks: [
        { id: '1', task: 'Revise methodology section based on feedback', completed: true },
        { id: '2', task: 'Identify 3 potential committee members', completed: true },
        { id: '3', task: 'Schedule committee member meetings', completed: false }
      ],
      hasRecording: true,
      recordingUrl: '#'
    },
    {
      id: '2',
      scholarId: '4',
      scholarName: 'Vikram Patel',
      scholarAvatar: 'VP',
      academicStage: 'UG',
      date: '2026-01-12',
      time: '3:00 PM EST',
      duration: 45,
      sessionType: 'application-review',
      summary: 'Discussed graduate school research strategy and GRE preparation. Identified 8 target programs across different tiers.',
      notes: 'Vikram is doing excellent work in his GRE preparation and has a clear vision for graduate school.\n\nGRE Preparation Update:\n• Completed full-length practice test\n• Scored 325 (165 Q, 160 V)\n• Target score: 330+\n• Test date: February 15, 2026\n\nProgram Research:\n• Identified 8 target programs (3 reach, 3 match, 2 safety)\n• Focus areas: Machine Learning, AI, Computer Vision\n• Preference for West Coast schools\n\nNext Steps for Vikram:\n• Complete GRE preparation and take test\n• Start drafting statement of purpose\n• Reach out to current students/alumni\n• Request letters of recommendation',
      followUpTasks: [
        { id: '1', task: 'Complete GRE test registration', completed: true },
        { id: '2', task: 'Draft statement of purpose outline', completed: false },
        { id: '3', task: 'Contact 3 current graduate students', completed: false }
      ],
      hasRecording: false
    },
    {
      id: '3',
      scholarId: '2',
      scholarName: 'Priya Sharma',
      scholarAvatar: 'PS',
      academicStage: 'Masters',
      date: '2025-12-20',
      time: '4:00 PM EST',
      duration: 60,
      sessionType: 'career-planning',
      summary: 'Explored PhD application strategy and discussed faculty outreach for Fall 2027 admissions.',
      notes: 'Priya is well-positioned for PhD applications but needs to be more proactive in faculty outreach.\n\nPhD Application Planning:\n• Target admission: Fall 2027\n• Focus: Data Science, Machine Learning\n• Geographic preference: flexible\n• Funding: requires full funding (RA/TA/Fellowship)\n\nFaculty Outreach Strategy:\n• Identified 12 potential advisors across 8 programs\n• Drafted email template for initial contact\n• Plans to reach out to 5 faculty by end of January\n\nApplication Timeline:\n• Jan-Mar 2026: Faculty outreach and networking\n• Apr-Jun 2026: Finalize program list\n• Jul-Sep 2026: Work on application materials\n• Oct-Dec 2026: Submit applications\n\nConcerns:\n• Needs to improve research experience\n• Should consider NSF GRFP application\n• May need to strengthen quantitative skills',
      followUpTasks: [
        { id: '1', task: 'Send initial emails to 5 potential advisors', completed: true },
        { id: '2', task: 'Research NSF GRFP requirements', completed: true },
        { id: '3', task: 'Enroll in advanced statistics course', completed: false }
      ],
      hasRecording: true,
      recordingUrl: '#'
    },
    {
      id: '4',
      scholarId: '3',
      scholarName: 'Anita Desai',
      scholarAvatar: 'AD',
      academicStage: 'PhD',
      date: '2026-01-07',
      time: '1:00 PM EST',
      duration: 60,
      sessionType: 'feedback-session',
      summary: 'Addressed concerns about research timeline delays and discussed strategies to get back on track.',
      notes: 'Anita is experiencing significant delays in her research timeline. This session focused on identifying barriers and creating an action plan.\n\nCurrent Challenges:\n• IRB application not yet submitted (2 months overdue)\n• Difficulty finalizing research methodology\n• Limited progress on literature review\n• Feeling overwhelmed and stressed\n\nRoot Causes Identified:\n• Perfectionism leading to analysis paralysis\n• Lack of clear short-term milestones\n• Limited advisor support\n• External personal stressors\n\nAction Plan:\n• Break IRB application into smaller tasks\n• Set weekly rather than monthly goals\n• Schedule weekly check-ins with advisor\n• Consider counseling services if needed\n\nImmediate Next Steps:\n• Complete IRB Section 1-3 this week\n• Meet with IRB coordinator for guidance\n• Schedule advisor meeting to discuss concerns\n• Join writing accountability group\n\nFollow-up: Schedule check-in session in 2 weeks to monitor progress.',
      followUpTasks: [
        { id: '1', task: 'Complete IRB application sections 1-3', completed: false },
        { id: '2', task: 'Meet with IRB coordinator', completed: false },
        { id: '3', task: 'Schedule advisor meeting', completed: false },
        { id: '4', task: 'Join writing accountability group', completed: false }
      ],
      hasRecording: false
    },
    {
      id: '5',
      scholarId: '5',
      scholarName: 'Meera Singh',
      scholarAvatar: 'MS',
      academicStage: 'Masters',
      date: '2026-01-15',
      time: '5:00 PM EST',
      duration: 45,
      sessionType: 'check-in',
      summary: 'Celebrated thesis proposal approval and discussed next steps for literature review.',
      notes: 'Great session! Meera\'s thesis proposal was approved by her committee with minor revisions.\n\nThesis Proposal Status:\n• Approved with minor revisions\n• Committee feedback was overwhelmingly positive\n• Chair praised the clarity of research questions\n• Minor revisions due by February 1st\n\nLiterature Review Planning:\n• Will follow systematic review methodology\n• Identified 5 key databases to search\n• Created preliminary keyword list\n• Target: 50-75 sources\n\nTimeline:\n• Feb 2026: Complete literature review\n• Mar-Apr 2026: Data collection\n• May-Jun 2026: Data analysis\n• Jul-Aug 2026: Write thesis chapters\n• Sep 2026: Defend thesis\n• Dec 2026: Graduate\n\nCareer Planning:\n• Considering both PhD and industry positions\n• Will discuss this more in upcoming career planning session\n• Needs to start networking and attending conferences',
      followUpTasks: [
        { id: '1', task: 'Submit minor proposal revisions', completed: true },
        { id: '2', task: 'Begin systematic literature review', completed: true },
        { id: '3', task: 'Register for spring conference', completed: false }
      ],
      hasRecording: true,
      recordingUrl: '#'
    }
  ];

  const scholars = Array.from(new Set(sessions.map(s => ({ id: s.scholarId, name: s.scholarName }))));

  const filteredSessions = sessions.filter(session => {
    const matchesSearch = 
      session.scholarName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.notes.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesScholar = filterScholar === 'all' || session.scholarId === filterScholar;
    const matchesType = filterType === 'all' || session.sessionType === filterType;
    return matchesSearch && matchesScholar && matchesType;
  });

  const totalFollowUps = sessions.reduce((acc, session) => acc + session.followUpTasks.length, 0);
  const completedFollowUps = sessions.reduce(
    (acc, session) => acc + session.followUpTasks.filter(task => task.completed).length, 
    0
  );

  const getSessionTypeStyles = (type: SessionType) => {
    switch (type) {
      case 'application-review':
        return { color: 'bg-purple-100 text-purple-800', label: 'Application Review' };
      case 'research-discussion':
        return { color: 'bg-blue-100 text-blue-800', label: 'Research Discussion' };
      case 'career-planning':
        return { color: 'bg-green-100 text-green-800', label: 'Career Planning' };
      case 'check-in':
        return { color: 'bg-yellow-100 text-yellow-800', label: 'Check-In' };
      case 'feedback-session':
        return { color: 'bg-red-100 text-red-800', label: 'Feedback Session' };
    }
  };

  const handleViewNotes = (session: PastSession) => {
    setSelectedSession(session);
    setNotesText(session.notes);
    setEditingNotes(false);
  };

  const handleSaveNotes = () => {
    // Here you would save the notes to the backend
    console.log('Saving notes:', notesText);
    setEditingNotes(false);
  };

  const toggleFollowUpTask = (sessionId: string, taskId: string) => {
    // Here you would update the task status in the backend
    console.log('Toggling task:', sessionId, taskId);
  };

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Past Sessions</h1>
              <p className="text-gray-600">Review completed sessions and follow-up tasks</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">{sessions.length}</div>
              <div className="text-sm text-gray-600">Completed Sessions</div>
            </div>
          </div>
        </div>

        {/* Follow-up Tasks Summary */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Follow-up Tasks</h3>
              <p className="text-sm text-gray-600">Track action items from past sessions</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {completedFollowUps} / {totalFollowUps}
              </div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all"
                style={{ width: `${(completedFollowUps / totalFollowUps) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search sessions by scholar, summary, or notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Scholar Filter */}
            <div className="relative">
              <button
                onClick={() => setShowScholarDropdown(!showScholarDropdown)}
                className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Scholar: {filterScholar === 'all' ? 'All' : scholars.find(s => s.id === filterScholar)?.name}</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showScholarDropdown && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-10">
                  <button
                    onClick={() => {
                      setFilterScholar('all');
                      setShowScholarDropdown(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                  >
                    All Scholars
                  </button>
                  {scholars.map(scholar => (
                    <button
                      key={scholar.id}
                      onClick={() => {
                        setFilterScholar(scholar.id);
                        setShowScholarDropdown(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                    >
                      {scholar.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Type Filter */}
            <div className="relative">
              <button
                onClick={() => setShowTypeDropdown(!showTypeDropdown)}
                className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Type: {filterType === 'all' ? 'All' : getSessionTypeStyles(filterType).label}</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showTypeDropdown && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-10">
                  <button
                    onClick={() => {
                      setFilterType('all');
                      setShowTypeDropdown(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                  >
                    All Types
                  </button>
                  {(['application-review', 'research-discussion', 'career-planning', 'check-in', 'feedback-session'] as SessionType[]).map(type => {
                    const styles = getSessionTypeStyles(type);
                    return (
                      <button
                        key={type}
                        onClick={() => {
                          setFilterType(type);
                          setShowTypeDropdown(false);
                        }}
                        className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                      >
                        {styles.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sessions List */}
        <div className="space-y-4">
          {filteredSessions.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 font-medium mb-2">No past sessions found</p>
              <p className="text-sm text-gray-500">Try adjusting your search or filters</p>
            </div>
          ) : (
            filteredSessions.map((session) => {
              const sessionTypeStyles = getSessionTypeStyles(session.sessionType);
              const incompleteTasks = session.followUpTasks.filter(task => !task.completed).length;

              return (
                <div
                  key={session.id}
                  className="bg-white rounded-xl border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <div className="p-6">
                    <div className="flex items-start gap-6">
                      {/* Scholar Avatar */}
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                        {session.scholarAvatar}
                      </div>

                      {/* Main Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">{session.scholarName}</h3>
                              <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full font-medium">
                                {session.academicStage}
                              </span>
                              <span className={`text-xs px-2 py-1 rounded-full font-medium ${sessionTypeStyles.color}`}>
                                {sessionTypeStyles.label}
                              </span>
                              {session.hasRecording && (
                                <span className="text-xs px-2 py-1 bg-purple-100 text-purple-800 rounded-full font-medium">
                                  📹 Recording
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {new Date(session.date).toLocaleDateString('en-US', { 
                                  month: 'short', 
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {session.duration} minutes
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Summary */}
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                          <p className="text-sm text-gray-900">{session.summary}</p>
                        </div>

                        {/* Follow-up Tasks */}
                        {session.followUpTasks.length > 0 && (
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                            <div className="flex items-center justify-between mb-2">
                              <p className="text-xs font-medium text-blue-900">Follow-up Tasks</p>
                              {incompleteTasks > 0 && (
                                <span className="text-xs px-2 py-0.5 bg-blue-200 text-blue-800 rounded-full font-medium">
                                  {incompleteTasks} pending
                                </span>
                              )}
                            </div>
                            <div className="space-y-2">
                              {session.followUpTasks.map(task => (
                                <div key={task.id} className="flex items-start gap-2">
                                  <button
                                    onClick={() => toggleFollowUpTask(session.id, task.id)}
                                    className={`flex-shrink-0 mt-0.5 ${
                                      task.completed ? 'text-green-600' : 'text-gray-400 hover:text-blue-600'
                                    }`}
                                  >
                                    {task.completed ? (
                                      <CheckCircle className="w-4 h-4" />
                                    ) : (
                                      <Circle className="w-4 h-4" />
                                    )}
                                  </button>
                                  <p className={`text-sm ${
                                    task.completed ? 'text-gray-500 line-through' : 'text-gray-900'
                                  }`}>
                                    {task.task}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Actions */}
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleViewNotes(session)}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                          >
                            <Eye className="w-4 h-4" />
                            View Notes
                          </button>
                          {session.hasRecording && (
                            <a
                              href={session.recordingUrl}
                              download
                              className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                            >
                              <Download className="w-4 h-4" />
                              Download Recording
                            </a>
                          )}
                          <Link
                            to={`/mentor/scholars/${session.scholarId}/profile`}
                            className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                          >
                            <User className="w-4 h-4" />
                            Scholar Profile
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Notes Modal */}
      {selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">{selectedSession.scholarName}</h2>
                  <p className="text-sm text-gray-600">
                    {new Date(selectedSession.date).toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric',
                      year: 'numeric'
                    })} • {selectedSession.duration} minutes
                  </p>
                </div>
                <button
                  onClick={() => setSelectedSession(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <FileText className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto flex-1">
              {editingNotes ? (
                <textarea
                  value={notesText}
                  onChange={(e) => setNotesText(e.target.value)}
                  className="w-full h-96 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                />
              ) : (
                <div className="prose prose-sm max-w-none">
                  {notesText.split('\n').map((paragraph, index) => (
                    <p key={index} className="text-gray-900 mb-3 whitespace-pre-wrap">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-200 bg-gray-50 flex gap-3">
              {editingNotes ? (
                <>
                  <button
                    onClick={handleSaveNotes}
                    className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                  >
                    Save Notes
                  </button>
                  <button
                    onClick={() => {
                      setEditingNotes(false);
                      setNotesText(selectedSession.notes);
                    }}
                    className="flex-1 px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setEditingNotes(true)}
                    className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Edit className="w-4 h-4" />
                    Edit Notes
                  </button>
                  <button
                    onClick={() => setSelectedSession(null)}
                    className="flex-1 px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-lg transition-colors"
                  >
                    Close
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </MentorLayout>
  );
}