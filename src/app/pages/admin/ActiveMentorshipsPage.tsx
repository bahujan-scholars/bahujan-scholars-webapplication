import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import { 
  CheckCircle, AlertCircle, AlertTriangle, Clock, FileText, MessageSquare, 
  Bell, Eye, RefreshCw, PauseCircle, X, ChevronRight, Send
} from 'lucide-react';

interface Mentorship {
  id: string;
  mentor: string;
  mentee: string;
  discipline: string;
  status: 'on-track' | 'needs-attention' | 'at-risk';
  lastSession: string;
  nextMilestone: string;
  reasonForAttention?: string;
  daysSinceLastSession: number;
}

export default function ActiveMentorshipsPage() {
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [showTimelineDrawer, setShowTimelineDrawer] = useState(false);
  const [showSessionNotesModal, setShowSessionNotesModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [showReassignModal, setShowReassignModal] = useState(false);
  const [showPauseModal, setShowPauseModal] = useState(false);
  
  const [selectedMentorship, setSelectedMentorship] = useState<Mentorship | null>(null);
  const [messageRecipient, setMessageRecipient] = useState<{ name: string; role: 'mentor' | 'mentee' } | null>(null);
  const [messageText, setMessageText] = useState('');
  const [reminderText, setReminderText] = useState('');
  const [pauseReason, setPauseReason] = useState('');
  
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [mentorships] = useState<Mentorship[]>([
    {
      id: '1',
      mentor: 'Dr. Aisha Patel',
      mentee: 'Amit Singh',
      discipline: 'Computer Science',
      status: 'on-track',
      lastSession: '1/20/2024',
      nextMilestone: 'Research Proposal Submission',
      daysSinceLastSession: 3
    },
    {
      id: '2',
      mentor: 'Prof. Rajesh Kumar',
      mentee: 'Neha Desai',
      discipline: 'Physics',
      status: 'on-track',
      lastSession: '1/18/2024',
      nextMilestone: 'PhD Application Review',
      daysSinceLastSession: 5
    },
    {
      id: '3',
      mentor: 'Dr. Priya Sharma',
      mentee: 'Rohan Verma',
      discipline: 'Biology',
      status: 'needs-attention',
      lastSession: '1/8/2024',
      nextMilestone: 'Statement of Purpose Draft',
      reasonForAttention: 'No session in 15 days',
      daysSinceLastSession: 15
    },
    {
      id: '4',
      mentor: 'Dr. Vikram Mehta',
      mentee: 'Anjali Rao',
      discipline: 'Mathematics',
      status: 'at-risk',
      lastSession: '12/10/2023',
      nextMilestone: 'University Selection',
      reasonForAttention: 'No contact for 44 days',
      daysSinceLastSession: 44
    }
  ]);

  const stats = {
    total: mentorships.length,
    onTrack: mentorships.filter(m => m.status === 'on-track').length,
    needsAttention: mentorships.filter(m => m.status === 'needs-attention').length,
    atRisk: mentorships.filter(m => m.status === 'at-risk').length
  };

  const filteredMentorships = mentorships.filter(m => {
    if (filterStatus !== 'all' && m.status !== filterStatus) return false;
    if (searchQuery && 
        !m.mentor.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !m.mentee.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Sort: At Risk first, then Needs Attention, then On Track
  const sortedMentorships = [...filteredMentorships].sort((a, b) => {
    const statusOrder = { 'at-risk': 0, 'needs-attention': 1, 'on-track': 2 };
    return statusOrder[a.status] - statusOrder[b.status];
  });

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'on-track':
        return { 
          color: 'bg-green-100 text-green-700 border-green-200', 
          icon: CheckCircle, 
          label: 'On Track',
          rowClass: 'bg-white hover:bg-gray-50'
        };
      case 'needs-attention':
        return { 
          color: 'bg-amber-100 text-amber-700 border-amber-200', 
          icon: AlertCircle, 
          label: 'Needs Attention',
          rowClass: 'bg-amber-50 hover:bg-amber-100 border-l-4 border-l-amber-500'
        };
      case 'at-risk':
        return { 
          color: 'bg-red-100 text-red-700 border-red-200', 
          icon: AlertTriangle, 
          label: 'At Risk',
          rowClass: 'bg-red-50 hover:bg-red-100 border-l-4 border-l-red-500'
        };
      default:
        return { 
          color: 'bg-gray-100 text-gray-700 border-gray-200', 
          icon: Clock, 
          label: 'Unknown',
          rowClass: 'bg-white hover:bg-gray-50'
        };
    }
  };

  const handleViewTimeline = (mentorship: Mentorship) => {
    setSelectedMentorship(mentorship);
    setShowTimelineDrawer(true);
  };

  const handleViewNotes = (mentorship: Mentorship) => {
    setSelectedMentorship(mentorship);
    setShowSessionNotesModal(true);
  };

  const handleMessage = (mentorship: Mentorship, role: 'mentor' | 'mentee') => {
    setSelectedMentorship(mentorship);
    setMessageRecipient({ 
      name: role === 'mentor' ? mentorship.mentor : mentorship.mentee, 
      role 
    });
    setShowMessageModal(true);
  };

  const handleSendReminder = (mentorship: Mentorship) => {
    setSelectedMentorship(mentorship);
    setReminderText(`This is a friendly reminder to schedule your next session with ${mentorship.mentee}. The upcoming milestone is: ${mentorship.nextMilestone}`);
    setShowReminderModal(true);
  };

  const handleRequestUpdate = (mentorship: Mentorship) => {
    setSelectedMentorship(mentorship);
    setMessageRecipient({ name: mentorship.mentor, role: 'mentor' });
    setMessageText(`Hi ${mentorship.mentor},\n\nCould you please provide a brief update on your mentorship with ${mentorship.mentee}? We noticed it's been ${mentorship.daysSinceLastSession} days since the last session.\n\nThank you!`);
    setShowMessageModal(true);
  };

  const handleReassign = (mentorship: Mentorship) => {
    setSelectedMentorship(mentorship);
    setShowReassignModal(true);
  };

  const handlePause = (mentorship: Mentorship) => {
    setSelectedMentorship(mentorship);
    setShowPauseModal(true);
  };

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    setShowToast(true);
    setToastMessage(`Message sent to ${messageRecipient?.name}`);
    setShowMessageModal(false);
    setMessageText('');
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleSendReminderConfirm = () => {
    setShowToast(true);
    setToastMessage(`Reminder sent to ${selectedMentorship?.mentor}`);
    setShowReminderModal(false);
    setReminderText('');
    setTimeout(() => setShowToast(false), 3000);
  };

  const closeDrawer = () => {
    setShowTimelineDrawer(false);
    setSelectedMentorship(null);
  };

  const mockTimelineEvents = [
    { date: '1/20/2024', type: 'session', title: 'Bi-weekly Check-in', notes: 'Discussed research methodology' },
    { date: '1/10/2024', type: 'milestone', title: 'Literature Review Completed' },
    { date: '1/6/2024', type: 'session', title: 'Planning Session', notes: 'Set goals for January' },
    { date: '12/15/2023', type: 'milestone', title: 'Initial Meeting' }
  ];

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Active Mentorships</h1>
          <p className="text-gray-600 mt-2">Intervention dashboard - Monitor and act on mentorships that need attention</p>
        </div>

        {/* Status Cards - Clickable Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <button
            onClick={() => setFilterStatus('all')}
            className={`text-left p-5 rounded-xl border-2 transition-all ${
              filterStatus === 'all' 
                ? 'bg-blue-50 border-blue-500' 
                : 'bg-white border-gray-200 hover:border-blue-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Total Active</h3>
              <CheckCircle className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
            <p className="text-xs text-gray-500 mt-1">All mentorships</p>
          </button>

          <button
            onClick={() => setFilterStatus('on-track')}
            className={`text-left p-5 rounded-xl border-2 transition-all ${
              filterStatus === 'on-track' 
                ? 'bg-green-50 border-green-500' 
                : 'bg-white border-gray-200 hover:border-green-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">On Track</h3>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-600">{stats.onTrack}</p>
            <p className="text-xs text-gray-500 mt-1">{Math.round((stats.onTrack / stats.total) * 100)}% of active</p>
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
            <p className="text-xs text-gray-500 mt-1">{Math.round((stats.needsAttention / stats.total) * 100)}% of active</p>
          </button>

          <button
            onClick={() => setFilterStatus('at-risk')}
            className={`text-left p-5 rounded-xl border-2 transition-all ${
              filterStatus === 'at-risk' 
                ? 'bg-red-50 border-red-500' 
                : 'bg-white border-gray-200 hover:border-red-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">At Risk</h3>
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-red-600">{stats.atRisk}</p>
            <p className="text-xs text-gray-500 mt-1">{Math.round((stats.atRisk / stats.total) * 100)}% of active</p>
          </button>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <input
            type="text"
            placeholder="Search mentor or mentee..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Mentorships List - Compact Rows */}
        <div className="space-y-2">
          {sortedMentorships.map((mentorship) => {
            const statusConfig = getStatusConfig(mentorship.status);
            const StatusIcon = statusConfig.icon;
            
            return (
              <div 
                key={mentorship.id} 
                className={`rounded-lg border border-gray-200 p-4 transition-all ${statusConfig.rowClass}`}
              >
                {/* Main Row */}
                <div className="flex items-center gap-4">
                  {/* Mentor → Mentee */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900 truncate">{mentorship.mentor}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <span className="font-semibold text-gray-900 truncate">{mentorship.mentee}</span>
                    </div>
                    <div className="text-xs text-gray-500">{mentorship.discipline}</div>
                  </div>

                  {/* Status Badge */}
                  <div className="flex-shrink-0">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full border ${statusConfig.color}`}>
                      <StatusIcon className="w-3.5 h-3.5" />
                      {statusConfig.label}
                    </span>
                  </div>

                  {/* Last Session */}
                  <div className="flex-shrink-0 w-24 text-right">
                    <div className="text-xs font-medium text-gray-900">{mentorship.lastSession}</div>
                    <div className="text-xs text-gray-500">{mentorship.daysSinceLastSession}d ago</div>
                  </div>

                  {/* Next Milestone */}
                  <div className="flex-shrink-0 w-48">
                    <div className="text-xs font-medium text-gray-700">{mentorship.nextMilestone}</div>
                  </div>
                </div>

                {/* Reason for Attention (if applicable) */}
                {mentorship.reasonForAttention && (
                  <div className={`mt-3 pt-3 border-t ${
                    mentorship.status === 'at-risk' ? 'border-red-200' : 'border-amber-200'
                  }`}>
                    <div className="flex items-start gap-2">
                      <AlertCircle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        mentorship.status === 'at-risk' ? 'text-red-600' : 'text-amber-600'
                      }`} />
                      <span className={`text-sm font-medium ${
                        mentorship.status === 'at-risk' ? 'text-red-700' : 'text-amber-700'
                      }`}>
                        {mentorship.reasonForAttention}
                      </span>
                    </div>
                  </div>
                )}

                {/* Actions Row */}
                <div className="mt-3 pt-3 border-t border-gray-200 flex items-center gap-2 flex-wrap">
                  {/* Common Actions */}
                  <button
                    onClick={() => handleViewTimeline(mentorship)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Timeline
                  </button>

                  <button
                    onClick={() => handleViewNotes(mentorship)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Session Notes
                  </button>

                  <button
                    onClick={() => handleMessage(mentorship, 'mentor')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Message Mentor
                  </button>

                  <button
                    onClick={() => handleMessage(mentorship, 'mentee')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Message Mentee
                  </button>

                  {/* Status-specific Actions */}
                  {mentorship.status === 'needs-attention' && (
                    <>
                      <button
                        onClick={() => handleSendReminder(mentorship)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors"
                      >
                        <Bell className="w-3.5 h-3.5" />
                        Send Reminder
                      </button>

                      <button
                        onClick={() => handleRequestUpdate(mentorship)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Request Update
                      </button>
                    </>
                  )}

                  {mentorship.status === 'at-risk' && (
                    <>
                      <button
                        onClick={() => handleReassign(mentorship)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 bg-red-100 hover:bg-red-200 rounded-lg transition-colors"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Reassign Mentor
                      </button>

                      <button
                        onClick={() => handlePause(mentorship)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 bg-red-100 hover:bg-red-200 rounded-lg transition-colors"
                      >
                        <PauseCircle className="w-3.5 h-3.5" />
                        Pause Mentorship
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {sortedMentorships.length === 0 && (
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
            <CheckCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No mentorships found</h3>
            <p className="text-gray-600">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>

      {/* Timeline Drawer */}
      {showTimelineDrawer && selectedMentorship && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={closeDrawer} />
          <div className="fixed inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl z-50 animate-slide-left overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Mentorship Timeline</h2>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedMentorship.mentor} → {selectedMentorship.mentee}
                  </p>
                </div>
                <button onClick={closeDrawer} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {mockTimelineEvents.map((event, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-3 h-3 rounded-full ${
                        event.type === 'session' ? 'bg-blue-500' : 'bg-green-500'
                      }`} />
                      {idx < mockTimelineEvents.length - 1 && (
                        <div className="w-0.5 h-full bg-gray-200 mt-1" />
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <div className="text-xs text-gray-500 mb-1">{event.date}</div>
                      <div className="font-semibold text-gray-900">{event.title}</div>
                      {event.notes && <div className="text-sm text-gray-600 mt-1">{event.notes}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Session Notes Modal */}
      {showSessionNotesModal && selectedMentorship && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Session Notes</h2>
              <button onClick={() => setShowSessionNotesModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">Session - Jan 20, 2024</h3>
                  <span className="text-xs text-gray-500">Dr. Aisha Patel</span>
                </div>
                <p className="text-sm text-gray-700">
                  Discussed research methodology and literature review progress. Amit is on track with his proposal timeline.
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">Session - Jan 6, 2024</h3>
                  <span className="text-xs text-gray-500">Dr. Aisha Patel</span>
                </div>
                <p className="text-sm text-gray-700">
                  Set goals for January. Reviewed application timeline and identified key milestones.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Message Modal */}
      {showMessageModal && messageRecipient && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Message {messageRecipient.role === 'mentor' ? 'Mentor' : 'Mentee'}
              </h2>
              <button onClick={() => setShowMessageModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600">To: {messageRecipient.name}</p>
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

      {/* Send Reminder Modal */}
      {showReminderModal && selectedMentorship && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Send Reminder</h2>
              <button onClick={() => setShowReminderModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600">To: {selectedMentorship.mentor}</p>
            </div>

            <textarea
              value={reminderText}
              onChange={(e) => setReminderText(e.target.value)}
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 resize-none mb-6"
              placeholder="Reminder message..."
            />

            <div className="flex gap-3">
              <button onClick={handleSendReminderConfirm} className="flex-1 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-semibold">
                Send Reminder
              </button>
              <button onClick={() => setShowReminderModal(false)} className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reassign Modal */}
      {showReassignModal && selectedMentorship && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Reassign Mentor</h2>
              <button onClick={() => setShowReassignModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-800">
                This will end the current mentorship with <strong>{selectedMentorship.mentor}</strong> and assign a new mentor to <strong>{selectedMentorship.mentee}</strong>.
              </p>
            </div>

            <div className="text-center py-8">
              <p className="text-gray-600">This action would navigate to the Mentees Management page for reassignment.</p>
              <button 
                onClick={() => window.location.href = '/admin/mentees-management'}
                className="mt-4 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold"
              >
                Go to Reassignment Flow
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pause Modal */}
      {showPauseModal && selectedMentorship && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Pause Mentorship</h2>
              <button onClick={() => setShowPauseModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">
              Provide a reason for pausing this mentorship
            </p>

            <textarea
              value={pauseReason}
              onChange={(e) => setPauseReason(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 resize-none mb-6"
              placeholder="Enter reason..."
            />

            <div className="flex gap-3">
              <button 
                disabled={!pauseReason.trim()}
                className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold disabled:opacity-50"
              >
                Pause Mentorship
              </button>
              <button onClick={() => setShowPauseModal(false)} className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold">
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
        @keyframes slide-left {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-left { animation: slide-left 0.3s ease-out; }
      `}</style>
    </AdminLayout>
  );
}
