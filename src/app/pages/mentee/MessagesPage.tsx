import { MenteeLayout } from '@/app/components/MenteeLayout';
import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageSquare, Send, User, Clock, CheckCheck, Paperclip, X, FileText, Image as ImageIcon } from 'lucide-react';

export default function MenteeMessagesPage() {
  const location = useLocation();
  const threadId = location.state?.threadId;
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const [selectedThread, setSelectedThread] = useState<'mentor' | 'admin'>('mentor');
  const [messageInput, setMessageInput] = useState('');
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  
  // Mock conversation data
  const [mentorConversation, setMentorConversation] = useState([
    {
      id: 1,
      sender: 'mentor',
      senderName: 'Dr. Priya Sharma',
      message: 'Hi! I\'ve reviewed your Statement of Purpose draft. Overall, it\'s a great start!',
      timestamp: '2026-01-24 10:30 AM',
      read: true
    },
    {
      id: 2,
      sender: 'mentor',
      senderName: 'Dr. Priya Sharma',
      message: 'I left detailed comments on structure and narrative flow. The key areas to focus on are: 1) Strengthen your opening paragraph, 2) Add more specific examples of your research interests, 3) Connect your background more clearly to your future goals.',
      timestamp: '2026-01-24 10:32 AM',
      read: true
    },
    {
      id: 3,
      sender: 'mentee',
      senderName: 'You',
      message: 'Thank you so much for the detailed feedback! I really appreciate the suggestions.',
      timestamp: '2026-01-24 11:15 AM',
      read: true
    },
    {
      id: 4,
      sender: 'mentee',
      senderName: 'You',
      message: 'I\'m working on revising the opening paragraph now. Should I focus more on my personal journey or jump straight into my research interests?',
      timestamp: '2026-01-24 11:17 AM',
      read: true
    },
    {
      id: 5,
      sender: 'mentor',
      senderName: 'Dr. Priya Sharma',
      message: 'Great question! I recommend starting with a brief personal hook that connects to your research passion, then transitioning into your specific interests. This creates a compelling narrative arc.',
      timestamp: '2026-01-24 2:45 PM',
      read: true
    },
    {
      id: 6,
      sender: 'mentor',
      senderName: 'Dr. Priya Sharma',
      message: 'For our next session, please bring questions about the programs you\'re considering. We\'ll discuss fit and strategy.',
      timestamp: '2026-01-24 2:47 PM',
      read: false
    }
  ]);

  const [adminConversation] = useState([
    {
      id: 1,
      sender: 'admin',
      senderName: 'Bahujan Scholars Admin',
      message: 'Welcome to the Bahujan Scholars Mentorship Program! We\'re excited to have you in our community.',
      timestamp: '2026-01-15 9:00 AM',
      read: true
    },
    {
      id: 2,
      sender: 'admin',
      senderName: 'Bahujan Scholars Admin',
      message: 'Reminder: Our monthly group webinar "Navigating PhD Interviews" is scheduled for January 30th at 6:00 PM EST. Register now!',
      timestamp: '2026-01-23 3:00 PM',
      read: false
    }
  ]);

  const handleSendMessage = () => {
    if (!messageInput.trim() && !attachedFile) return;
    
    const newMessage = {
      id: mentorConversation.length + 1,
      sender: 'mentee' as const,
      senderName: 'You',
      message: messageInput,
      timestamp: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }),
      read: true,
      attachment: attachedFile ? attachedFile.name : undefined
    };
    
    if (selectedThread === 'mentor') {
      setMentorConversation([...mentorConversation, newMessage]);
    }
    
    setMessageInput('');
    setAttachedFile(null);
    
    // Scroll to bottom
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachedFile(e.target.files[0]);
    }
  };

  const currentConversation = selectedThread === 'mentor' ? mentorConversation : adminConversation;
  const unreadMentorCount = mentorConversation.filter(m => !m.read && m.sender === 'mentor').length;
  const unreadAdminCount = adminConversation.filter(m => !m.read && m.sender === 'admin').length;

  // Auto-scroll to bottom on mount
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedThread]);

  return (
    <MenteeLayout>
      <div className="max-w-6xl mx-auto h-[calc(100vh-8rem)]">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Messages</h1>
          <p className="text-gray-600">
            Communicate with your mentor and stay updated with announcements
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm h-[calc(100%-5rem)] flex">
          {/* Sidebar - Thread List */}
          <div className="w-80 border-r border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900">Conversations</h2>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {/* Mentor Thread */}
              <button
                onClick={() => setSelectedThread('mentor')}
                className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                  selectedThread === 'mentor' ? 'bg-purple-50 border-l-4 border-l-purple-600' : ''
                }`}
              >
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-6 h-6 text-purple-900" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-gray-900 truncate">Dr. Priya Sharma</p>
                    {unreadMentorCount > 0 && (
                      <span className="w-5 h-5 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                        {unreadMentorCount}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 truncate">
                    For our next session, please bring...
                  </p>
                  <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                </div>
              </button>

              {/* Admin Thread */}
              <button
                onClick={() => setSelectedThread('admin')}
                className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                  selectedThread === 'admin' ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                }`}
              >
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-6 h-6 text-blue-900" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-gray-900 truncate">Admin Announcements</p>
                    {unreadAdminCount > 0 && (
                      <span className="w-5 h-5 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                        {unreadAdminCount}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 truncate">
                    Reminder: Our monthly group webinar...
                  </p>
                  <p className="text-xs text-gray-500 mt-1">1 day ago</p>
                </div>
              </button>
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  selectedThread === 'mentor' ? 'bg-purple-100' : 'bg-blue-100'
                }`}>
                  {selectedThread === 'mentor' ? (
                    <User className="w-5 h-5 text-purple-900" />
                  ) : (
                    <MessageSquare className="w-5 h-5 text-blue-900" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {selectedThread === 'mentor' ? 'Dr. Priya Sharma' : 'Admin Announcements'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {selectedThread === 'mentor' ? 'Your Mentor' : 'Bahujan Scholars Team'}
                  </p>
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
              {currentConversation.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'mentee' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-2xl ${msg.sender === 'mentee' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.sender === 'mentor' 
                        ? 'bg-purple-100' 
                        : msg.sender === 'admin'
                        ? 'bg-blue-100'
                        : 'bg-gray-200'
                    }`}>
                      {msg.sender === 'mentee' ? (
                        <span className="text-sm font-bold text-gray-700">You</span>
                      ) : (
                        <User className={`w-4 h-4 ${
                          msg.sender === 'mentor' ? 'text-purple-900' : 'text-blue-900'
                        }`} />
                      )}
                    </div>
                    <div>
                      <div className={`rounded-2xl px-4 py-3 ${
                        msg.sender === 'mentee'
                          ? 'bg-purple-600 text-white'
                          : 'bg-white border border-gray-200 text-gray-900'
                      }`}>
                        <p className="text-sm leading-relaxed">{msg.message}</p>
                        {msg.attachment && (
                          <div className="mt-2 flex items-center gap-2 p-2 bg-white/10 rounded">
                            <FileText className="w-4 h-4" />
                            <span className="text-xs">{msg.attachment}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1 px-2">
                        <p className={`text-xs text-gray-500 ${msg.sender === 'mentee' ? 'text-right' : 'text-left'}`}>
                          {msg.timestamp}
                        </p>
                        {msg.sender === 'mentee' && msg.read && (
                          <CheckCheck className="w-3 h-3 text-blue-600" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input Area */}
            {selectedThread === 'mentor' && (
              <div className="p-4 border-t border-gray-200 bg-white">
                {attachedFile && (
                  <div className="mb-3 flex items-center gap-2 p-2 bg-gray-100 rounded-lg">
                    <FileText className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-700 flex-1">{attachedFile.name}</span>
                    <button
                      onClick={() => setAttachedFile(null)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
                <div className="flex items-end gap-2">
                  <label className="cursor-pointer p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleFileAttach}
                    />
                    <Paperclip className="w-5 h-5 text-gray-500" />
                  </label>
                  <textarea
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder="Type your message..."
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                    rows={2}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!messageInput.trim() && !attachedFile}
                    className="px-5 py-3 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2 font-medium"
                  >
                    <Send className="w-4 h-4" />
                    Send
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Press Enter to send, Shift+Enter for new line
                </p>
              </div>
            )}

            {selectedThread === 'admin' && (
              <div className="p-4 border-t border-gray-200 bg-gray-50">
                <p className="text-sm text-gray-600 text-center">
                  Admin announcements are read-only
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </MenteeLayout>
  );
}
