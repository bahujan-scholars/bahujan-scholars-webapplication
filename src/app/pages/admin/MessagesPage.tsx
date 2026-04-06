import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import {
  MessageCircle, Search, Plus, Send, Paperclip, CheckCircle, Clock,
  User, AlertCircle, FileText, X, ChevronRight, Edit, Megaphone,
  UserCheck, Users as UsersIcon, GraduationCap, Filter
} from 'lucide-react';

type MessageStatus = 'Open' | 'Waiting on Admin' | 'Resolved';
type UserRole = 'Scholar' | 'Mentor' | 'Community';
type MessageType = 'Support' | 'Query' | 'Announcement';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  senderEmail: string;
  subject: string;
  preview: string;
  status: MessageStatus;
  type: MessageType;
  timestamp: string;
  unread: boolean;
  linkedContext?: {
    type: 'Program' | 'Mentorship' | 'Event';
    name: string;
  };
  thread: {
    id: string;
    senderId: string;
    senderName: string;
    senderRole: UserRole | 'Admin';
    message: string;
    timestamp: string;
  }[];
  internalNotes?: {
    id: string;
    author: string;
    note: string;
    timestamp: string;
  }[];
  assignedTo?: string;
}

// Mock Data
const MOCK_MESSAGES: Message[] = [
  {
    id: 'm1',
    senderId: 's1',
    senderName: 'Priya Sharma',
    senderRole: 'Scholar',
    senderEmail: 'priya.sharma@university.edu',
    subject: 'Issue with course enrollment',
    preview: 'I am unable to enroll in the Research Methods Course. The page shows an error...',
    status: 'Open',
    type: 'Support',
    timestamp: '2026-01-24T10:30:00',
    unread: true,
    linkedContext: {
      type: 'Program',
      name: 'Research Methods Course'
    },
    thread: [
      {
        id: 't1',
        senderId: 's1',
        senderName: 'Priya Sharma',
        senderRole: 'Scholar',
        message: 'I am unable to enroll in the Research Methods Course. The page shows an error message saying "Enrollment not available" even though the deadline hasn\'t passed. Could you please help me with this?',
        timestamp: '2026-01-24T10:30:00'
      }
    ],
    internalNotes: []
  },
  {
    id: 'm2',
    senderId: 'm1',
    senderName: 'Dr. Meena Patel',
    senderRole: 'Mentor',
    senderEmail: 'meena.patel@mentor.org',
    subject: 'Request for additional mentee capacity',
    preview: 'Hello, I would like to request increasing my mentee capacity from 5 to 7...',
    status: 'Waiting on Admin',
    type: 'Query',
    timestamp: '2026-01-23T14:20:00',
    unread: false,
    thread: [
      {
        id: 't2',
        senderId: 'm1',
        senderName: 'Dr. Meena Patel',
        senderRole: 'Mentor',
        message: 'Hello, I would like to request increasing my mentee capacity from 5 to 7. I have been mentoring for over a year now and feel I can take on more scholars effectively. Please let me know if this is possible.',
        timestamp: '2026-01-23T14:20:00'
      },
      {
        id: 't3',
        senderId: 'admin1',
        senderName: 'Admin',
        senderRole: 'Admin',
        message: 'Thank you for your request, Dr. Patel. We appreciate your commitment to our scholars. Let me review your current mentee engagement metrics and get back to you within 24 hours.',
        timestamp: '2026-01-23T15:45:00'
      }
    ],
    assignedTo: 'Admin',
    internalNotes: [
      {
        id: 'n1',
        author: 'Admin',
        note: 'Dr. Patel has excellent engagement scores. All current mentees are progressing well. Recommend approval.',
        timestamp: '2026-01-23T16:00:00'
      }
    ]
  },
  {
    id: 'm3',
    senderId: 's2',
    senderName: 'Rahul Kumar',
    senderRole: 'Scholar',
    senderEmail: 'rahul.kumar@college.edu',
    subject: 'Question about fellowship application support',
    preview: 'Can the platform provide guidance on Ford Foundation Fellowship applications?...',
    status: 'Resolved',
    type: 'Query',
    timestamp: '2026-01-22T09:15:00',
    unread: false,
    linkedContext: {
      type: 'Program',
      name: 'One-to-One Mentoring'
    },
    thread: [
      {
        id: 't4',
        senderId: 's2',
        senderName: 'Rahul Kumar',
        senderRole: 'Scholar',
        message: 'Can the platform provide guidance on Ford Foundation Fellowship applications? I saw this opportunity in the opportunities board and want to apply.',
        timestamp: '2026-01-22T09:15:00'
      },
      {
        id: 't5',
        senderId: 'admin1',
        senderName: 'Admin',
        senderRole: 'Admin',
        message: 'Absolutely! We have a comprehensive guide in our Resources section. I\'ve also notified your mentor, Dr. Anil Desai, who has experience with Ford Foundation applications. He will reach out to schedule a session with you.',
        timestamp: '2026-01-22T11:30:00'
      },
      {
        id: 't6',
        senderId: 's2',
        senderName: 'Rahul Kumar',
        senderRole: 'Scholar',
        message: 'Thank you so much! I found the guide and my mentor already scheduled a session. This is very helpful.',
        timestamp: '2026-01-22T13:00:00'
      }
    ]
  },
  {
    id: 'm4',
    senderId: 's3',
    senderName: 'Anjali Verma',
    senderRole: 'Scholar',
    senderEmail: 'anjali.verma@institute.edu',
    subject: 'Mentoring session cancellation',
    preview: 'My mentor cancelled our last two sessions. I am concerned about my progress...',
    status: 'Open',
    type: 'Support',
    timestamp: '2026-01-24T08:00:00',
    unread: true,
    linkedContext: {
      type: 'Mentorship',
      name: 'One-to-One with Dr. Sunita Rao'
    },
    thread: [
      {
        id: 't7',
        senderId: 's3',
        senderName: 'Anjali Verma',
        senderRole: 'Scholar',
        message: 'My mentor cancelled our last two sessions due to personal reasons. While I understand, I am concerned about my progress as I have upcoming deadlines. Is there any interim support available?',
        timestamp: '2026-01-24T08:00:00'
      }
    ]
  },
  {
    id: 'm5',
    senderId: 'c1',
    senderName: 'Vikram Singh',
    senderRole: 'Community',
    senderEmail: 'vikram.singh@university.edu',
    subject: 'Suggestion for new webinar topic',
    preview: 'I would like to suggest a webinar series on navigating caste-based discrimination...',
    status: 'Open',
    type: 'Query',
    timestamp: '2026-01-23T16:45:00',
    unread: true,
    thread: [
      {
        id: 't8',
        senderId: 'c1',
        senderName: 'Vikram Singh',
        senderRole: 'Community',
        message: 'I would like to suggest a webinar series on navigating caste-based discrimination in international academic spaces. Many of us face this but don\'t know how to address it professionally.',
        timestamp: '2026-01-23T16:45:00'
      }
    ]
  },
  {
    id: 'm6',
    senderId: 'admin1',
    senderName: 'Platform Admin',
    senderRole: 'Community',
    senderEmail: 'admin@bahujanscholars.org',
    subject: '[ANNOUNCEMENT] New Group Mentoring Sessions Starting February',
    preview: 'We are excited to announce three new group mentoring webinar series starting in February 2026...',
    status: 'Resolved',
    type: 'Announcement',
    timestamp: '2026-01-20T10:00:00',
    unread: false,
    thread: [
      {
        id: 't9',
        senderId: 'admin1',
        senderName: 'Platform Admin',
        senderRole: 'Admin',
        message: 'We are excited to announce three new group mentoring webinar series starting in February 2026:\n\n1. Navigating the Academic Job Market (for PhD candidates and postdocs)\n2. Building Research Networks Globally (for all levels)\n3. Mental Health and Well-being in Academia (for all levels)\n\nRegistration opens January 27th. Check the Group Mentoring Hub for details!',
        timestamp: '2026-01-20T10:00:00'
      }
    ]
  }
];

