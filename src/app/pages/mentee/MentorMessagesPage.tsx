import { MenteeLayout } from '@/app/components/MenteeLayout';
import { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  User, 
  Paperclip, 
  X, 
  FileText, 
  Calendar,
  CheckCheck,
  Download,
  Tag,
  ChevronDown,
  Info,
  Video,
  Clock
} from 'lucide-react';

interface Message {
  id: string;
  sender: 'mentor' | 'mentee';
  senderName: string;
  content: string;
  timestamp: string;
  read: boolean;
  attachment?: {
    name: string;
    type: 'pdf' | 'docx';
    size: string;
    url: string;
  };
  milestone?: string;
}

export default function MentorMessagesPage() {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const [messageInput, setMessageInput] = useState('');
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [showMilestoneTag, setShowMilestoneTag] = useState(false);
  const [selectedMilestone, setSelectedMilestone] = useState<string>('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Mentor info
  const mentor = {
    name: 'Dr. Amit Patel',
    designation: 'Professor of Economics, London School of Economics',
    avatar: 'AP',
    nextSession: {
      date: 'January 28, 2026',
      time: '3:00 PM EST',
      type: 'One-to-One Session'
    }
  };

  // Milestone options
  const milestones = [
    'Statement of Purpose',
    'CV/Resume',
    'Research Proposal',
    'Letter of Recommendation',
    'Program Selection',
    'Application Strategy',
    'Interview Preparation',
    'Funding Applications',
    'General Question'
  ];

  // Mock conversation data
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-1',
      sender: 'mentor',
      senderName: 'Dr. Amit Patel',
      content: "Hello! I hope you're doing well. I've reviewed the Statement of Purpose draft you sent last week. Overall, it's a strong foundation with a clear narrative about your interest in development economics.",
      timestamp: '2026-01-20 10:30 AM',
      read: true
    },
    {
      id: 'msg-2',
      sender: 'mentor',
      senderName: 'Dr. Amit Patel',
      content: "I've attached a PDF with detailed comments and suggestions. The main areas to strengthen are: (1) connecting your community development work more explicitly to your research interests, (2) being more specific about methodology, and (3) articulating how each program aligns with your goals.",
      timestamp: '2026-01-20 10:35 AM',
      read: true,
      attachment: {
        name: 'SOP_Feedback_Detailed.pdf',
        type: 'pdf',
        size: '245 KB',
        url: '#'
      },
      milestone: 'Statement of Purpose'
    },
    {
      id: 'msg-3',
      sender: 'mentee',
      senderName: 'You',
      content: "Thank you so much for the thorough feedback! The comments are incredibly helpful. I can see now how to strengthen the connection between my fieldwork and research questions.",
      timestamp: '2026-01-20 2:15 PM',
      read: true
    },
    {
      id: 'msg-4',
      sender: 'mentee',
      senderName: 'You',
      content: "I have a question about the methodology section. Should I mention specific econometric techniques I want to learn, or is it better to keep it more general at this stage?",
      timestamp: '2026-01-20 2:18 PM',
      read: true,
      milestone: 'Statement of Purpose'
    },
    {
      id: 'msg-5',
      sender: 'mentor',
      senderName: 'Dr. Amit Patel',
      content: "Excellent question. I recommend being specific but not overly technical. Mention 2-3 key methods that are relevant to your research questions (e.g., difference-in-differences, regression discontinuity). This shows you've thought seriously about how to approach your work.",
      timestamp: '2026-01-21 9:45 AM',
      read: true
    },
    {
      id: 'msg-6',
      sender: 'mentor',
      senderName: 'Dr. Amit Patel',
      content: "Also, I wanted to remind you that our next session is scheduled for this Thursday at 3:00 PM. Please come prepared with your revised SOP draft and questions about the programs you're targeting. We'll do a deep dive into program fit.",
      timestamp: '2026-01-21 9:50 AM',
      read: true
    },
    {
      id: 'msg-7',
      sender: 'mentee',
      senderName: 'You',
      content: "Perfect, I'll have the revised draft ready. I'm also working on narrowing down my program list and would love your thoughts on fit.",
      timestamp: '2026-01-22 11:30 AM',
      read: true,
      milestone: 'Program Selection'
    },
    {
      id: 'msg-8',
      sender: 'mentor',
      senderName: 'Dr. Amit Patel',
      content: "That sounds like a good plan. In the meantime, I've attached a document with questions to consider when evaluating programs. This will help guide our discussion.",
      timestamp: '2026-01-23 4:20 PM',
      read: false,
      attachment: {
        name: 'Program_Evaluation_Framework.docx',
        type: 'docx',
        size: '128 KB',
        url: '#'
      },
      milestone: 'Program Selection'
    }
  ]);

  // Unread count
  const unreadCount = messages.filter(m => !m.read && m.sender === 'mentor').length;

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Mark messages as read when viewing
  useEffect(() => {
    const timer = setTimeout(() => {
      setMessages(prev => prev.map(msg => ({ ...msg, read: true })));
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Send message
  const handleSendMessage = () => {
    if (!messageInput.trim() && !attachedFile) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      sender: 'mentee',
      senderName: 'You',
      content: messageInput,
      timestamp: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }),
      read: true,
      milestone: selectedMilestone || undefined
    };

    if (attachedFile) {
      newMessage.attachment = {
        name: attachedFile.name,
        type: attachedFile.name.endsWith('.pdf') ? 'pdf' : 'docx',
        size: `${(attachedFile.size / 1024).toFixed(0)} KB`,
        url: '#'
      };
    }

    setMessages([...messages, newMessage]);
    setMessageInput('');
    setAttachedFile(null);
    setSelectedMilestone('');
    setShowMilestoneTag(false);

    showToastMessage('Message sent');
  };

  // File attachment
  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file type
    const allowedTypes = ['.pdf', '.docx'];
    const fileExt = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    
    if (!allowedTypes.includes(fileExt)) {
      showToastMessage('Only PDF and DOCX files are allowed');
      return;
    }

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      showToastMessage('File size must be less than 10MB');
      return;
    }

    setAttachedFile(file);
  };

  // Download attachment
  const handleDownloadAttachment = (attachment: Message['attachment']) => {
    if (!attachment) return;
    showToastMessage(`Downloading ${attachment.name}...`);
    // In real app, would download the file
  };

  // Show toast
  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <MenteeLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Mentor Messages
          </h1>
          <p className="text-gray-600">
            One-to-one communication with your assigned mentor
          </p>
        </div>

        {/* Main Chat Container */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          {/* Mentor Header */}
          <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-blue-50">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-white">{mentor.avatar}</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-1">
                    {mentor.name}
                  </h2>
                  <p className="text-sm text-gray-600 mb-2">
                    {mentor.designation}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-purple-700 bg-white px-3 py-1.5 rounded-lg border border-purple-200">
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium">Next Session:</span>
                    <span>{mentor.nextSession.date} at {mentor.nextSession.time}</span>
                  </div>
                </div>
              </div>
              
              {unreadCount > 0 && (
                <div className="px-3 py-1.5 bg-blue-600 text-white rounded-full text-sm font-semibold">
                  {unreadCount} new message{unreadCount !== 1 ? 's' : ''}
                </div>
              )}
            </div>
          </div>

          {/* Info Banner */}
          <div className="px-5 py-3 bg-blue-50 border-b border-blue-200 flex items-start gap-2">
            <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-900">
              This is a professional academic communication channel. Messages are archived after program completion.
            </p>
          </div>

          {/* Messages Area */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-5 bg-gray-50">
            {messages.length > 0 ? (
              <>
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'mentee' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex gap-3 max-w-2xl ${msg.sender === 'mentee' ? 'flex-row-reverse' : 'flex-row'}`}>
                      {/* Avatar */}
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        msg.sender === 'mentor' 
                          ? 'bg-purple-600' 
                          : 'bg-gray-700'
                      }`}>
                        {msg.sender === 'mentor' ? (
                          <span className="text-sm font-bold text-white">{mentor.avatar}</span>
                        ) : (
                          <User className="w-5 h-5 text-white" />
                        )}
                      </div>

                      {/* Message Content */}
                      <div className="flex-1">
                        {/* Milestone Tag */}
                        {msg.milestone && (
                          <div className={`mb-2 flex items-center gap-1.5 ${
                            msg.sender === 'mentee' ? 'justify-end' : 'justify-start'
                          }`}>
                            <div className="px-2.5 py-1 bg-purple-100 text-purple-800 rounded-md text-xs font-semibold flex items-center gap-1">
                              <Tag className="w-3 h-3" />
                              {msg.milestone}
                            </div>
                          </div>
                        )}

                        {/* Message Bubble */}
                        <div className={`rounded-2xl px-5 py-3 ${
                          msg.sender === 'mentee'
                            ? 'bg-purple-900 text-white'
                            : 'bg-white border-2 border-gray-200 text-gray-900'
                        }`}>
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">
                            {msg.content}
                          </p>

                          {/* Attachment */}
                          {msg.attachment && (
                            <div className={`mt-3 p-3 rounded-lg border ${
                              msg.sender === 'mentee'
                                ? 'bg-purple-800 border-purple-700'
                                : 'bg-gray-50 border-gray-300'
                            }`}>
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                  msg.sender === 'mentee' ? 'bg-purple-700' : 'bg-white'
                                }`}>
                                  <FileText className={`w-5 h-5 ${
                                    msg.sender === 'mentee' ? 'text-purple-200' : 'text-gray-600'
                                  }`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className={`text-sm font-medium truncate ${
                                    msg.sender === 'mentee' ? 'text-white' : 'text-gray-900'
                                  }`}>
                                    {msg.attachment.name}
                                  </p>
                                  <p className={`text-xs ${
                                    msg.sender === 'mentee' ? 'text-purple-200' : 'text-gray-500'
                                  }`}>
                                    {msg.attachment.type.toUpperCase()} • {msg.attachment.size}
                                  </p>
                                </div>
                                <button
                                  onClick={() => handleDownloadAttachment(msg.attachment)}
                                  className={`p-2 rounded-lg transition-colors ${
                                    msg.sender === 'mentee'
                                      ? 'hover:bg-purple-700'
                                      : 'hover:bg-gray-100'
                                  }`}
                                >
                                  <Download className={`w-4 h-4 ${
                                    msg.sender === 'mentee' ? 'text-white' : 'text-gray-600'
                                  }`} />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Timestamp & Read Status */}
                        <div className={`flex items-center gap-2 mt-1.5 px-2 ${
                          msg.sender === 'mentee' ? 'justify-end' : 'justify-start'
                        }`}>
                          <p className="text-xs text-gray-500">
                            {msg.timestamp}
                          </p>
                          {msg.sender === 'mentee' && (
                            <CheckCheck className={`w-3.5 h-3.5 ${
                              msg.read ? 'text-blue-600' : 'text-gray-400'
                            }`} />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </>
            ) : (
              /* Empty State */
              <div className="flex items-center justify-center h-full">
                <div className="text-center max-w-md">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Start Your Conversation
                  </h3>
                  <p className="text-gray-600">
                    Send a message to your mentor to begin your mentorship journey.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Message Input Area */}
          <div className="p-5 border-t border-gray-200 bg-white">
            {/* Milestone Selector */}
            {showMilestoneTag && (
              <div className="mb-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-purple-900 flex items-center gap-1.5">
                    <Tag className="w-4 h-4" />
                    Tag this message (optional)
                  </label>
                  <button
                    onClick={() => {
                      setShowMilestoneTag(false);
                      setSelectedMilestone('');
                    }}
                    className="text-purple-600 hover:text-purple-800"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <select
                  value={selectedMilestone}
                  onChange={(e) => setSelectedMilestone(e.target.value)}
                  className="w-full border border-purple-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="">Select a milestone or topic</option>
                  {milestones.map(milestone => (
                    <option key={milestone} value={milestone}>{milestone}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Attached File Preview */}
            {attachedFile && (
              <div className="mb-3 p-3 bg-gray-100 rounded-lg flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {attachedFile.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {(attachedFile.size / 1024).toFixed(0)} KB
                  </p>
                </div>
                <button
                  onClick={() => setAttachedFile(null)}
                  className="text-gray-500 hover:text-gray-700 p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Input Row */}
            <div className="flex items-end gap-2">
              {/* File Attach Button */}
              <label className="cursor-pointer p-3 hover:bg-gray-100 rounded-lg transition-colors" title="Attach PDF or DOCX">
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.docx"
                  onChange={handleFileAttach}
                />
                <Paperclip className="w-5 h-5 text-gray-600" />
              </label>

              {/* Milestone Tag Button */}
              <button
                onClick={() => setShowMilestoneTag(!showMilestoneTag)}
                className={`p-3 rounded-lg transition-colors ${
                  showMilestoneTag || selectedMilestone
                    ? 'bg-purple-100 text-purple-700'
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
                title="Add milestone tag"
              >
                <Tag className="w-5 h-5" />
              </button>

              {/* Text Input */}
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
                rows={3}
              />

              {/* Send Button */}
              <button
                onClick={handleSendMessage}
                disabled={!messageInput.trim() && !attachedFile}
                className="px-6 py-3 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2 font-medium h-[52px]"
              >
                <Send className="w-5 h-5" />
                Send
              </button>
            </div>

            {/* Helper Text */}
            <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
              <span>Press Enter to send, Shift+Enter for new line</span>
              <span>PDF and DOCX files only (max 10MB)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
          <div className="bg-gray-900 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3">
            <CheckCheck className="w-5 h-5 text-green-400 flex-shrink-0" />
            <p className="font-medium">{toastMessage}</p>
          </div>
        </div>
      )}
    </MenteeLayout>
  );
}
