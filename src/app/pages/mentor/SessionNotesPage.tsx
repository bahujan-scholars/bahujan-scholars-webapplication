import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import { 
  FileText,
  Search,
  Filter,
  Plus,
  Edit3,
  Eye,
  Clock,
  User,
  Calendar,
  CheckCircle,
  AlertCircle,
  Clock3,
  X,
  Save,
  Send,
  Tag,
  Users,
  Video
} from 'lucide-react';

type NotesStatus = 'pending' | 'draft' | 'submitted' | 'follow-up';
type SessionType = '1:1' | 'group';

interface SessionNote {
  id: string;
  scholarName: string;
  scholarId: string;
  sessionDate: string;
  sessionTopic: string;
  sessionType: SessionType;
  programName: string;
  notesStatus: NotesStatus;
  lastUpdated: string | null;
  hasDraft: boolean;
  followUpRequired: boolean;
}

interface NotesFormData {
  summary: string;
  discussionPoints: string;
  actionItems: string;
  feedbackTags: string[];
  followUpRequired: boolean;
}

const availableTags = [
  'Academic Progress',
  'Career Goals',
  'Application Strategy',
  'Research Discussion',
  'Writing Support',
  'Mental Health',
  'Networking',
  'Time Management',
  'Funding Search',
  'Faculty Outreach',
  'Interview Prep',
  'Publication Planning'
];

