import { MentorLayout } from '@/app/components/MentorLayout';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { 
  Users,
  Calendar,
  Video,
  MessageSquare,
  Upload,
  TrendingUp,
  Clock,
  ChevronRight,
  FileText,
  AlertCircle,
  CheckCircle,
  X,
  Send,
  File,
  Paperclip
} from 'lucide-react';

type MentorRole = 'lead' | 'co-mentor' | 'guest';

interface GroupSession {
  id: string;
  date: string;
  time: string;
  topic: string;
  attendance: number;
  totalScholars: number;
}

interface ActiveGroup {
  id: string;
  programName: string;
  description: string;
  mentorRole: MentorRole;
  totalScholars: number;
  activeScholars: number;
  nextSession: GroupSession | null;
  upcomingSessions: number;
  completedSessions: number;
  totalSessions: number;
  averageAttendance: number;
  hasAlert: boolean;
  alertMessage?: string;
}

export default function ActiveGroupsPage() {
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [notesModalOpen, setNotesModalOpen] = useState(false);
  const [resourceModalOpen, setResourceModalOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<ActiveGroup | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Mock groups data
  const groups: ActiveGroup[] = [
    {
      id: '1',
      programName: 'PhD Application Success Cohort - Fall 2027',
      description: 'Comprehensive support for scholars applying to PhD programs in Fall 2027. Covers application strategy, statement of purpose, faculty outreach, and interview preparation.',
      mentorRole: 'lead',
      totalScholars: 24,
      activeScholars: 22,
      nextSession: {
        id: 's1',
        date: '2026-01-28',
        time: '6:00 PM EST',
        topic: 'Crafting Compelling Personal Statements',
        attendance: 0,
        totalScholars: 24
      },
      upcomingSessions: 3,
      completedSessions: 5,
      totalSessions: 12,
      averageAttendance: 85,
      hasAlert: true,
      alertMessage: '2 scholars have not attended last 2 sessions'
    },
    {
      id: '2',
      programName: 'Research Methods & Statistics Workshop',
      description: 'Monthly workshops on quantitative and qualitative research methods for graduate students. Focus on practical application and common research challenges.',
      mentorRole: 'co-mentor',
      totalScholars: 18,
      activeScholars: 17,
      nextSession: {
        id: 's2',
        date: '2026-02-05',
        time: '5:00 PM EST',
        topic: 'Advanced Statistical Analysis in R',
        attendance: 0,
        totalScholars: 18
      },
      upcomingSessions: 2,
      completedSessions: 3,
      totalSessions: 8,
      averageAttendance: 92,
      hasAlert: false
    },
    {
      id: '3',
      programName: 'Academic Writing & Publishing Circle',
      description: 'Peer support group for scholars working on academic publications. Monthly sessions on writing strategies, peer review, and navigating the publication process.',
      mentorRole: 'lead',
      totalScholars: 12,
      activeScholars: 12,
      nextSession: {
        id: 's3',
        date: '2026-01-30',
        time: '7:00 PM EST',
        topic: 'Responding to Reviewer Comments',
        attendance: 0,
        totalScholars: 12
      },
      upcomingSessions: 4,
      completedSessions: 6,
      totalSessions: 10,
      averageAttendance: 95,
      hasAlert: false
    },
    {
      id: '4',
      programName: 'Funding & Fellowship Strategies',
      description: 'Specialized sessions on identifying and applying for graduate funding opportunities including NSF GRFP, Ford Foundation, and institutional fellowships.',
      mentorRole: 'guest',
      totalScholars: 30,
      activeScholars: 28,
      nextSession: {
        id: 's4',
        date: '2026-02-10',
        time: '4:00 PM EST',
        topic: 'NSF GRFP Application Workshop',
        attendance: 0,
        totalScholars: 30
      },
      upcomingSessions: 1,
      completedSessions: 2,
      totalSessions: 6,
      averageAttendance: 88,
      hasAlert: true,
      alertMessage: 'Next session is in 2 weeks - prepare materials'
    }
  ];

  const totalScholars = groups.reduce((sum, group) => sum + group.totalScholars, 0);
  const groupsWithAlerts = groups.filter(g => g.hasAlert).length;
  const upcomingSessionsTotal = groups.reduce((sum, group) => sum + group.upcomingSessions, 0);

  const getRoleStyles = (role: MentorRole) => {
    switch (role) {
      case 'lead':
        return { color: 'bg-blue-100 text-blue-800', label: 'Lead Mentor' };
      case 'co-mentor':
        return { color: 'bg-purple-100 text-purple-800', label: 'Co-Mentor' };
      case 'guest':
        return { color: 'bg-green-100 text-green-800', label: 'Guest Speaker' };
    }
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
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric'
      });
    }
  };

  const handleMessageGroup = (group: ActiveGroup) => {
    setSelectedGroup(group);
    setMessageModalOpen(true);
  };

  const handleAddNotes = (group: ActiveGroup) => {
    setSelectedGroup(group);
    setNotesModalOpen(true);
  };

  const handleUploadResource = (group: ActiveGroup) => {
    setSelectedGroup(group);
    setResourceModalOpen(true);
  };

  const handleSendMessage = () => {
    // In real app, send message via API
    setMessageModalOpen(false);
    setSelectedGroup(null);
  };

  const handleSaveNotes = () => {
    // In real app, save notes via API
    setNotesModalOpen(false);
    setSelectedGroup(null);
  };

  const handleUpload = () => {
    // In real app, upload file via API
    if (selectedFile) {
      console.log('Uploading file:', selectedFile.name);
      // Here you would upload the file to your backend/storage
    }
    setResourceModalOpen(false);
    setSelectedGroup(null);
    setSelectedFile(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Active Groups</h1>
              <p className="text-gray-600">Manage your group mentoring programs and webinars</p>
            </div>
            <Link
              to="/mentor/groups/calendar"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Session Calendar
            </Link>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Total Scholars</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{totalScholars}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Upcoming Sessions</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{upcomingSessionsTotal}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="w-4 h-4 text-yellow-600" />
              <span className="text-sm font-medium text-gray-700">Groups with Alerts</span>
            </div>
            <div className="text-2xl font-bold text-yellow-600">{groupsWithAlerts}</div>
          </div>
        </div>

        {/* Groups List */}
        <div className="space-y-6">
          {groups.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 font-medium mb-2">No active groups</p>
              <p className="text-sm text-gray-500 mb-4">You are not currently assigned to any group mentoring programs</p>
            </div>
          ) : (
            groups.map((group) => {
              const roleStyles = getRoleStyles(group.mentorRole);

              return (
                <div
                  key={group.id}
                  className={`bg-white rounded-xl border-2 transition-all hover:shadow-md ${
                    group.hasAlert ? 'border-yellow-300' : 'border-gray-200'
                  }`}
                >
                  {/* Alert Banner */}
                  {group.hasAlert && (
                    <div className="bg-yellow-50 border-b border-yellow-200 px-6 py-3 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                      <p className="text-sm font-medium text-yellow-900">{group.alertMessage}</p>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold text-gray-900">{group.programName}</h3>
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${roleStyles.color}`}>
                            {roleStyles.label}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{group.description}</p>
                      </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-4 gap-4 mb-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Scholars</p>
                        <p className="text-lg font-bold text-gray-900">{group.activeScholars}/{group.totalScholars}</p>
                        <p className="text-xs text-gray-500">Active</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Progress</p>
                        <p className="text-lg font-bold text-gray-900">{group.completedSessions}/{group.totalSessions}</p>
                        <p className="text-xs text-gray-500">Sessions</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Attendance</p>
                        <p className="text-lg font-bold text-gray-900">{group.averageAttendance}%</p>
                        <p className="text-xs text-gray-500">Average</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Upcoming</p>
                        <p className="text-lg font-bold text-gray-900">{group.upcomingSessions}</p>
                        <p className="text-xs text-gray-500">Sessions</p>
                      </div>
                    </div>

                    {/* Next Session */}
                    {group.nextSession && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="text-xs font-medium text-blue-900 mb-2">Next Session</p>
                            <h4 className="text-sm font-semibold text-gray-900 mb-2">{group.nextSession.topic}</h4>
                            <div className="flex items-center gap-4 text-xs text-gray-600">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {formatDate(group.nextSession.date)}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {group.nextSession.time}
                              </div>
                            </div>
                          </div>
                          <Link
                            to={`/meeting/join?session=${group.nextSession.id}`}
                            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors flex items-center gap-1"
                          >
                            <Video className="w-3 h-3" />
                            Join
                          </Link>
                        </div>
                      </div>
                    )}

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="text-gray-600">Program Progress</span>
                        <span className="font-medium text-gray-900">
                          {Math.round((group.completedSessions / group.totalSessions) * 100)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${(group.completedSessions / group.totalSessions) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                      <Link
                        to={`/mentor/groups/${group.id}`}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                      >
                        <Users className="w-4 h-4" />
                        View Group
                      </Link>
                      <button
                        onClick={() => handleMessageGroup(group)}
                        className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                      >
                        <MessageSquare className="w-4 h-4" />
                        Message Group
                      </button>
                      <button
                        onClick={() => handleAddNotes(group)}
                        className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                      >
                        <FileText className="w-4 h-4" />
                        Add Notes
                      </button>
                      <button
                        onClick={() => handleUploadResource(group)}
                        className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                      >
                        <Upload className="w-4 h-4" />
                        Upload Resource
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Message Group Modal */}
      {messageModalOpen && selectedGroup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Message Group</h2>
                <p className="text-sm text-gray-600 mt-1">{selectedGroup.programName}</p>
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
                  <input type="checkbox" className="rounded" />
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
                  onClick={handleSendMessage}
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
      {notesModalOpen && selectedGroup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Add Session Notes</h2>
                <p className="text-sm text-gray-600 mt-1">{selectedGroup.programName}</p>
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
                  Session Date
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Session Topic
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter session topic"
                />
              </div>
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
                  Attendance ({selectedGroup.activeScholars} scholars)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-700">Present</span>
                    <input
                      type="number"
                      className="w-20 px-3 py-1 border border-gray-300 rounded text-sm"
                      defaultValue={selectedGroup.activeScholars}
                      max={selectedGroup.activeScholars}
                      min={0}
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-700">Absent</span>
                    <input
                      type="number"
                      className="w-20 px-3 py-1 border border-gray-300 rounded text-sm"
                      defaultValue={0}
                      max={selectedGroup.activeScholars}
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
                  onClick={handleSaveNotes}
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
      {resourceModalOpen && selectedGroup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Upload Resource</h2>
                <p className="text-sm text-gray-600 mt-1">{selectedGroup.programName}</p>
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
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.zip"
                />
                <label
                  htmlFor="file-upload"
                  className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer block"
                >
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  {selectedFile ? (
                    <div>
                      <p className="text-sm text-gray-900 font-medium mb-1">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm text-gray-600 mb-1">
                        <span className="text-blue-600 font-medium">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">PDF, DOC, PPT, or ZIP (max. 25MB)</p>
                    </>
                  )}
                </label>
              </div>
              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setResourceModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpload}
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