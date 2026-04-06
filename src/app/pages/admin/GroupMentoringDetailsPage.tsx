import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Users, Calendar, FileText, MessageSquare, RefreshCw, 
  PauseCircle, Upload, Download, X, CheckCircle, AlertCircle
} from 'lucide-react';

interface SessionEvent {
  id: string;
  date: string;
  title: string;
  attendanceCount: number;
  totalParticipants: number;
  notes: string;
}

export default function GroupMentoringDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showReplaceMentorModal, setShowReplaceMentorModal] = useState(false);
  const [showPauseModal, setShowPauseModal] = useState(false);
  const [showEndModal, setShowEndModal] = useState(false);
  
  const [messageText, setMessageText] = useState('');
  const [pauseReason, setPauseReason] = useState('');
  const [adminNote, setAdminNote] = useState('');
  
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Mock data
  const groupData = {
    id: '1',
    name: 'PhD Application Bootcamp',
    academicStage: 'Masters',
    focusArea: 'Applications',
    status: 'active',
    mentors: ['Dr. Aisha Patel', 'Prof. Rajesh Kumar'],
    mentees: [
      { id: '1', name: 'Amit Singh', attendance: 95 },
      { id: '2', name: 'Neha Desai', attendance: 100 },
      { id: '3', name: 'Rohan Verma', attendance: 80 },
      { id: '4', name: 'Anjali Rao', attendance: 90 }
    ],
    nextSession: '1/25/2024',
    createdDate: '12/1/2023',
    totalSessions: 8,
    completedSessions: 5
  };

  const sessions: SessionEvent[] = [
    {
      id: '1',
      date: '1/20/2024',
      title: 'Research Statement Workshop',
      attendanceCount: 11,
      totalParticipants: 12,
      notes: 'Covered how to structure a compelling research statement. Great engagement from all participants.'
    },
    {
      id: '2',
      date: '1/13/2024',
      title: 'CV Review Session',
      attendanceCount: 12,
      totalParticipants: 12,
      notes: 'One-on-one CV feedback. All participants submitted their CVs in advance.'
    },
    {
      id: '3',
      date: '1/6/2024',
      title: 'University Selection Strategy',
      attendanceCount: 10,
      totalParticipants: 12,
      notes: 'Discussed how to shortlist universities based on research fit and funding opportunities.'
    }
  ];

  const resources = [
    { id: '1', name: 'PhD Application Timeline.pdf', uploadedBy: 'Dr. Aisha Patel', date: '12/5/2023' },
    { id: '2', name: 'Sample SOP Templates.docx', uploadedBy: 'Prof. Rajesh Kumar', date: '12/10/2023' },
    { id: '3', name: 'University Rankings 2024.xlsx', uploadedBy: 'Admin', date: '1/2/2024' }
  ];

  const adminNotes = [
    { id: '1', note: 'Group is progressing well. High engagement.', author: 'Admin', date: '1/15/2024' },
    { id: '2', note: 'Consider extending to 10 sessions based on feedback.', author: 'Admin', date: '1/10/2024' }
  ];

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    setShowToast(true);
    setToastMessage('Message sent to group members');
    setShowMessageModal(false);
    setMessageText('');
    setTimeout(() => setShowToast(false), 3000);
  };

  const handlePauseGroup = () => {
    if (!pauseReason.trim()) return;
    setShowToast(true);
    setToastMessage('Group paused successfully');
    setShowPauseModal(false);
    setPauseReason('');
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleAddNote = () => {
    if (!adminNote.trim()) return;
    setShowToast(true);
    setToastMessage('Admin note added');
    setAdminNote('');
    setTimeout(() => setShowToast(false), 3000);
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
            Back to Groups
          </button>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{groupData.name}</h1>
              <div className="flex items-center gap-3 mt-3">
                <span className="px-3 py-1 text-sm font-medium bg-purple-50 text-purple-700 rounded-lg border border-purple-200">
                  {groupData.academicStage}
                </span>
                <span className="px-3 py-1 text-sm font-medium bg-blue-50 text-blue-700 rounded-lg border border-blue-200">
                  {groupData.focusArea}
                </span>
                <span className="px-3 py-1 text-sm font-medium bg-green-100 text-green-700 rounded-lg border border-green-200">
                  Active
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowMessageModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg font-medium"
              >
                <MessageSquare className="w-4 h-4" />
                Message Group
              </button>

              <button
                onClick={() => setShowReplaceMentorModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg font-medium"
              >
                <RefreshCw className="w-4 h-4" />
                Replace Mentor
              </button>

              <button
                onClick={() => setShowPauseModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-lg font-medium"
              >
                <PauseCircle className="w-4 h-4" />
                Pause
              </button>

              <button
                onClick={() => setShowEndModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-red-700 bg-red-50 hover:bg-red-100 rounded-lg font-medium"
              >
                End Group
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Group Overview */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Group Overview</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Mentors</p>
                  <div className="space-y-1">
                    {groupData.mentors.map((mentor, idx) => (
                      <p key={idx} className="text-sm font-semibold text-gray-900">{mentor}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Participants</p>
                  <p className="text-sm font-semibold text-gray-900">{groupData.mentees.length} mentees</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Sessions</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {groupData.completedSessions} / {groupData.totalSessions} completed
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Next Session</p>
                  <p className="text-sm font-semibold text-gray-900">{groupData.nextSession}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Created Date</p>
                  <p className="text-sm font-semibold text-gray-900">{groupData.createdDate}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Overall Attendance</p>
                  <p className="text-sm font-semibold text-green-600">92%</p>
                </div>
              </div>
            </div>

            {/* Session Timeline */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Session Timeline</h2>
                <Calendar className="w-5 h-5 text-gray-400" />
              </div>

              <div className="space-y-4">
                {sessions.map((session) => (
                  <div key={session.id} className="border-l-4 border-blue-500 pl-4 py-2">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">{session.title}</p>
                        <p className="text-xs text-gray-500">{session.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900">
                          {session.attendanceCount}/{session.totalParticipants}
                        </p>
                        <p className="text-xs text-gray-500">attended</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{session.notes}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shared Resources */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Shared Resources</h2>
                <button className="inline-flex items-center gap-2 px-3 py-2 text-sm text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg font-medium">
                  <Upload className="w-4 h-4" />
                  Upload
                </button>
              </div>

              <div className="space-y-3">
                {resources.map((resource) => (
                  <div key={resource.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{resource.name}</p>
                        <p className="text-xs text-gray-500">
                          Uploaded by {resource.uploadedBy} • {resource.date}
                        </p>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-gray-200 rounded">
                      <Download className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Attendance Summary */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Attendance Summary</h2>
              
              <div className="space-y-3">
                {groupData.mentees.map((mentee) => (
                  <div key={mentee.id} className="flex items-center justify-between">
                    <span className="text-sm text-gray-900">{mentee.name}</span>
                    <span className={`text-sm font-semibold ${
                      mentee.attendance >= 90 ? 'text-green-600' :
                      mentee.attendance >= 75 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {mentee.attendance}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Admin Notes */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Admin Notes</h2>
              
              <div className="space-y-3 mb-4">
                {adminNotes.map((note) => (
                  <div key={note.id} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-gray-900 mb-1">{note.note}</p>
                    <p className="text-xs text-gray-500">{note.author} • {note.date}</p>
                  </div>
                ))}
              </div>

              <textarea
                value={adminNote}
                onChange={(e) => setAdminNote(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none mb-2"
                placeholder="Add a new admin note..."
              />
              
              <button
                onClick={handleAddNote}
                disabled={!adminNote.trim()}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm disabled:opacity-50"
              >
                Add Note
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Message Modal */}
      {showMessageModal && (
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
                To: {groupData.name} (All members)
              </p>
            </div>

            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              rows={8}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none mb-6"
              placeholder="Type your message..."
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

      {/* Replace Mentor Modal */}
      {showReplaceMentorModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Replace Mentor</h2>
              <button onClick={() => setShowReplaceMentorModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center py-8">
              <RefreshCw className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Replace mentor functionality would be implemented here</p>
            </div>

            <button onClick={() => setShowReplaceMentorModal(false)} className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold">
              Close
            </button>
          </div>
        </div>
      )}

      {/* Pause Modal */}
      {showPauseModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Pause Group</h2>
              <button onClick={() => setShowPauseModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">Provide a reason for pausing this group</p>

            <textarea
              value={pauseReason}
              onChange={(e) => setPauseReason(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 resize-none mb-6"
              placeholder="Enter reason..."
            />

            <div className="flex gap-3">
              <button onClick={handlePauseGroup} disabled={!pauseReason.trim()} className="flex-1 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-semibold disabled:opacity-50">
                Pause Group
              </button>
              <button onClick={() => setShowPauseModal(false)} className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* End Group Modal */}
      {showEndModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">End Group</h2>
              <button onClick={() => setShowEndModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-800">
                <strong>Warning:</strong> This will permanently end this group mentoring cohort. This action cannot be undone.
              </p>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold">
                End Group
              </button>
              <button onClick={() => setShowEndModal(false)} className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold">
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
