import { DashboardLayout } from '@/app/components/DashboardLayout';
import { MessageSquare, Send, Search, X, UserCheck, Users, FileText, Calendar, Target, Paperclip, Info, ArrowRight, GraduationCap, MessagesSquare } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/app/contexts/AuthContext';

type ConversationType = 'mentor' | 'mentee' | 'peer';

interface Conversation {
  id: number;
  name: string;
  role: ConversationType;
  discipline: string;
  academicStage?: string; // For mentees
  lastMessage: string;
  timestamp: string;
  unread: number;
  avatar: string;
}

interface Message {
  id: number;
  sender: 'me' | 'other';
  content: string;
  timestamp: string;
}

export default function MessagesPage() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConversation, setSelectedConversation] = useState<number>(1);
  const [messageInput, setMessageInput] = useState('');
  const [showBanner, setShowBanner] = useState(true);

  // MENTOR VIEW: Conversations with assigned mentees only
  const mentorConversations: Conversation[] = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      role: 'mentee',
      discipline: 'Computer Science',
      academicStage: 'PhD Applicant',
      lastMessage: 'Thank you for the feedback on my SOP draft!',
      timestamp: '2h ago',
      unread: 2,
      avatar: 'RK'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'mentee',
      discipline: 'Data Science',
      academicStage: 'Master\'s Student',
      lastMessage: 'Can we schedule our next check-in for next week?',
      timestamp: '5h ago',
      unread: 1,
      avatar: 'PS'
    },
    {
      id: 3,
      name: 'Anita Desai',
      role: 'mentee',
      discipline: 'Economics',
      academicStage: 'PhD Applicant',
      lastMessage: 'I have some questions about the fellowship application',
      timestamp: '1d ago',
      unread: 0,
      avatar: 'AD'
    },
  ];

  // MENTEE VIEW: Conversations with mentor and peers
  const menteeConversations: Conversation[] = [
    {
      id: 1,
      name: 'Dr. Priya Sharma',
      role: 'mentor',
      discipline: 'Computer Science',
      lastMessage: 'Looking forward to discussing your research proposal next week!',
      timestamp: '2h ago',
      unread: 2,
      avatar: 'PS'
    },
    {
      id: 2,
      name: 'Raj Kumar Singh',
      role: 'peer',
      discipline: 'Biology',
      lastMessage: 'That paper you shared was really helpful. Thanks!',
      timestamp: '5h ago',
      unread: 0,
      avatar: 'RK'
    },
    {
      id: 3,
      name: 'Dr. Anita Desai',
      role: 'mentor',
      discipline: 'History',
      lastMessage: 'I reviewed your chapter outline. Let\'s schedule a call.',
      timestamp: '1d ago',
      unread: 1,
      avatar: 'AD'
    },
    {
      id: 4,
      name: 'Sunita Malhotra',
      role: 'peer',
      discipline: 'Sociology',
      lastMessage: 'Are you interested in joining our study group this weekend?',
      timestamp: '1d ago',
      unread: 0,
      avatar: 'SM'
    },
  ];

  // Select conversations based on user role
  const conversations = user?.role === 'mentor' ? mentorConversations : menteeConversations;

  // MENTOR VIEW: Messages with mentees (professional guidance tone)
  const mentorMessagesByConversation: Record<number, Message[]> = {
    1: [
      { id: 1, sender: 'other', content: 'Hi Dr. Kumar, I hope you\'re doing well. I\'ve been working on my statement of purpose and would appreciate your feedback.', timestamp: '10:15 AM' },
      { id: 2, sender: 'me', content: 'Good morning Rajesh. I\'m glad to hear you\'re making progress. Please send me your draft by Friday, and I will review it thoroughly over the weekend.', timestamp: '10:30 AM' },
      { id: 3, sender: 'other', content: 'Thank you so much! I\'ll make sure to send it by Friday afternoon.', timestamp: '10:35 AM' },
      { id: 4, sender: 'me', content: 'Excellent. In the meantime, I recommend reviewing the example SOPs I shared in our last session. Focus on clearly articulating your research interests and how they align with the program.', timestamp: '10:40 AM' },
      { id: 5, sender: 'other', content: 'I will do that. Thank you for the guidance!', timestamp: '10:42 AM' },
      { id: 6, sender: 'me', content: 'You\'re welcome. Our next session is scheduled for January 25th. We\'ll discuss your draft and plan next steps for your application timeline.', timestamp: '10:45 AM' },
    ],
    2: [
      { id: 1, sender: 'other', content: 'Dr. Kumar, I have a question about the fellowship application requirements. Can we schedule a check-in this week?', timestamp: 'Yesterday 2:15 PM' },
      { id: 2, sender: 'me', content: 'Of course, Priya. Let\'s schedule our session for Thursday at 3 PM. Please prepare a list of specific questions, and bring your fellowship materials for review.', timestamp: 'Yesterday 2:30 PM' },
      { id: 3, sender: 'other', content: 'Perfect! I\'ll have everything ready. See you Thursday.', timestamp: 'Yesterday 2:35 PM' },
      { id: 4, sender: 'me', content: 'Looking forward to it. In preparation, review the eligibility criteria carefully and note any areas where you need clarification.', timestamp: 'Yesterday 2:40 PM' },
    ],
    3: [
      { id: 1, sender: 'other', content: 'Hello Dr. Kumar, I have some questions about structuring my research proposal. Could we discuss this in our next session?', timestamp: 'Yesterday 11:00 AM' },
      { id: 2, sender: 'me', content: 'Absolutely, Anita. Send me your current outline by tomorrow, and I will review it before our session. This will help us use our time more effectively.', timestamp: 'Yesterday 11:15 AM' },
      { id: 3, sender: 'other', content: 'Will do! I appreciate your feedback.', timestamp: 'Yesterday 11:20 AM' },
    ],
  };

  // MENTEE VIEW: Original messages (mentee perspective)
  const menteeMessagesByConversation: Record<number, Message[]> = {
    1: [
      { id: 1, sender: 'other', content: 'Hi! How is your application preparation going?', timestamp: '10:30 AM' },
      { id: 2, sender: 'me', content: 'Going well! I have a few questions about the statement of purpose.', timestamp: '10:35 AM' },
      { id: 3, sender: 'other', content: 'Great! I\'d be happy to review it. Why don\'t you send me a draft by end of week?', timestamp: '10:40 AM' },
      { id: 4, sender: 'me', content: 'That would be wonderful. I\'ll send it by Friday.', timestamp: '10:42 AM' },
      { id: 5, sender: 'other', content: 'Looking forward to discussing your research proposal next week!', timestamp: '10:45 AM' },
    ],
    2: [
      { id: 1, sender: 'other', content: 'Hey! I saw you\'re also working on bioinformatics. Want to collaborate on that workshop?', timestamp: 'Yesterday 2:15 PM' },
      { id: 2, sender: 'me', content: 'Absolutely! I think we could create a great presentation together.', timestamp: 'Yesterday 2:20 PM' },
      { id: 3, sender: 'me', content: 'I have some datasets we could use as examples.', timestamp: 'Yesterday 2:21 PM' },
      { id: 4, sender: 'other', content: 'That paper you shared was really helpful. Thanks!', timestamp: 'Today 9:00 AM' },
    ],
    3: [
      { id: 1, sender: 'other', content: 'I reviewed your chapter outline. Let\'s schedule a call.', timestamp: 'Yesterday 11:00 AM' },
      { id: 2, sender: 'me', content: 'Thank you! I\'m available tomorrow afternoon.', timestamp: 'Yesterday 11:30 AM' },
    ],
    4: [
      { id: 1, sender: 'other', content: 'Are you interested in joining our study group this weekend?', timestamp: 'Yesterday 4:00 PM' },
    ],
  };

  // Select messages based on user role
  const messagesByConversation = user?.role === 'mentor' ? mentorMessagesByConversation : menteeMessagesByConversation;

  const activeConversation = conversations.find(c => c.id === selectedConversation);
  const activeMessages = messagesByConversation[selectedConversation] || [];

  const filteredConversations = conversations.filter(conv => {
    const searchLower = searchQuery.toLowerCase();
    return !searchQuery ||
      conv.name.toLowerCase().includes(searchLower) ||
      conv.discipline.toLowerCase().includes(searchLower) ||
      conv.lastMessage.toLowerCase().includes(searchLower);
  });

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // In a real app, this would send the message
      setMessageInput('');
    }
  };

  const getConversationIcon = (role: ConversationType) => {
    return role === 'mentor' ? (
      <GraduationCap className="w-4 h-4" />
    ) : (
      <Users className="w-4 h-4" />
    );
  };

  const getContextLabel = (role: ConversationType) => {
    return role === 'mentor'
      ? 'One-to-One Mentoring Conversation'
      : 'Peer Collaboration Conversation';
  };

  const getContextGuidance = (role: ConversationType) => {
    if (user?.role === 'mentor') {
      // Mentor viewing their mentee conversations
      return 'This space is for private one-to-one mentoring with your mentee.';
    }
    // Mentee viewing conversations
    return role === 'mentor'
      ? 'This conversation is part of your one-to-one mentoring program.'
      : 'Use this space for academic collaboration and peer support.';
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Messages</h1>
          <p className="text-gray-600">
            {user?.role === 'mentor' 
              ? 'Private one-to-one conversations with your assigned mentees' 
              : 'Private conversations with mentors and peer scholars'}
          </p>
        </div>

        {/* Group Mentoring Context Banner */}
        {showBanner && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-blue-900 mb-1">💡 Group Mentoring Discussions</p>
              <p className="text-sm text-blue-800 mb-3">
                Group mentoring sessions and discussions take place in the Group Mentoring space, not in private messages.
              </p>
              <Link
                to="/mentorship/group-sessions"
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-900 hover:underline"
              >
                Go to Group Mentoring
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <button
              onClick={() => setShowBanner(false)}
              className="text-blue-600 hover:text-blue-900"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Messages Layout */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Conversation List Panel (Left) */}
          <div className="md:col-span-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col h-[700px]">
            {/* Search */}
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder={user?.role === 'mentor' ? 'Search mentees...' : 'Search conversations...'}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Conversation List */}
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.length === 0 ? (
                <div className="p-8 text-center">
                  <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 text-sm">No conversations found</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {filteredConversations.map((conv) => (
                    <div
                      key={conv.id}
                      onClick={() => setSelectedConversation(conv.id)}
                      className={`p-4 cursor-pointer transition-colors border-l-4 ${
                        selectedConversation === conv.id
                          ? conv.role === 'mentor'
                            ? 'bg-maroon-50 border-maroon-700'
                            : 'bg-blue-50 border-blue-700'
                          : 'border-transparent hover:bg-gray-50'
                      }`}
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                            conv.role === 'mentor' ? 'bg-maroon-700' : 'bg-blue-700'
                          }`}>
                            {conv.avatar}
                          </div>
                          <div>
                            <h3 className="font-semibold text-sm text-gray-900">{conv.name}</h3>
                            {user?.role === 'mentor' && conv.academicStage ? (
                              <p className="text-xs text-gray-600">{conv.academicStage}</p>
                            ) : (
                              <div className="flex items-center gap-1">
                                <span className={`inline-flex items-center gap-1 text-xs font-medium ${
                                  conv.role === 'mentor' ? 'text-maroon-700' : 'text-blue-700'
                                }`}>
                                  {getConversationIcon(conv.role)}
                                  {conv.role === 'mentor' ? 'Mentor' : 'Peer Scholar'}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        {conv.unread > 0 && (
                          <span className="bg-blue-900 text-white text-xs px-2 py-1 rounded-full font-semibold">
                            {conv.unread}
                          </span>
                        )}
                      </div>

                      {/* Last Message */}
                      <p className="text-sm text-gray-600 truncate mb-1 ml-12">
                        {conv.lastMessage}
                      </p>

                      {/* Timestamp */}
                      <p className="text-xs text-gray-500 ml-12">{conv.timestamp}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Active Conversation Panel (Right) */}
          <div className="md:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col h-[700px]">
            {activeConversation ? (
              <>
                {/* Chat Header */}
                <div className={`p-5 border-b border-gray-200 ${
                  activeConversation.role === 'mentor' ? 'bg-maroon-50' : 'bg-blue-50'
                }`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-bold ${
                        activeConversation.role === 'mentor' ? 'bg-maroon-700' : 'bg-blue-700'
                      }`}>
                        {activeConversation.avatar}
                      </div>
                      <div>
                        <h2 className="font-bold text-gray-900 text-lg">{activeConversation.name}</h2>
                        <div className="flex items-center gap-2 text-sm">
                          {user?.role === 'mentor' && activeConversation.academicStage ? (
                            <>
                              <span className="text-gray-600">{activeConversation.academicStage}</span>
                              <span className="text-gray-400">•</span>
                              <span className="text-gray-700">{activeConversation.discipline}</span>
                            </>
                          ) : (
                            <>
                              <span className={`inline-flex items-center gap-1 font-medium ${
                                activeConversation.role === 'mentor' ? 'text-maroon-700' : 'text-blue-700'
                              }`}>
                                {getConversationIcon(activeConversation.role)}
                                {activeConversation.role === 'mentor' ? 'Mentor' : 'Peer Scholar'}
                              </span>
                              <span className="text-gray-400">•</span>
                              <span className="text-gray-700">{activeConversation.discipline}</span>
                            </>
                          )}
                        </div>
                        <p className={`text-xs mt-1 ${
                          activeConversation.role === 'mentor' ? 'text-maroon-600' : 'text-blue-600'
                        }`}>
                          {user?.role === 'mentor' ? '1-to-1 Mentoring' : getContextLabel(activeConversation.role)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Context Guidance */}
                <div className={`px-5 py-3 text-sm border-b ${
                  activeConversation.role === 'mentor' ? 'bg-maroon-50 text-maroon-800 border-maroon-100' : 'bg-blue-50 text-blue-800 border-blue-100'
                }`}>
                  <p className="flex items-center gap-2">
                    <Info className="w-4 h-4 flex-shrink-0" />
                    {getContextGuidance(activeConversation.role)}
                  </p>
                </div>

                {/* Mentor-Specific Tools (ONLY for mentor chats) */}
                {activeConversation.role === 'mentor' && (
                  <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
                    <div className="flex gap-2">
                      <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700">
                        <FileText className="w-4 h-4" />
                        Share Document
                      </button>
                      <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700">
                        <Calendar className="w-4 h-4" />
                        Schedule Check-in
                      </button>
                      <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700">
                        <Target className="w-4 h-4" />
                        View Mentorship Goals
                      </button>
                    </div>
                  </div>
                )}

                {/* Chat Body */}
                <div className="flex-1 p-5 overflow-y-auto bg-gray-50">
                  <div className="space-y-4">
                    {activeMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-md rounded-xl p-4 ${
                          message.sender === 'me'
                            ? 'bg-blue-900 text-white'
                            : 'bg-white text-gray-900 border border-gray-200'
                        }`}>
                          <p className="text-sm leading-relaxed">{message.content}</p>
                          <span className={`text-xs mt-2 block ${
                            message.sender === 'me' ? 'text-blue-200' : 'text-gray-500'
                          }`}>
                            {message.timestamp}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200 bg-white">
                  {/* Contextual Note for Mentors */}
                  {user?.role === 'mentor' && (
                    <div className="mb-3 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-xs text-blue-800 flex items-start gap-2">
                        <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                        <span>
                          This chat is for private one-to-one mentoring. For group mentoring discussions, use the Group Sessions space.
                        </span>
                      </p>
                    </div>
                  )}
                  
                  <div className="flex gap-2 items-center">
                    <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
                      <Paperclip className="w-5 h-5" />
                    </button>
                    <input
                      type="text"
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                    <button
                      onClick={handleSendMessage}
                      className="px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors flex items-center gap-2 font-medium"
                    >
                      <Send className="w-5 h-5" />
                      Send
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center p-12">
                <div className="text-center">
                  <MessagesSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No conversation selected</h3>
                  <p className="text-gray-600">
                    Select a conversation from the list to start messaging
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}