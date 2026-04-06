import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Users, Calendar, Edit, UserPlus, UserMinus, Send, 
  Upload, Download, FileText, Video, X, CheckCircle, Search,
  RefreshCw, PauseCircle, StopCircle, Archive, MessageSquare,
  Eye, ChevronDown, ChevronUp, AlertCircle, Link as LinkIcon, Clock, Info
} from 'lucide-react';

interface Participant {
  id: string;
  name: string;
  email: string;
  role: 'Mentor' | 'Scholar' | 'Community Member' | 'Registered Student';
  joinedDate: string;
  attendanceRate: number;
}

interface Session {
  id: string;
  title: string;
  date: string;
  time: string;
  attendees: number;
  totalParticipants: number;
  status: 'completed' | 'upcoming' | 'cancelled';
  meetingLink?: string;
  recordingUrl?: string;
  notes?: string;
  resources?: { id: string; name: string; url: string }[];
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
}

interface Resource {
  id: string;
  name: string;
  type: string;
  uploadedBy: string;
  date: string;
  url: string;
}

type SessionTab = 'overview' | 'attendance' | 'notes' | 'recording' | 'resources';

export default function GroupMentoringViewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [showAddParticipantModal, setShowAddParticipantModal] = useState(false);
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showReplaceFacilitatorModal, setShowReplaceFacilitatorModal] = useState(false);
  const [showPauseModal, setShowPauseModal] = useState(false);
  const [showEndModal, setShowEndModal] = useState(false);
  const [showArchiveModal, setShowArchiveModal] = useState(false);
  const [showSessionDrawer, setShowSessionDrawer] = useState(false);
  const [selectedSessionTab, setSelectedSessionTab] = useState<SessionTab>('overview');
  
  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [searchParticipants, setSearchParticipants] = useState('');
  const [searchNewParticipants, setSearchNewParticipants] = useState('');
  const [selectedNewParticipants, setSelectedNewParticipants] = useState<string[]>([]);
  
  const [announcementTitle, setAnnouncementTitle] = useState('');
  const [announcementContent, setAnnouncementContent] = useState('');
  const [pauseReason, setPauseReason] = useState('');
  const [resourceTitle, setResourceTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [facilitatorSearch, setFacilitatorSearch] = useState('');
  const [selectedCurrentFacilitator, setSelectedCurrentFacilitator] = useState('');
  const [selectedNewFacilitator, setSelectedNewFacilitator] = useState('');
  
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Mock data
  const groupData = {
    id: '1',
    name: 'PhD Application Bootcamp',
    description: 'Comprehensive 8-week program covering all aspects of PhD applications including university selection, statement of purpose writing, CV preparation, and interview strategies. This program emphasizes collective learning and peer support.',
    type: 'Cohort',
    status: 'Active',
    audience: 'Both Members & Registered Students',
    facilitators: [
      { id: '1', name: 'Dr. Aisha Patel', email: 'aisha@example.com' },
      { id: '2', name: 'Prof. Rajesh Kumar', email: 'rajesh@example.com' }
    ],
    createdDate: '2023-12-01',
    schedule: 'Every Monday & Thursday, 6:00 PM ET',
    avgAttendance: 92,
    recordingPolicy: 'All sessions recorded and posted to YouTube within 24 hours'
  };

  const [participants] = useState<Participant[]>([
    { id: '1', name: 'Amit Singh', email: 'amit@example.com', role: 'Scholar', joinedDate: '2023-12-05', attendanceRate: 95 },
    { id: '2', name: 'Neha Desai', email: 'neha@example.com', role: 'Scholar', joinedDate: '2023-12-05', attendanceRate: 100 },
    { id: '3', name: 'Dr. Priya Sharma', email: 'priya@example.com', role: 'Mentor', joinedDate: '2023-12-01', attendanceRate: 100 },
    { id: '4', name: 'Rohan Verma', email: 'rohan@example.com', role: 'Community Member', joinedDate: '2023-12-10', attendanceRate: 80 },
    { id: '5', name: 'Anjali Rao', email: 'anjali@example.com', role: 'Registered Student', joinedDate: '2023-12-05', attendanceRate: 90 },
    { id: '6', name: 'Pradeep Kumar', email: 'pradeep@example.com', role: 'Scholar', joinedDate: '2023-12-06', attendanceRate: 85 },
    { id: '7', name: 'Lakshmi Reddy', email: 'lakshmi@example.com', role: 'Community Member', joinedDate: '2023-12-08', attendanceRate: 92 }
  ]);

  const sessions: Session[] = [
    { 
      id: '1', 
      title: 'Program Orientation & Goal Setting', 
      date: '2024-01-08',
      time: '6:00 PM ET',
      attendees: 42, 
      totalParticipants: 45, 
      status: 'completed',
      meetingLink: 'https://zoom.us/j/123456789',
      recordingUrl: 'https://youtube.com/watch?v=abc123',
      notes: 'Great start to the program. All participants introduced themselves and set clear goals.',
      resources: [
        { id: 'r1', name: 'Program Syllabus.pdf', url: '#' },
        { id: 'r2', name: 'Goal Setting Template.docx', url: '#' }
      ]
    },
    { 
      id: '2', 
      title: 'University Selection Strategy', 
      date: '2024-01-11',
      time: '6:00 PM ET',
      attendees: 45, 
      totalParticipants: 45, 
      status: 'completed',
      meetingLink: 'https://zoom.us/j/123456789',
      recordingUrl: 'https://youtube.com/watch?v=def456',
      notes: 'Covered how to research universities and identify good fit programs.',
      resources: []
    },
    { 
      id: '3', 
      title: 'Statement of Purpose Workshop', 
      date: '2024-01-15',
      time: '6:00 PM ET',
      attendees: 43, 
      totalParticipants: 45, 
      status: 'completed',
      meetingLink: 'https://zoom.us/j/123456789',
      notes: 'Interactive session on SOP structure and common mistakes.',
      resources: [
        { id: 'r3', name: 'SOP Samples.pdf', url: '#' }
      ]
    },
    { 
      id: '4', 
      title: 'CV and Resume Building', 
      date: '2024-02-15',
      time: '6:00 PM ET',
      attendees: 0, 
      totalParticipants: 45, 
      status: 'upcoming',
      meetingLink: 'https://zoom.us/j/123456789',
      resources: []
    },
    { 
      id: '5', 
      title: 'Interview Preparation', 
      date: '2024-02-22',
      time: '6:00 PM ET',
      attendees: 0, 
      totalParticipants: 45, 
      status: 'upcoming',
      resources: []
    }
  ];

  const announcements: Announcement[] = [
    {
      id: '1',
      title: 'Next Session: CV and Resume Building',
      content: 'Join us this Thursday for an interactive workshop on crafting effective CVs and resumes. Please bring your current CV for peer review.',
      author: 'Dr. Aisha Patel',
      date: '2024-02-10'
    },
    {
      id: '2',
      title: 'Resource Library Updated',
      content: 'New templates and sample documents have been added to the shared resources folder. Check them out!',
      author: 'Admin',
      date: '2024-02-05'
    },
    {
      id: '3',
      title: 'Attendance Reminder',
      content: 'Please remember to mark your attendance within 24 hours of each session. This helps us track participation and improve the program.',
      author: 'Admin',
      date: '2024-02-01'
    }
  ];

  const resources: Resource[] = [
    { id: '1', name: 'PhD Application Timeline.pdf', type: 'PDF', uploadedBy: 'Dr. Aisha Patel', date: '2024-01-08', url: '#' },
    { id: '2', name: 'SOP Templates.docx', type: 'DOCX', uploadedBy: 'Prof. Rajesh Kumar', date: '2024-01-15', url: '#' },
    { id: '3', name: 'Session 1 Recording', type: 'Video', uploadedBy: 'Admin', date: '2024-01-09', url: '#' },
    { id: '4', name: 'University Rankings 2024.xlsx', type: 'XLSX', uploadedBy: 'Admin', date: '2024-01-10', url: '#' },
    { id: '5', name: 'Session 2 Recording', type: 'Video', uploadedBy: 'Admin', date: '2024-01-12', url: '#' }
  ];

  const filteredParticipants = participants.filter(p =>
    p.name.toLowerCase().includes(searchParticipants.toLowerCase()) ||
    p.email.toLowerCase().includes(searchParticipants.toLowerCase())
  );

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Mentor': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Scholar': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Community Member': return 'bg-green-100 text-green-700 border-green-200';
      case 'Registered Student': return 'bg-indigo-100 text-indigo-700 border-indigo-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handlePostAnnouncement = () => {
    if (!announcementTitle.trim() || !announcementContent.trim()) return;
    showToastMessage('Announcement posted successfully');
    setShowAnnouncementModal(false);
    setAnnouncementTitle('');
    setAnnouncementContent('');
  };

  const handlePauseProgram = () => {
    if (!pauseReason.trim()) return;
    showToastMessage('Program paused successfully');
    setShowPauseModal(false);
    setPauseReason('');
  };

  const handleSessionClick = (session: Session) => {
    setSelectedSession(session);
    setSelectedSessionTab('overview');
    setShowSessionDrawer(true);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUploadResource = () => {
    if (!resourceTitle.trim()) return;
    showToastMessage(`Resource "${resourceTitle}" ${selectedFile ? `(${selectedFile.name})` : ''} uploaded successfully`);
    setShowUploadModal(false);
    setResourceTitle('');
    setSelectedFile(null);
  };

  const handleReplaceFacilitator = () => {
    if (!selectedCurrentFacilitator || !selectedNewFacilitator) return;
    showToastMessage('Facilitator replaced successfully');
    setShowReplaceFacilitatorModal(false);
    setSelectedCurrentFacilitator('');
    setSelectedNewFacilitator('');
    setFacilitatorSearch('');
  };

  // Mock available facilitators for replacement
  const availableFacilitators = [
    { id: '3', name: 'Dr. Priya Sharma', email: 'priya@example.com', expertise: ['Qualitative Research', 'Data Analysis'], currentLoad: 1, availability: 'Available' },
    { id: '4', name: 'Prof. Vikram Mehta', email: 'vikram@example.com', expertise: ['Quantitative Methods', 'Statistics'], currentLoad: 4, availability: 'Limited' },
    { id: '5', name: 'Dr. Anjali Gupta', email: 'anjali@example.com', expertise: ['SOP Writing', 'Applications'], currentLoad: 2, availability: 'Available' },
    { id: '6', name: 'Prof. Sunita Reddy', email: 'sunita@example.com', expertise: ['Research Methods', 'Writing'], currentLoad: 2, availability: 'Available' },
    { id: '7', name: 'Dr. Kavita Rao', email: 'kavita@example.com', expertise: ['Qualitative Research', 'Methods'], currentLoad: 1, availability: 'Available' }
  ];

  const filteredFacilitators = availableFacilitators.filter(f =>
    f.name.toLowerCase().includes(facilitatorSearch.toLowerCase()) ||
    f.email.toLowerCase().includes(facilitatorSearch.toLowerCase()) ||
    f.expertise.some(e => e.toLowerCase().includes(facilitatorSearch.toLowerCase()))
  );

  // Mock available participants (not yet in the program)
  const availableParticipants = [
    { id: '8', name: 'Sanjay Patel', email: 'sanjay@example.com', role: 'Scholar' as const },
    { id: '9', name: 'Deepa Sharma', email: 'deepa@example.com', role: 'Scholar' as const },
    { id: '10', name: 'Rahul Verma', email: 'rahul@example.com', role: 'Community Member' as const },
    { id: '11', name: 'Meera Iyer', email: 'meera@example.com', role: 'Registered Student' as const },
    { id: '12', name: 'Kiran Das', email: 'kiran@example.com', role: 'Scholar' as const },
    { id: '13', name: 'Pooja Nair', email: 'pooja@example.com', role: 'Community Member' as const },
    { id: '14', name: 'Arjun Menon', email: 'arjun@example.com', role: 'Scholar' as const },
    { id: '15', name: 'Divya Reddy', email: 'divya@example.com', role: 'Registered Student' as const }
  ];

  const filteredAvailableParticipants = availableParticipants.filter(p =>
    p.name.toLowerCase().includes(searchNewParticipants.toLowerCase()) ||
    p.email.toLowerCase().includes(searchNewParticipants.toLowerCase()) ||
    p.role.toLowerCase().includes(searchNewParticipants.toLowerCase())
  );

  const toggleParticipantSelection = (id: string) => {
    setSelectedNewParticipants(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleAddParticipants = () => {
    if (selectedNewParticipants.length === 0) return;
    showToastMessage(`${selectedNewParticipants.length} participant(s) added successfully`);
    setShowAddParticipantModal(false);
    setSelectedNewParticipants([]);
    setSearchNewParticipants('');
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/admin/group-mentoring')}
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Programs
          </button>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{groupData.name}</h1>
              <div className="flex items-center gap-3 mt-3">
                <span className="px-3 py-1 text-sm font-medium bg-purple-50 text-purple-700 rounded-lg border border-purple-200">
                  {groupData.type}
                </span>
                <span className="px-3 py-1 text-sm font-medium bg-green-100 text-green-700 rounded-lg border border-green-200">
                  {groupData.status}
                </span>
                <span className="px-3 py-1 text-sm font-medium bg-gray-50 text-gray-700 rounded-lg border border-gray-200">
                  {groupData.audience}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap justify-end">
              <button
                onClick={() => navigate(`/admin/group-mentoring/${id}/edit`)}
                className="inline-flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium"
              >
                <Edit className="w-4 h-4" />
                Edit Details
              </button>

              <button
                onClick={() => setShowAnnouncementModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg font-medium"
              >
                <Send className="w-4 h-4" />
                Post Announcement
              </button>

              <button
                onClick={() => setShowUploadModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-green-700 bg-green-50 hover:bg-green-100 rounded-lg font-medium"
              >
                <Upload className="w-4 h-4" />
                Add Resource
              </button>

              <button
                onClick={() => setShowReplaceFacilitatorModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg font-medium"
              >
                <RefreshCw className="w-4 h-4" />
                Replace Facilitator
              </button>

              <button
                onClick={() => setShowPauseModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-lg font-medium"
              >
                <PauseCircle className="w-4 h-4" />
                Pause Program
              </button>

              <button
                onClick={() => setShowEndModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-red-700 bg-red-50 hover:bg-red-100 rounded-lg font-medium"
              >
                <StopCircle className="w-4 h-4" />
                End Program
              </button>

              <button
                onClick={() => setShowArchiveModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg font-medium"
              >
                <Archive className="w-4 h-4" />
                Archive
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Program Overview */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Program Overview</h2>
              
              <p className="text-gray-700 mb-6">{groupData.description}</p>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Type</p>
                  <p className="text-sm font-semibold text-gray-900">{groupData.type}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Audience</p>
                  <p className="text-sm font-semibold text-gray-900">{groupData.audience}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Facilitators</p>
                  <div className="space-y-1">
                    {groupData.facilitators.map((facilitator) => (
                      <p key={facilitator.id} className="text-sm font-semibold text-gray-900">{facilitator.name}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Participants</p>
                  <p className="text-sm font-semibold text-gray-900">{participants.length}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Schedule</p>
                  <p className="text-sm font-semibold text-gray-900">{groupData.schedule}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Created Date</p>
                  <p className="text-sm font-semibold text-gray-900">{new Date(groupData.createdDate).toLocaleDateString()}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Avg Attendance</p>
                  <p className="text-sm font-semibold text-green-600">{groupData.avgAttendance}%</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Recording Policy</p>
                  <p className="text-sm font-semibold text-gray-900">{groupData.recordingPolicy}</p>
                </div>
              </div>
            </div>

            {/* Participants Table */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Participants ({participants.length})</h2>
                <button
                  onClick={() => setShowAddParticipantModal(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg"
                >
                  <UserPlus className="w-4 h-4" />
                  Add Participant
                </button>
              </div>

              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search participants..."
                    value={searchParticipants}
                    onChange={(e) => setSearchParticipants(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Name</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Role</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Joined</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Attendance</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredParticipants.map((participant) => (
                      <tr key={participant.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div>
                            <p className="text-sm font-semibold text-gray-900">{participant.name}</p>
                            <p className="text-xs text-gray-500">{participant.email}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 text-xs font-medium rounded border ${getRoleBadgeColor(participant.role)}`}>
                            {participant.role}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-sm text-gray-900">{new Date(participant.joinedDate).toLocaleDateString()}</p>
                        </td>
                        <td className="px-4 py-3">
                          <p className={`text-sm font-semibold ${
                            participant.attendanceRate >= 90 ? 'text-green-600' :
                            participant.attendanceRate >= 75 ? 'text-amber-600' : 'text-red-600'
                          }`}>
                            {participant.attendanceRate}%
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => navigate(`/admin/community-members/${participant.id}`)}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                              title="View profile"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => showToastMessage(`Message sent to ${participant.name}`)}
                              className="p-1.5 text-purple-600 hover:bg-purple-50 rounded transition-colors"
                              title="Send message"
                            >
                              <MessageSquare className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => { setSelectedParticipant(participant); setShowRemoveModal(true); }}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                              title="Remove participant"
                            >
                              <UserMinus className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sessions Timeline */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Sessions Timeline</h2>
              
              <div className="space-y-4">
                {sessions.map((session) => (
                  <div 
                    key={session.id} 
                    onClick={() => handleSessionClick(session)}
                    className={`border-l-4 pl-4 py-3 cursor-pointer hover:bg-gray-50 rounded-r-lg transition-colors ${
                      session.status === 'completed' ? 'border-green-500' : 
                      session.status === 'upcoming' ? 'border-blue-500' : 'border-gray-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-gray-900">{session.title}</p>
                          {session.status === 'upcoming' && !session.meetingLink && (
                            <AlertCircle className="w-4 h-4 text-amber-600" title="Missing meeting link" />
                          )}
                          {session.status === 'completed' && !session.recordingUrl && (
                            <AlertCircle className="w-4 h-4 text-red-600" title="Missing recording" />
                          )}
                        </div>
                        <p className="text-xs text-gray-500">{new Date(session.date).toLocaleDateString()} • {session.time}</p>
                      </div>
                      <div className="text-right">
                        {session.status === 'completed' ? (
                          <>
                            <p className="text-sm font-semibold text-gray-900">
                              {session.attendees}/{session.totalParticipants}
                            </p>
                            <p className="text-xs text-gray-500">attended</p>
                          </>
                        ) : session.status === 'upcoming' ? (
                          <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded">Upcoming</span>
                        ) : (
                          <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">Cancelled</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Announcements */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Announcements</h2>
              
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm font-semibold text-gray-900 mb-1">{announcement.title}</p>
                    <p className="text-xs text-gray-700 mb-2">{announcement.content}</p>
                    <p className="text-xs text-gray-500">{announcement.author} • {new Date(announcement.date).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shared Resources */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Shared Resources</h2>
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                >
                  <Upload className="w-4 h-4" />
                </button>
              </div>
              
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {resources.map((resource) => (
                  <div key={resource.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      {resource.type === 'Video' ? (
                        <Video className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      ) : (
                        <FileText className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900 truncate">{resource.name}</p>
                        <p className="text-xs text-gray-500 truncate">{resource.uploadedBy}</p>
                      </div>
                    </div>
                    <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded flex-shrink-0">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Session Detail Drawer */}
      {showSessionDrawer && selectedSession && (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-end" onClick={() => setShowSessionDrawer(false)}>
          <div className="bg-white w-full max-w-2xl h-full overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Session Details</h2>
                <button onClick={() => setShowSessionDrawer(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">{selectedSession.title}</h3>
              <p className="text-sm text-gray-600">{new Date(selectedSession.date).toLocaleDateString()} • {selectedSession.time}</p>

              {/* Tabs */}
              <div className="flex gap-1 mt-4 overflow-x-auto">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'attendance', label: 'Attendance' },
                  { id: 'notes', label: 'Notes' },
                  { id: 'recording', label: 'Recording' },
                  { id: 'resources', label: 'Resources' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedSessionTab(tab.id as SessionTab)}
                    className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                      selectedSessionTab === tab.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              {/* Overview Tab */}
              {selectedSessionTab === 'overview' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Status</p>
                      <span className={`inline-block px-3 py-1 text-sm font-medium rounded ${
                        selectedSession.status === 'completed' ? 'bg-green-100 text-green-700' :
                        selectedSession.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {selectedSession.status.charAt(0).toUpperCase() + selectedSession.status.slice(1)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Attendance</p>
                      <p className="text-lg font-bold text-gray-900">
                        {selectedSession.status === 'completed' 
                          ? `${selectedSession.attendees}/${selectedSession.totalParticipants}` 
                          : `Expected: ${selectedSession.totalParticipants}`}
                      </p>
                    </div>
                  </div>

                  {selectedSession.meetingLink && (
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Meeting Link</p>
                      <a 
                        href={selectedSession.meetingLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
                      >
                        <LinkIcon className="w-4 h-4" />
                        {selectedSession.meetingLink}
                      </a>
                    </div>
                  )}

                  {selectedSession.notes && (
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Session Notes</p>
                      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <p className="text-sm text-gray-700">{selectedSession.notes}</p>
                      </div>
                    </div>
                  )}

                  {selectedSession.status === 'upcoming' && !selectedSession.meetingLink && (
                    <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-amber-900">Action Required</p>
                        <p className="text-sm text-amber-800">Please add a meeting link for this upcoming session.</p>
                      </div>
                    </div>
                  )}

                  {selectedSession.status === 'completed' && !selectedSession.recordingUrl && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-red-900">Recording Missing</p>
                        <p className="text-sm text-red-800">Please upload the session recording.</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Attendance Tab */}
              {selectedSessionTab === 'attendance' && (
                <div>
                  {selectedSession.status === 'completed' ? (
                    <div>
                      <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                        <p className="text-sm font-semibold text-blue-900 mb-1">Attendance Rate</p>
                        <p className="text-3xl font-bold text-blue-600">
                          {Math.round((selectedSession.attendees / selectedSession.totalParticipants) * 100)}%
                        </p>
                        <p className="text-sm text-blue-700 mt-1">
                          {selectedSession.attendees} of {selectedSession.totalParticipants} participants attended
                        </p>
                      </div>
                      <p className="text-sm text-gray-600">Detailed attendance list would appear here.</p>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">Attendance data will be available after the session.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Notes Tab */}
              {selectedSessionTab === 'notes' && (
                <div>
                  {selectedSession.notes ? (
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-700">{selectedSession.notes}</p>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No notes available for this session.</p>
                      <button className="mt-4 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg">
                        Add Notes
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Recording Tab */}
              {selectedSessionTab === 'recording' && (
                <div>
                  {selectedSession.recordingUrl ? (
                    <div>
                      <div className="mb-4 p-4 bg-green-50 rounded-lg border border-green-200">
                        <p className="text-sm font-semibold text-green-900 mb-2">Recording Available</p>
                        <a 
                          href={selectedSession.recordingUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                        >
                          <Video className="w-4 h-4" />
                          Watch on YouTube
                        </a>
                      </div>
                    </div>
                  ) : selectedSession.status === 'completed' ? (
                    <div className="text-center py-8">
                      <Video className="w-12 h-12 text-red-400 mx-auto mb-4" />
                      <p className="text-red-600 font-semibold mb-2">Recording Missing</p>
                      <p className="text-gray-600 mb-4">Please upload the recording for this session.</p>
                      <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg">
                        Upload Recording
                      </button>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">Recording will be available after the session.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Resources Tab */}
              {selectedSessionTab === 'resources' && (
                <div>
                  {selectedSession.resources && selectedSession.resources.length > 0 ? (
                    <div className="space-y-2">
                      {selectedSession.resources.map((resource) => (
                        <div key={resource.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                          <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-gray-400" />
                            <p className="text-sm font-medium text-gray-900">{resource.name}</p>
                          </div>
                          <button className="p-2 text-gray-600 hover:bg-gray-200 rounded">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No resources for this session yet.</p>
                      <button className="mt-4 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg">
                        Add Resource
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Participant Modal */}
      {showAddParticipantModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowAddParticipantModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Add Participants</h2>
              <button onClick={() => setShowAddParticipantModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-900">
                Select community members or registered students to add to this program. You can select multiple participants.
              </p>
            </div>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchNewParticipants}
                onChange={(e) => setSearchNewParticipants(e.target.value)}
                placeholder="Search by name, email, or role..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {selectedNewParticipants.length > 0 && (
              <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm font-semibold text-green-900">
                  {selectedNewParticipants.length} participant(s) selected
                </p>
              </div>
            )}

            {/* Participants List */}
            <div className="max-h-96 overflow-y-auto border border-gray-200 rounded-lg mb-6">
              {filteredAvailableParticipants.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <Users className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm">No participants found</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {filteredAvailableParticipants.map((participant) => (
                    <label
                      key={participant.id}
                      className={`flex items-center gap-4 p-4 cursor-pointer hover:bg-blue-50 transition-colors ${
                        selectedNewParticipants.includes(participant.id) ? 'bg-blue-100' : ''
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedNewParticipants.includes(participant.id)}
                        onChange={() => toggleParticipantSelection(participant.id)}
                        className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">{participant.name}</p>
                        <p className="text-xs text-gray-500">{participant.email}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded border ${getRoleBadgeColor(participant.role)}`}>
                        {participant.role}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAddParticipants}
                disabled={selectedNewParticipants.length === 0}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add {selectedNewParticipants.length > 0 ? `${selectedNewParticipants.length} ` : ''}Selected
              </button>
              <button
                onClick={() => {
                  setShowAddParticipantModal(false);
                  setSelectedNewParticipants([]);
                  setSearchNewParticipants('');
                }}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Remove Participant Modal */}
      {showRemoveModal && selectedParticipant && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowRemoveModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Remove Participant</h2>
              <button onClick={() => setShowRemoveModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-800">
                Are you sure you want to remove <strong>{selectedParticipant.name}</strong> from this program? They will no longer have access to sessions and resources.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => { showToastMessage('Participant removed successfully'); setShowRemoveModal(false); }}
                className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold"
              >
                Remove Participant
              </button>
              <button
                onClick={() => setShowRemoveModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Post Announcement Modal */}
      {showAnnouncementModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowAnnouncementModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Post Announcement</h2>
              <button onClick={() => setShowAnnouncementModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-900">
                This will notify all {participants.length} participants
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={announcementTitle}
                  onChange={(e) => setAnnouncementTitle(e.target.value)}
                  placeholder="Announcement title"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Content</label>
                <textarea
                  value={announcementContent}
                  onChange={(e) => setAnnouncementContent(e.target.value)}
                  rows={6}
                  placeholder="Type your announcement..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handlePostAnnouncement}
                disabled={!announcementTitle.trim() || !announcementContent.trim()}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold disabled:opacity-50"
              >
                Post Announcement
              </button>
              <button
                onClick={() => setShowAnnouncementModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Resource Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowUploadModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Upload Resource</h2>
              <button onClick={() => setShowUploadModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Resource Title</label>
                <input
                  type="text"
                  value={resourceTitle}
                  onChange={(e) => setResourceTitle(e.target.value)}
                  placeholder="Enter resource title..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Upload File</label>
                <label className="block border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                  <input
                    type="file"
                    onChange={handleFileSelect}
                    accept=".pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx,.mp4,.mov,.avi"
                    className="hidden"
                  />
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  {selectedFile ? (
                    <div className="text-sm font-semibold text-blue-700">
                      <p className="mb-1">✓ File Selected:</p>
                      <p>{selectedFile.name}</p>
                      <p className="text-xs text-gray-500 mt-1">({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)</p>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                      <p className="text-xs text-gray-500 mt-1">PDF, PPT, DOCX, Video up to 100MB</p>
                    </>
                  )}
                </label>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleUploadResource}
                disabled={!resourceTitle.trim()}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Upload
              </button>
              <button
                onClick={() => setShowUploadModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Replace Facilitator Modal */}
      {showReplaceFacilitatorModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowReplaceFacilitatorModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Replace Facilitator</h2>
              <button onClick={() => setShowReplaceFacilitatorModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4 p-4 bg-purple-50 rounded-lg border border-purple-200 flex items-start gap-3">
              <Info className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-purple-900 mb-1">How to Replace a Facilitator</p>
                <ol className="text-xs text-purple-800 space-y-1 list-decimal list-inside">
                  <li>Select the current facilitator you want to replace from the dropdown</li>
                  <li>Click on a new facilitator from the list below (use search to filter)</li>
                  <li>Click "Replace Facilitator" to confirm the change</li>
                </ol>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Current Facilitator</label>
                <select 
                  value={selectedCurrentFacilitator}
                  onChange={(e) => setSelectedCurrentFacilitator(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select current facilitator</option>
                  {groupData.facilitators.map((facilitator) => (
                    <option key={facilitator.id} value={facilitator.id}>{facilitator.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">New Facilitator</label>
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={facilitatorSearch}
                    onChange={(e) => setFacilitatorSearch(e.target.value)}
                    placeholder="Search by name, email, or expertise..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                {/* Facilitator List */}
                <div className="max-h-80 overflow-y-auto border border-gray-200 rounded-lg">
                  {filteredFacilitators.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">
                      <Users className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm">No facilitators found</p>
                    </div>
                  ) : (
                    filteredFacilitators.map((facilitator) => (
                      <label
                        key={facilitator.id}
                        className={`flex items-start gap-3 p-4 border-b border-gray-100 last:border-b-0 cursor-pointer hover:bg-purple-50 transition-colors ${
                          selectedNewFacilitator === facilitator.id ? 'bg-purple-100 border-l-4 border-l-purple-600' : ''
                        }`}
                      >
                        <input
                          type="radio"
                          name="newFacilitator"
                          value={facilitator.id}
                          checked={selectedNewFacilitator === facilitator.id}
                          onChange={() => setSelectedNewFacilitator(facilitator.id)}
                          className="mt-1 w-5 h-5 text-purple-600 border-gray-300 focus:ring-2 focus:ring-purple-500"
                        />
                        <div className="flex items-start justify-between flex-1">
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-900">{facilitator.name}</p>
                            <p className="text-xs text-gray-500">{facilitator.email}</p>
                            <div className="flex items-center gap-2 mt-2 flex-wrap">
                              {facilitator.expertise.map((exp, idx) => (
                                <span key={idx} className="px-2 py-0.5 text-xs bg-purple-50 text-purple-700 rounded border border-purple-200">
                                  {exp}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="text-right ml-4">
                            <span className={`inline-block px-2 py-1 text-xs font-medium rounded border ${
                              facilitator.availability === 'Available' ? 'bg-green-100 text-green-700 border-green-200' :
                              facilitator.availability === 'Limited' ? 'bg-amber-100 text-amber-700 border-amber-200' :
                              'bg-red-100 text-red-700 border-red-200'
                            }`}>
                              {facilitator.availability}
                            </span>
                            <p className="text-xs text-gray-500 mt-1">
                              Load: {facilitator.currentLoad} programs
                            </p>
                          </div>
                        </div>
                      </label>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleReplaceFacilitator}
                disabled={!selectedCurrentFacilitator || !selectedNewFacilitator}
                className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Replace Facilitator
              </button>
              <button
                onClick={() => setShowReplaceFacilitatorModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pause Program Modal */}
      {showPauseModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowPauseModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Pause Program</h2>
              <button onClick={() => setShowPauseModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">Provide a reason for pausing this program. Participants will be notified.</p>

            <textarea
              value={pauseReason}
              onChange={(e) => setPauseReason(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 resize-none mb-6"
              placeholder="Enter reason..."
            />

            <div className="flex gap-3">
              <button
                onClick={handlePauseProgram}
                disabled={!pauseReason.trim()}
                className="flex-1 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-semibold disabled:opacity-50"
              >
                Pause Program
              </button>
              <button
                onClick={() => setShowPauseModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* End Program Modal */}
      {showEndModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowEndModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">End Program</h2>
              <button onClick={() => setShowEndModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-800">
                <strong>Warning:</strong> This will permanently end this program. All future sessions will be cancelled and participants will be notified. This action cannot be undone.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => { showToastMessage('Program ended successfully'); setShowEndModal(false); }}
                className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold"
              >
                End Program
              </button>
              <button
                onClick={() => setShowEndModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Archive Program Modal */}
      {showArchiveModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowArchiveModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Archive Program</h2>
              <button onClick={() => setShowArchiveModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
              <p className="text-sm text-gray-700">
                Archiving this program will move it to the archive. It will no longer appear in the active programs list but can be restored later if needed.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => { showToastMessage('Program archived successfully'); setShowArchiveModal(false); }}
                className="flex-1 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-semibold"
              >
                Archive Program
              </button>
              <button
                onClick={() => setShowArchiveModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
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