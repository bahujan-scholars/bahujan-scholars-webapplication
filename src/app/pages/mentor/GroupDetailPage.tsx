import { MentorLayout } from '@/app/components/MentorLayout';
import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowLeft,
  Users,
  Calendar,
  Clock,
  Video,
  FileText,
  Download,
  CheckCircle,
  XCircle,
  TrendingUp,
  MessageSquare,
  Upload,
  Send,
  X,
  File,
  User,
  Mail,
  GraduationCap
} from 'lucide-react';

export default function GroupDetailPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<'overview' | 'sessions' | 'scholars' | 'resources'>('overview');
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [notesModalOpen, setNotesModalOpen] = useState(false);
  const [resourceModalOpen, setResourceModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState<any>(null);

  // Mock group data
  const groups: any = {
    '1': {
      id: '1',
      programName: 'PhD Application Success Cohort - Fall 2027',
      description: 'Comprehensive support for scholars applying to PhD programs in Fall 2027. Covers application strategy, statement of purpose, faculty outreach, and interview preparation.',
      goal: 'Support scholars through the complete PhD application process from program selection to interview preparation, with focus on competitive applications to top-tier programs.',
      schedule: 'Bi-weekly sessions on Tuesdays, 6:00 PM EST',
      duration: '12 weeks (September 2025 - December 2025)',
      mentorRole: 'lead',
      mentors: [
        { id: 1, name: 'Dr. Rajesh Kumar', role: 'Lead Mentor', expertise: 'Computer Science PhD Applications' },
        { id: 2, name: 'Dr. Priya Sharma', role: 'Co-Mentor', expertise: 'STEM PhD Funding Strategies' }
      ],
      totalScholars: 24,
      activeScholars: 22,
      averageAttendance: 85,
      upcomingSessions: [
        {
          id: 's1',
          date: '2026-01-28',
          time: '6:00 PM EST',
          topic: 'Crafting Compelling Personal Statements',
          description: 'Learn how to write personal statements that stand out. We\'ll review examples and provide a framework for structuring your narrative.',
          materials: ['Personal Statement Template', 'Example Essays']
        },
        {
          id: 's2',
          date: '2026-02-11',
          time: '6:00 PM EST',
          topic: 'Faculty Outreach & Building Connections',
          description: 'Strategies for reaching out to potential advisors and building meaningful connections before applying.',
          materials: ['Email Templates', 'Faculty Research Guide']
        },
        {
          id: 's3',
          date: '2026-02-25',
          time: '6:00 PM EST',
          topic: 'Interview Preparation & Mock Interviews',
          description: 'Practice common interview questions and receive feedback in a supportive environment.',
          materials: ['Interview Question Bank']
        }
      ],
      pastSessions: [
        {
          id: 'ps1',
          date: '2026-01-14',
          topic: 'Understanding PhD Program Structures',
          attendance: 21,
          totalScholars: 24,
          attendanceRate: 88,
          hasNotes: true,
          notesPreview: 'Discussed different PhD program models, funding structures, and how to research programs that align with career goals...'
        },
        {
          id: 'ps2',
          date: '2025-12-17',
          topic: 'Building a Strong Academic CV',
          attendance: 20,
          totalScholars: 24,
          attendanceRate: 83,
          hasNotes: true,
          notesPreview: 'Covered CV formatting, highlighting research experience, and tailoring applications for different programs...'
        },
        {
          id: 'ps3',
          date: '2025-12-03',
          topic: 'GRE Preparation Strategies',
          attendance: 22,
          totalScholars: 24,
          attendanceRate: 92,
          hasNotes: true,
          notesPreview: 'Reviewed test-taking strategies, study resources, and when GRE scores matter most in applications...'
        },
        {
          id: 'ps4',
          date: '2025-11-19',
          topic: 'Research Statement Workshop',
          attendance: 19,
          totalScholars: 24,
          attendanceRate: 79,
          hasNotes: false
        },
        {
          id: 'ps5',
          date: '2025-11-05',
          topic: 'Program Selection & Application Timeline',
          attendance: 23,
          totalScholars: 24,
          attendanceRate: 96,
          hasNotes: true,
          notesPreview: 'Created application timelines and discussed how to select programs that match research interests and career goals...'
        }
      ],
      resources: [
        {
          id: 'r1',
          title: 'PhD Application Timeline Template',
          category: 'Templates & Examples',
          uploadedBy: 'Dr. Rajesh Kumar',
          uploadedDate: '2025-09-15',
          fileType: 'PDF',
          downloads: 24
        },
        {
          id: 'r2',
          title: 'Personal Statement Examples - Computer Science',
          category: 'Reading Materials',
          uploadedBy: 'Dr. Priya Sharma',
          uploadedDate: '2025-10-20',
          fileType: 'PDF',
          downloads: 22
        },
        {
          id: 'r3',
          title: 'GRE Study Resource Guide',
          category: 'Additional Resources',
          uploadedBy: 'Dr. Rajesh Kumar',
          uploadedDate: '2025-11-01',
          fileType: 'PDF',
          downloads: 21
        },
        {
          id: 'r4',
          title: 'Faculty Outreach Email Templates',
          category: 'Templates & Examples',
          uploadedBy: 'Dr. Priya Sharma',
          uploadedDate: '2025-12-10',
          fileType: 'DOCX',
          downloads: 20
        }
      ],
      scholars: [
        { id: 1, name: 'Amit Patel', email: 'amit.patel@university.edu', stage: 'UG', field: 'Computer Science', attendance: 92 },
        { id: 2, name: 'Sneha Desai', email: 'sneha.desai@college.edu', stage: 'UG', field: 'Data Science', attendance: 88 },
        { id: 3, name: 'Kiran Singh', email: 'kiran.singh@university.edu', stage: 'Masters', field: 'AI/ML', attendance: 96 },
        { id: 4, name: 'Priya Reddy', email: 'priya.reddy@college.edu', stage: 'UG', field: 'Computer Science', attendance: 75 },
        { id: 5, name: 'Rahul Sharma', email: 'rahul.sharma@university.edu', stage: 'Masters', field: 'Robotics', attendance: 83 },
        { id: 6, name: 'Anjali Gupta', email: 'anjali.gupta@college.edu', stage: 'UG', field: 'Data Science', attendance: 100 },
        { id: 7, name: 'Vikram Kumar', email: 'vikram.kumar@university.edu', stage: 'UG', field: 'Computer Engineering', attendance: 79 },
        { id: 8, name: 'Meera Iyer', email: 'meera.iyer@college.edu', stage: 'Masters', field: 'HCI', attendance: 92 }
      ]
    }
  };

  const group = groups[id as string];

  if (!group) {
    return (
      <MentorLayout>
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 font-medium mb-2">Group not found</p>
            <Link
              to="/mentor/groups/active"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Active Groups
            </Link>
          </div>
        </div>
      </MentorLayout>
    );
  }

  const handleAddNotes = (session: any) => {
    setSelectedSession(session);
    setNotesModalOpen(true);
  };

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link
          to="/mentor/groups/active"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Active Groups</span>
        </Link>

        {/* Header */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{group.programName}</h1>
                <span className="text-xs px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
                  Lead Mentor
                </span>
              </div>
              <p className="text-gray-600">{group.description}</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMessageModalOpen(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Message Group
            </button>
            <button
              onClick={() => setResourceModalOpen(true)}
              className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              Upload Resource
            </button>
            <Link
              to="/mentor/groups/calendar"
              className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              View Calendar
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Total Scholars</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{group.totalScholars}</div>
            <p className="text-xs text-gray-500 mt-1">{group.activeScholars} active</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Avg. Attendance</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{group.averageAttendance}%</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Upcoming Sessions</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{group.upcomingSessions.length}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Completed Sessions</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{group.pastSessions.length}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'overview'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('sessions')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'sessions'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Sessions
              </button>
              <button
                onClick={() => setActiveTab('scholars')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'scholars'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Scholars
              </button>
              <button
                onClick={() => setActiveTab('resources')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'resources'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Resources
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Program Goal</h3>
                  <p className="text-gray-700 leading-relaxed">{group.goal}</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Schedule</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-700">{group.schedule}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-700">{group.duration}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Mentoring Team</h3>
                    <div className="space-y-3">
                      {group.mentors.map((mentor: any) => (
                        <div key={mentor.id} className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                            {mentor.name.split(' ').map((n: string) => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{mentor.name}</p>
                            <p className="text-xs text-blue-600">{mentor.role}</p>
                            <p className="text-xs text-gray-600">{mentor.expertise}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Next Session</h3>
                  {group.upcomingSessions.length > 0 && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {group.upcomingSessions[0].topic}
                          </h4>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(group.upcomingSessions[0].date).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {group.upcomingSessions[0].time}
                            </div>
                          </div>
                          <p className="text-sm text-gray-700">{group.upcomingSessions[0].description}</p>
                        </div>
                        <Link
                          to={`/meeting/join?session=${group.upcomingSessions[0].id}`}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                        >
                          <Video className="w-4 h-4" />
                          Join Session
                        </Link>
                      </div>
                      {group.upcomingSessions[0].materials && (
                        <div className="mt-3 pt-3 border-t border-blue-200">
                          <p className="text-xs font-medium text-gray-700 mb-2">Session Materials:</p>
                          <div className="flex flex-wrap gap-2">
                            {group.upcomingSessions[0].materials.map((material: string, idx: number) => (
                              <span
                                key={idx}
                                className="text-xs px-2 py-1 bg-white border border-blue-200 text-blue-700 rounded"
                              >
                                {material}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Sessions Tab */}
            {activeTab === 'sessions' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Upcoming Sessions ({group.upcomingSessions.length})
                  </h3>
                  <div className="space-y-3">
                    {group.upcomingSessions.map((session: any) => (
                      <div key={session.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-1">{session.topic}</h4>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {new Date(session.date).toLocaleDateString()}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {session.time}
                              </div>
                            </div>
                            <p className="text-sm text-gray-700">{session.description}</p>
                          </div>
                          <Link
                            to={`/meeting/join?session=${session.id}`}
                            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-1"
                          >
                            <Video className="w-4 h-4" />
                            Join
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Past Sessions ({group.pastSessions.length})
                  </h3>
                  <div className="space-y-3">
                    {group.pastSessions.map((session: any) => (
                      <div key={session.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1">
                              <h4 className="font-semibold text-gray-900">{session.topic}</h4>
                              {session.hasNotes ? (
                                <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full font-medium flex items-center gap-1">
                                  <CheckCircle className="w-3 h-3" />
                                  Notes Added
                                </span>
                              ) : (
                                <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full font-medium flex items-center gap-1">
                                  <XCircle className="w-3 h-3" />
                                  No Notes
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {new Date(session.date).toLocaleDateString()}
                              </div>
                              <div className="flex items-center gap-1">
                                <Users className="w-4 h-4" />
                                {session.attendance}/{session.totalScholars} attended ({session.attendanceRate}%)
                              </div>
                            </div>
                            {session.hasNotes && session.notesPreview && (
                              <p className="text-sm text-gray-700">{session.notesPreview}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {!session.hasNotes && (
                              <button
                                onClick={() => handleAddNotes(session)}
                                className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-1"
                              >
                                <FileText className="w-4 h-4" />
                                Add Notes
                              </button>
                            )}
                            {session.hasNotes && (
                              <button className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-1">
                                <FileText className="w-4 h-4" />
                                View Notes
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Scholars Tab */}
            {activeTab === 'scholars' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Scholars ({group.scholars.length})
                  </h3>
                  <div className="text-sm text-gray-600">
                    Read-only view • Contact admin to modify participant list
                  </div>
                </div>
                <div className="space-y-2">
                  {group.scholars.map((scholar: any) => (
                    <div
                      key={scholar.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                          {scholar.name.split(' ').map((n: string) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{scholar.name}</p>
                          <div className="flex items-center gap-3 text-xs text-gray-600">
                            <span className="flex items-center gap-1">
                              <Mail className="w-3 h-3" />
                              {scholar.email}
                            </span>
                            <span className="flex items-center gap-1">
                              <GraduationCap className="w-3 h-3" />
                              {scholar.stage} - {scholar.field}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm font-semibold text-gray-900">{scholar.attendance}%</p>
                          <p className="text-xs text-gray-600">Attendance</p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                          scholar.attendance >= 90 ? 'bg-green-100 text-green-700' :
                          scholar.attendance >= 75 ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {scholar.attendance >= 90 ? 'Excellent' :
                           scholar.attendance >= 75 ? 'Good' : 'Needs Attention'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Resources Tab */}
            {activeTab === 'resources' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Shared Resources ({group.resources.length})
                  </h3>
                  <button
                    onClick={() => setResourceModalOpen(true)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    Upload Resource
                  </button>
                </div>
                <div className="space-y-2">
                  {group.resources.map((resource: any) => (
                    <div
                      key={resource.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                          <File className="w-5 h-5 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{resource.title}</p>
                          <div className="flex items-center gap-3 text-xs text-gray-600">
                            <span className="px-2 py-0.5 bg-gray-100 rounded">{resource.category}</span>
                            <span>Uploaded by {resource.uploadedBy}</span>
                            <span>{new Date(resource.uploadedDate).toLocaleDateString()}</span>
                            <span>{resource.downloads} downloads</span>
                          </div>
                        </div>
                      </div>
                      <button className="px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-1">
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Message Group Modal */}
      {messageModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Message Group</h2>
                <p className="text-sm text-gray-600 mt-1">{group.programName}</p>
              </div>
              <button
                onClick={() => setMessageModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter message subject"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  rows={8}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Write your message to all scholars in this group..."
                />
              </div>
              <div className="mb-6">
                <label className="flex items-center gap-2 text-sm text-gray-600">
                  <input type="checkbox" className="rounded" defaultChecked />
                  Send email notification to all group members
                </label>
              </div>
              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setMessageModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setMessageModalOpen(false)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Session Notes Modal */}
      {notesModalOpen && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Add Session Notes</h2>
                <p className="text-sm text-gray-600 mt-1">{selectedSession.topic}</p>
              </div>
              <button
                onClick={() => setNotesModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Key Discussion Points
                </label>
                <textarea
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Summarize key points discussed during the session..."
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Action Items
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="List any action items or follow-ups for scholars..."
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Attendance
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-700">Present</span>
                    <input
                      type="number"
                      className="w-20 px-3 py-1 border border-gray-300 rounded text-sm"
                      defaultValue={selectedSession.attendance}
                      max={group.totalScholars}
                      min={0}
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-700">Absent</span>
                    <input
                      type="number"
                      className="w-20 px-3 py-1 border border-gray-300 rounded text-sm"
                      defaultValue={group.totalScholars - selectedSession.attendance}
                      max={group.totalScholars}
                      min={0}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setNotesModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setNotesModalOpen(false)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  Save Notes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Resource Modal */}
      {resourceModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Upload Resource</h2>
                <p className="text-sm text-gray-600 mt-1">{group.programName}</p>
              </div>
              <button
                onClick={() => setResourceModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Resource Title
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter resource title"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe the resource and how scholars should use it..."
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Session Materials</option>
                  <option>Reading Materials</option>
                  <option>Templates & Examples</option>
                  <option>Additional Resources</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  File Upload
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-1">
                    <span className="text-blue-600 font-medium">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">PDF, DOC, PPT, or ZIP (max. 25MB)</p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setResourceModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setResourceModalOpen(false)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Upload Resource
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </MentorLayout>
  );
}