export default function SessionNotesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSessionType, setSelectedSessionType] = useState<'all' | SessionType>('all');
  const [selectedStatus, setSelectedStatus] = useState<'all' | NotesStatus>('all');
  const [notesModalOpen, setNotesModalOpen] = useState(false);
  const [viewNotesModalOpen, setViewNotesModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState<SessionNote | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  
  const [formData, setFormData] = useState<NotesFormData>({
    summary: '',
    discussionPoints: '',
    actionItems: '',
    feedbackTags: [],
    followUpRequired: false
  });

  // Mock session notes data
  const sessions: SessionNote[] = [
    {
      id: '1',
      scholarName: 'Priya Sharma',
      scholarId: 'sch001',
      sessionDate: '2026-01-22',
      sessionTopic: 'PhD Application Strategy Review',
      sessionType: '1:1',
      programName: 'One-to-One Mentoring',
      notesStatus: 'pending',
      lastUpdated: null,
      hasDraft: false,
      followUpRequired: false
    },
    {
      id: '2',
      scholarName: 'Rahul Mehta',
      scholarId: 'sch002',
      sessionDate: '2026-01-20',
      sessionTopic: 'Research Methodology Discussion',
      sessionType: '1:1',
      programName: 'One-to-One Mentoring',
      notesStatus: 'submitted',
      lastUpdated: '2026-01-20T18:30:00',
      hasDraft: false,
      followUpRequired: true
    },
    {
      id: '3',
      scholarName: 'PhD Application Success Cohort',
      scholarId: 'group001',
      sessionDate: '2026-01-18',
      sessionTopic: 'Crafting Compelling Personal Statements',
      sessionType: 'group',
      programName: 'Group Mentoring',
      notesStatus: 'draft',
      lastUpdated: '2026-01-19T10:15:00',
      hasDraft: true,
      followUpRequired: false
    },
    {
      id: '4',
      scholarName: 'Anita Desai',
      scholarId: 'sch003',
      sessionDate: '2026-01-17',
      sessionTopic: 'Statement of Purpose Feedback',
      sessionType: '1:1',
      programName: 'One-to-One Mentoring',
      notesStatus: 'submitted',
      lastUpdated: '2026-01-17T16:45:00',
      hasDraft: false,
      followUpRequired: false
    },
    {
      id: '5',
      scholarName: 'Suresh Kumar',
      scholarId: 'sch004',
      sessionDate: '2026-01-15',
      sessionTopic: 'Funding Opportunities Discussion',
      sessionType: '1:1',
      programName: 'One-to-One Mentoring',
      notesStatus: 'follow-up',
      lastUpdated: '2026-01-15T14:20:00',
      hasDraft: false,
      followUpRequired: true
    },
    {
      id: '6',
      scholarName: 'Research Methods Workshop',
      scholarId: 'group002',
      sessionDate: '2026-01-12',
      sessionTopic: 'Introduction to Qualitative Research',
      sessionType: 'group',
      programName: 'Group Mentoring',
      notesStatus: 'submitted',
      lastUpdated: '2026-01-13T09:00:00',
      hasDraft: false,
      followUpRequired: false
    },
    {
      id: '7',
      scholarName: 'Meera Patel',
      scholarId: 'sch005',
      sessionDate: '2026-01-10',
      sessionTopic: 'Career Path Exploration',
      sessionType: '1:1',
      programName: 'One-to-One Mentoring',
      notesStatus: 'pending',
      lastUpdated: null,
      hasDraft: false,
      followUpRequired: false
    },
    {
      id: '8',
      scholarName: 'Academic Writing Circle',
      scholarId: 'group003',
      sessionDate: '2026-01-08',
      sessionTopic: 'Literature Review Strategies',
      sessionType: 'group',
      programName: 'Group Mentoring',
      notesStatus: 'submitted',
      lastUpdated: '2026-01-09T11:30:00',
      hasDraft: false,
      followUpRequired: false
    }
  ];

  const filteredSessions = sessions.filter(session => {
    const matchesSearch = 
      session.scholarName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.sessionTopic.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedSessionType === 'all' || session.sessionType === selectedSessionType;
    const matchesStatus = selectedStatus === 'all' || session.notesStatus === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusStyles = (status: NotesStatus) => {
    switch (status) {
      case 'pending':
        return { color: 'bg-yellow-100 text-yellow-800', icon: Clock, label: 'Pending' };
      case 'draft':
        return { color: 'bg-blue-100 text-blue-800', icon: Edit3, label: 'Draft Saved' };
      case 'submitted':
        return { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'Submitted' };
      case 'follow-up':
        return { color: 'bg-orange-100 text-orange-800', icon: AlertCircle, label: 'Follow-up Required' };
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  const handleAddNotes = (session: SessionNote) => {
    setSelectedSession(session);
    setIsEditMode(false);
    setFormData({
      summary: '',
      discussionPoints: '',
      actionItems: '',
      feedbackTags: [],
      followUpRequired: false
    });
    setNotesModalOpen(true);
  };

  const handleEditNotes = (session: SessionNote) => {
    setSelectedSession(session);
    setIsEditMode(true);
    // In real app, load existing notes data
    setFormData({
      summary: 'Previous session summary would be loaded here...',
      discussionPoints: 'Discussion points would be loaded...',
      actionItems: 'Action items would be loaded...',
      feedbackTags: ['Academic Progress', 'Career Goals'],
      followUpRequired: session.followUpRequired
    });
    setNotesModalOpen(true);
  };

  const handleViewNotes = (session: SessionNote) => {
    setSelectedSession(session);
    // In real app, load existing notes data
    setFormData({
      summary: 'We discussed the scholar\'s research interests and identified potential PhD programs that align with their goals. Reviewed their academic background and discussed how to highlight their unique perspective in applications.',
      discussionPoints: '• Research interests in social justice and education policy\n• Identified 5 target PhD programs\n• Discussed fellowship opportunities\n• Reviewed CV and research statement drafts',
      actionItems: '• Revise research statement to emphasize community impact\n• Reach out to 3 faculty members at target institutions\n• Complete NSF GRFP draft by next session\n• Schedule mock interview practice',
      feedbackTags: ['Academic Progress', 'Application Strategy', 'Research Discussion'],
      followUpRequired: session.followUpRequired
    });
    setViewNotesModalOpen(true);
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', formData);
    // In real app, save draft via API
    setNotesModalOpen(false);
    setSelectedSession(null);
  };

  const handleSubmit = () => {
    console.log('Submitting notes:', formData);
    // In real app, submit notes via API
    setNotesModalOpen(false);
    setSelectedSession(null);
  };

  const toggleTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      feedbackTags: prev.feedbackTags.includes(tag)
        ? prev.feedbackTags.filter(t => t !== tag)
        : [...prev.feedbackTags, tag]
    }));
  };

  const pendingCount = sessions.filter(s => s.notesStatus === 'pending').length;
  const draftCount = sessions.filter(s => s.notesStatus === 'draft').length;
  const followUpCount = sessions.filter(s => s.followUpRequired).length;

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Session Notes & Feedback</h1>
          <p className="text-gray-600">Document and track mentoring session notes for all your scholars</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-yellow-600" />
              <span className="text-sm font-medium text-gray-700">Pending Notes</span>
            </div>
            <div className="text-2xl font-bold text-yellow-600">{pendingCount}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Edit3 className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Draft Notes</span>
            </div>
            <div className="text-2xl font-bold text-blue-600">{draftCount}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="w-4 h-4 text-orange-600" />
              <span className="text-sm font-medium text-gray-700">Follow-ups Required</span>
            </div>
            <div className="text-2xl font-bold text-orange-600">{followUpCount}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by scholar or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Session Type Filter */}
            <div>
              <select
                value={selectedSessionType}
                onChange={(e) => setSelectedSessionType(e.target.value as 'all' | SessionType)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Session Types</option>
                <option value="1:1">One-to-One Sessions</option>
                <option value="group">Group Sessions</option>
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as 'all' | NotesStatus)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="draft">Draft Saved</option>
                <option value="submitted">Submitted</option>
                <option value="follow-up">Follow-up Required</option>
              </select>
            </div>
          </div>
        </div>

        {/* Sessions List */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {filteredSessions.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 font-medium mb-2">No sessions found</p>
              <p className="text-sm text-gray-500">Try adjusting your filters or search query</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredSessions.map((session) => {
                const statusStyles = getStatusStyles(session.notesStatus);
                const StatusIcon = statusStyles.icon;

                return (
                  <div key={session.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`p-1.5 rounded-lg ${session.sessionType === '1:1' ? 'bg-blue-50' : 'bg-purple-50'}`}>
                            {session.sessionType === '1:1' ? (
                              <User className="w-4 h-4 text-blue-600" />
                            ) : (
                              <Users className="w-4 h-4 text-purple-600" />
                            )}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{session.scholarName}</h3>
                            <p className="text-sm text-gray-500">{session.programName}</p>
                          </div>
                        </div>

                        <p className="text-sm font-medium text-gray-700 mb-3">{session.sessionTopic}</p>

                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDate(session.sessionDate)}
                          </div>
                          {session.lastUpdated && (
                            <div className="flex items-center gap-1">
                              <Clock3 className="w-4 h-4" />
                              Updated {formatDateTime(session.lastUpdated)}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles.color}`}>
                            <StatusIcon className="w-3 h-3" />
                            {statusStyles.label}
                          </span>
                          {session.followUpRequired && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                              <AlertCircle className="w-3 h-3" />
                              Follow-up Required
                            </span>
                          )}
                          {session.hasDraft && (
                            <span className="text-xs text-gray-500">(Draft saved)</span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 ml-4">
                        {session.notesStatus === 'pending' && (
                          <button
                            onClick={() => handleAddNotes(session)}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                          >
                            <Plus className="w-4 h-4" />
                            Add Notes
                          </button>
                        )}
                        {(session.notesStatus === 'draft' || session.notesStatus === 'submitted' || session.notesStatus === 'follow-up') && (
                          <>
                            <button
                              onClick={() => handleViewNotes(session)}
                              className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                            >
                              <Eye className="w-4 h-4" />
                              View
                            </button>
                            <button
                              onClick={() => handleEditNotes(session)}
                              className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                            >
                              <Edit3 className="w-4 h-4" />
                              Edit
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Notes Modal */}
      {notesModalOpen && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {isEditMode ? 'Edit Session Notes' : 'Add Session Notes'}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {selectedSession.scholarName} • {selectedSession.sessionTopic}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {formatDate(selectedSession.sessionDate)}
                </p>
              </div>
              <button
                onClick={() => setNotesModalOpen(false)}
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
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Provide a brief overview of the session's main focus and outcomes..."
                />
                <p className="text-xs text-gray-500 mt-1">Summarize the overall session in 2-3 sentences</p>
              </div>

              {/* Key Discussion Points */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Key Discussion Points <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={6}
                  value={formData.discussionPoints}
                  onChange={(e) => setFormData({ ...formData, discussionPoints: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="• First main discussion point&#10;• Second main discussion point&#10;• Third main discussion point"
                />
                <p className="text-xs text-gray-500 mt-1">List the main topics discussed during the session</p>
              </div>

              {/* Action Items */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Action Items & Next Steps
                </label>
                <textarea
                  rows={5}
                  value={formData.actionItems}
                  onChange={(e) => setFormData({ ...formData, actionItems: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="• Action item for scholar to complete&#10;• Follow-up task or deadline&#10;• Resources to review before next session"
                />
                <p className="text-xs text-gray-500 mt-1">Specific tasks for the scholar to complete before the next session</p>
              </div>

              {/* Feedback Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Feedback Tags
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        formData.feedbackTags.includes(tag)
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">Select tags to categorize this session</p>
              </div>

              {/* Follow-up Required */}
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.followUpRequired}
                    onChange={(e) => setFormData({ ...formData, followUpRequired: e.target.checked })}
                    className="mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-orange-600" />
                      <span className="text-sm font-medium text-gray-900">Follow-up Required</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      Mark this session for follow-up to track completion of action items or address ongoing concerns
                    </p>
                  </div>
                </label>
              </div>

              {/* Info Notice */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-900 mb-1">Notes Visibility</p>
                    <p className="text-xs text-blue-700">
                      Once submitted, these notes will be visible to the scholar and will be part of the permanent session record. You can save as draft to continue editing later.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-gray-200 bg-gray-50 flex items-center justify-between sticky bottom-0">
              <button
                onClick={() => setNotesModalOpen(false)}
                className="px-4 py-2 text-gray-700 text-sm font-medium hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleSaveDraft}
                  className="px-5 py-2 border border-gray-300 hover:bg-white text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Draft
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Submit to Scholar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Notes Modal */}
      {viewNotesModalOpen && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Session Notes</h2>
                <p className="text-sm text-gray-600 mt-1">
                  {selectedSession.scholarName} • {selectedSession.sessionTopic}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {formatDate(selectedSession.sessionDate)}
                </p>
              </div>
              <button
                onClick={() => setViewNotesModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Session Summary */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Session Summary</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-900">{formData.summary}</p>
                </div>
              </div>

              {/* Key Discussion Points */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Key Discussion Points</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-900 whitespace-pre-line">{formData.discussionPoints}</p>
                </div>
              </div>

              {/* Action Items */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Action Items & Next Steps</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-900 whitespace-pre-line">{formData.actionItems}</p>
                </div>
              </div>

              {/* Feedback Tags */}
              {formData.feedbackTags.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Topics Covered</h3>
                  <div className="flex flex-wrap gap-2">
                    {formData.feedbackTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"
                      >
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Follow-up Status */}
              {formData.followUpRequired && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-orange-600" />
                    <span className="text-sm font-medium text-orange-900">Follow-up Required</span>
                  </div>
                  <p className="text-xs text-orange-700 mt-2">
                    This session has been marked for follow-up to track action items
                  </p>
                </div>
              )}

              {/* Metadata */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 mb-1">Status</p>
                    <p className="font-medium text-gray-900 capitalize">{selectedSession.notesStatus}</p>
                  </div>
                  {selectedSession.lastUpdated && (
                    <div>
                      <p className="text-gray-600 mb-1">Last Updated</p>
                      <p className="font-medium text-gray-900">{formatDateTime(selectedSession.lastUpdated)}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3 sticky bottom-0">
              <button
                onClick={() => setViewNotesModalOpen(false)}
                className="px-4 py-2 border border-gray-300 hover:bg-white text-gray-700 text-sm font-medium rounded-lg transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setViewNotesModalOpen(false);
                  handleEditNotes(selectedSession);
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                <Edit3 className="w-4 h-4" />
                Edit Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </MentorLayout>
  );
}