export default function MessagesPage() {
  // State
  const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES);
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'open' | 'resolved' | 'announcements'>('all');
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [replyMessage, setReplyMessage] = useState('');
  const [internalNote, setInternalNote] = useState('');

  // Modals
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [showInternalNoteModal, setShowInternalNoteModal] = useState(false);
  const [newMessageRecipient, setNewMessageRecipient] = useState('');
  const [newMessageSubject, setNewMessageSubject] = useState('');
  const [newMessageBody, setNewMessageBody] = useState('');
  const [announcementSubject, setAnnouncementSubject] = useState('');
  const [announcementBody, setAnnouncementBody] = useState('');

  // Toast
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Filter messages by tab
  const getFilteredMessages = () => {
    let filtered = messages;

    switch (activeTab) {
      case 'unread':
        filtered = messages.filter(m => m.unread);
        break;
      case 'open':
        filtered = messages.filter(m => m.status === 'Open' || m.status === 'Waiting on Admin');
        break;
      case 'resolved':
        filtered = messages.filter(m => m.status === 'Resolved');
        break;
      case 'announcements':
        filtered = messages.filter(m => m.type === 'Announcement');
        break;
    }

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(m =>
        m.senderName.toLowerCase().includes(query) ||
        m.subject.toLowerCase().includes(query) ||
        m.preview.toLowerCase().includes(query)
      );
    }

    return filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  };

  const filteredMessages = getFilteredMessages();

  // Handlers
  const handleSelectMessage = (message: Message) => {
    setSelectedMessage(message);
    
    // Mark as read
    if (message.unread) {
      setMessages(prev => prev.map(m =>
        m.id === message.id ? { ...m, unread: false } : m
      ));
    }
  };

  const handleSendReply = () => {
    if (!selectedMessage || !replyMessage.trim()) {
      showToast('⚠️ Please enter a message');
      return;
    }

    const newThreadItem = {
      id: `t${Date.now()}`,
      senderId: 'admin1',
      senderName: 'Admin',
      senderRole: 'Admin' as const,
      message: replyMessage,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => prev.map(m =>
      m.id === selectedMessage.id
        ? {
            ...m,
            thread: [...m.thread, newThreadItem],
            status: 'Waiting on Admin' as MessageStatus,
            timestamp: new Date().toISOString()
          }
        : m
    ));

    setSelectedMessage(prev => prev ? {
      ...prev,
      thread: [...prev.thread, newThreadItem],
      status: 'Waiting on Admin' as MessageStatus
    } : null);

    setReplyMessage('');
    showToast('✅ Reply sent successfully');
  };

  const handleMarkResolved = () => {
    if (!selectedMessage) return;

    setMessages(prev => prev.map(m =>
      m.id === selectedMessage.id
        ? { ...m, status: 'Resolved' as MessageStatus }
        : m
    ));

    setSelectedMessage(prev => prev ? { ...prev, status: 'Resolved' as MessageStatus } : null);
    showToast('✅ Marked as resolved');
  };

  const handleAddInternalNote = () => {
    if (!selectedMessage || !internalNote.trim()) {
      showToast('⚠️ Please enter a note');
      return;
    }

    const newNote = {
      id: `n${Date.now()}`,
      author: 'Admin',
      note: internalNote,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => prev.map(m =>
      m.id === selectedMessage.id
        ? {
            ...m,
            internalNotes: [...(m.internalNotes || []), newNote]
          }
        : m
    ));

    setSelectedMessage(prev => prev ? {
      ...prev,
      internalNotes: [...(prev.internalNotes || []), newNote]
    } : null);

    setInternalNote('');
    setShowInternalNoteModal(false);
    showToast('✅ Internal note added');
  };

  const handleSendNewMessage = () => {
    if (!newMessageRecipient.trim() || !newMessageSubject.trim() || !newMessageBody.trim()) {
      showToast('⚠️ Please fill in all fields');
      return;
    }

    showToast('✅ Message sent successfully');
    setShowNewMessageModal(false);
    setNewMessageRecipient('');
    setNewMessageSubject('');
    setNewMessageBody('');
  };

  const handleSendAnnouncement = () => {
    if (!announcementSubject.trim() || !announcementBody.trim()) {
      showToast('⚠️ Please fill in all fields');
      return;
    }

    const newAnnouncement: Message = {
      id: `m${Date.now()}`,
      senderId: 'admin1',
      senderName: 'Platform Admin',
      senderRole: 'Community',
      senderEmail: 'admin@bahujanscholars.org',
      subject: `[ANNOUNCEMENT] ${announcementSubject}`,
      preview: announcementBody.substring(0, 100) + '...',
      status: 'Resolved',
      type: 'Announcement',
      timestamp: new Date().toISOString(),
      unread: false,
      thread: [
        {
          id: `t${Date.now()}`,
          senderId: 'admin1',
          senderName: 'Platform Admin',
          senderRole: 'Admin',
          message: announcementBody,
          timestamp: new Date().toISOString()
        }
      ]
    };

    setMessages(prev => [newAnnouncement, ...prev]);
    showToast('📢 Announcement sent to all users');
    setShowAnnouncementModal(false);
    setAnnouncementSubject('');
    setAnnouncementBody('');
  };

  // Helper functions
  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case 'Scholar':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Mentor':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Community':
        return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  const getStatusBadgeColor = (status: MessageStatus) => {
    switch (status) {
      case 'Open':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Waiting on Admin':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Resolved':
        return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  const getRoleIcon = (role: UserRole | 'Admin') => {
    switch (role) {
      case 'Scholar':
        return <GraduationCap className="w-4 h-4" />;
      case 'Mentor':
        return <UserCheck className="w-4 h-4" />;
      case 'Community':
        return <UsersIcon className="w-4 h-4" />;
      case 'Admin':
        return <User className="w-4 h-4" />;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const unreadCount = messages.filter(m => m.unread).length;
  const openCount = messages.filter(m => m.status === 'Open' || m.status === 'Waiting on Admin').length;

  return (
    <AdminLayout>
      <div className="h-screen flex flex-col">
        {/* Toast */}
        {toastMessage && (
          <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
            <CheckCircle className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-6">
          <div className="max-w-[1800px] mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Messages & Support</h1>
                <p className="text-gray-600">Support inbox and admin messaging console</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowAnnouncementModal(true)}
                  className="px-4 py-2 border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 font-semibold flex items-center gap-2"
                >
                  <Megaphone className="w-4 h-4" />
                  Send Announcement
                </button>
                <button
                  onClick={() => setShowNewMessageModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  New Message
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 border-b border-gray-200 -mb-px">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-3 font-semibold text-sm transition-colors ${
                  activeTab === 'all'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                All Messages
              </button>
              <button
                onClick={() => setActiveTab('unread')}
                className={`px-4 py-3 font-semibold text-sm transition-colors flex items-center gap-2 ${
                  activeTab === 'unread'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Unread
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">{unreadCount}</span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('open')}
                className={`px-4 py-3 font-semibold text-sm transition-colors flex items-center gap-2 ${
                  activeTab === 'open'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Open Tickets
                {openCount > 0 && (
                  <span className="px-2 py-0.5 bg-yellow-500 text-white text-xs rounded-full">{openCount}</span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('resolved')}
                className={`px-4 py-3 font-semibold text-sm transition-colors ${
                  activeTab === 'resolved'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Resolved
              </button>
              <button
                onClick={() => setActiveTab('announcements')}
                className={`px-4 py-3 font-semibold text-sm transition-colors ${
                  activeTab === 'announcements'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Announcements
              </button>
            </div>
          </div>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="flex-1 overflow-hidden">
          <div className="h-full max-w-[1800px] mx-auto flex">
            {/* Left Column - Message List */}
            <div className="w-1/3 border-r border-gray-200 flex flex-col bg-white">
              {/* Search */}
              <div className="p-4 border-b border-gray-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search messages..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Message List */}
              <div className="flex-1 overflow-y-auto">
                {filteredMessages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                    <MessageCircle className="w-16 h-16 text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No messages</h3>
                    <p className="text-gray-600">
                      {activeTab === 'unread' && 'All caught up! No unread messages.'}
                      {activeTab === 'open' && 'No open tickets at the moment.'}
                      {activeTab === 'resolved' && 'No resolved messages yet.'}
                      {activeTab === 'announcements' && 'No announcements sent yet.'}
                      {activeTab === 'all' && 'No messages in your inbox.'}
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-200">
                    {filteredMessages.map(message => (
                      <button
                        key={message.id}
                        onClick={() => handleSelectMessage(message)}
                        className={`w-full text-left p-4 hover:bg-gray-50 transition-colors ${
                          selectedMessage?.id === message.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''
                        } ${message.unread ? 'bg-blue-50/30' : ''}`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-900">{message.senderName}</span>
                            {message.unread && (
                              <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                            )}
                          </div>
                          <span className="text-xs text-gray-500">{formatTimestamp(message.timestamp)}</span>
                        </div>

                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${getRoleBadgeColor(message.senderRole)}`}>
                            {message.senderRole}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${getStatusBadgeColor(message.status)}`}>
                            {message.status}
                          </span>
                        </div>

                        <p className="font-semibold text-sm text-gray-900 mb-1 line-clamp-1">
                          {message.subject}
                        </p>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {message.preview}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Message Thread */}
            <div className="flex-1 flex flex-col bg-gray-50">
              {selectedMessage ? (
                <>
                  {/* Thread Header */}
                  <div className="bg-white border-b border-gray-200 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedMessage.subject}</h2>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            {getRoleIcon(selectedMessage.senderRole)}
                            <span className="font-semibold text-gray-900">{selectedMessage.senderName}</span>
                          </div>
                          <span className="text-gray-500">•</span>
                          <span className="text-sm text-gray-600">{selectedMessage.senderEmail}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold border ${getStatusBadgeColor(selectedMessage.status)}`}>
                          {selectedMessage.status}
                        </span>
                      </div>
                    </div>

                    {/* Linked Context */}
                    {selectedMessage.linkedContext && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <AlertCircle className="w-4 h-4 text-blue-600" />
                          <span className="text-blue-900 font-semibold">Linked to:</span>
                          <span className="text-blue-800">{selectedMessage.linkedContext.type} - {selectedMessage.linkedContext.name}</span>
                        </div>
                      </div>
                    )}

                    {/* Admin Actions */}
                    <div className="flex items-center gap-2">
                      {selectedMessage.status !== 'Resolved' && (
                        <button
                          onClick={handleMarkResolved}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold text-sm flex items-center gap-2"
                        >
                          <CheckCircle className="w-4 h-4" />
                          Mark as Resolved
                        </button>
                      )}
                      <button
                        onClick={() => setShowInternalNoteModal(true)}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold text-sm flex items-center gap-2"
                      >
                        <FileText className="w-4 h-4" />
                        Add Internal Note
                      </button>
                    </div>
                  </div>

                  {/* Thread Messages */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {selectedMessage.thread.map(threadItem => (
                      <div
                        key={threadItem.id}
                        className={`${
                          threadItem.senderRole === 'Admin'
                            ? 'ml-auto bg-blue-600 text-white'
                            : 'mr-auto bg-white'
                        } rounded-xl p-4 max-w-[75%] shadow-sm`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          {getRoleIcon(threadItem.senderRole)}
                          <span className={`font-semibold text-sm ${threadItem.senderRole === 'Admin' ? 'text-white' : 'text-gray-900'}`}>
                            {threadItem.senderName}
                          </span>
                          <span className={`text-xs ${threadItem.senderRole === 'Admin' ? 'text-blue-200' : 'text-gray-500'}`}>
                            {new Date(threadItem.timestamp).toLocaleString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              hour: 'numeric',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        <p className={`${threadItem.senderRole === 'Admin' ? 'text-white' : 'text-gray-700'} whitespace-pre-wrap`}>
                          {threadItem.message}
                        </p>
                      </div>
                    ))}

                    {/* Internal Notes */}
                    {selectedMessage.internalNotes && selectedMessage.internalNotes.length > 0 && (
                      <div className="border-t border-gray-300 pt-4 mt-4">
                        <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          Internal Notes (Admin Only)
                        </h3>
                        {selectedMessage.internalNotes.map(note => (
                          <div key={note.id} className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-2">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-semibold text-yellow-900">{note.author}</span>
                              <span className="text-xs text-yellow-700">
                                {new Date(note.timestamp).toLocaleString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  hour: 'numeric',
                                  minute: '2-digit'
                                })}
                              </span>
                            </div>
                            <p className="text-sm text-yellow-900">{note.note}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Reply Composer */}
                  {selectedMessage.status !== 'Resolved' && (
                    <div className="bg-white border-t border-gray-200 p-6">
                      <textarea
                        value={replyMessage}
                        onChange={(e) => setReplyMessage(e.target.value)}
                        placeholder="Type your reply..."
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 mb-3 resize-none"
                      />
                      <div className="flex items-center justify-between">
                        <button className="px-4 py-2 text-gray-600 hover:text-gray-900 font-semibold text-sm flex items-center gap-2">
                          <Paperclip className="w-4 h-4" />
                          Attach File
                        </button>
                        <button
                          onClick={handleSendReply}
                          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
                        >
                          <Send className="w-4 h-4" />
                          Send Reply
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                  <MessageCircle className="w-20 h-20 text-gray-400 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Select a message</h3>
                  <p className="text-gray-600">Choose a message from the list to view the conversation</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* New Message Modal */}
        {showNewMessageModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowNewMessageModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">New Message</h2>
                  <button onClick={() => setShowNewMessageModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Recipient (Name or Email)</label>
                  <input
                    type="text"
                    value={newMessageRecipient}
                    onChange={(e) => setNewMessageRecipient(e.target.value)}
                    placeholder="e.g., Priya Sharma or priya.sharma@university.edu"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                  <input
                    type="text"
                    value={newMessageSubject}
                    onChange={(e) => setNewMessageSubject(e.target.value)}
                    placeholder="Enter message subject..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                  <textarea
                    value={newMessageBody}
                    onChange={(e) => setNewMessageBody(e.target.value)}
                    placeholder="Type your message..."
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowNewMessageModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendNewMessage}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Announcement Modal */}
        {showAnnouncementModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowAnnouncementModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Megaphone className="w-6 h-6 text-purple-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Send Announcement</h2>
                  </div>
                  <button onClick={() => setShowAnnouncementModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm text-gray-600 mt-2">This will be broadcast to all platform users</p>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                  <input
                    type="text"
                    value={announcementSubject}
                    onChange={(e) => setAnnouncementSubject(e.target.value)}
                    placeholder="e.g., New Group Mentoring Sessions Starting February"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Announcement Message</label>
                  <textarea
                    value={announcementBody}
                    onChange={(e) => setAnnouncementBody(e.target.value)}
                    placeholder="Type your announcement..."
                    rows={8}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
              <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowAnnouncementModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendAnnouncement}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold flex items-center gap-2"
                >
                  <Megaphone className="w-4 h-4" />
                  Send Announcement
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Internal Note Modal */}
        {showInternalNoteModal && selectedMessage && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowInternalNoteModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
              <div className="border-b border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900">Add Internal Note</h2>
                <p className="text-sm text-gray-600 mt-1">Admin-only, not visible to users</p>
              </div>
              <div className="p-6">
                <textarea
                  value={internalNote}
                  onChange={(e) => setInternalNote(e.target.value)}
                  placeholder="Enter internal note for this ticket..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowInternalNoteModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddInternalNote}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                >
                  Add Note
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
