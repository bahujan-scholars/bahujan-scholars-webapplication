import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import { 
  Search, 
  Send, 
  Paperclip, 
  FileText, 
  X, 
  Download,
  AlertCircle,
  Bell,
  Flag,
  Filter,
  ChevronDown,
  MessageSquare
} from 'lucide-react';

type MessageTag = 'feedback' | 'reminder' | 'action-required' | null;
type AcademicStage = 'UG' | 'Masters' | 'PhD';

interface FileAttachment {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'docx' | 'other';
  url: string;
}

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'mentor' | 'scholar';
  content: string;
  timestamp: string;
  tag: MessageTag;
  attachments: FileAttachment[];
  read: boolean;
}

interface Conversation {
  scholarId: string;
  scholarName: string;
  academicStage: AcademicStage;
  field: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  avatarInitials: string;
}

export default function ScholarMessagesPage() {
  const [selectedScholar, setSelectedScholar] = useState<string>('1');
  const [messageText, setMessageText] = useState('');
  const [selectedTag, setSelectedTag] = useState<MessageTag>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showTagDropdown, setShowTagDropdown] = useState(false);
  const [attachedFile, setAttachedFile] = useState<File | null>(null);

  // Mock conversations data
  const conversations: Conversation[] = [
    {
      scholarId: '1',
      scholarName: 'Rajesh Kumar',
      academicStage: 'PhD',
      field: 'Computer Science',
      lastMessage: 'Thank you for the detailed feedback on my research proposal...',
      lastMessageTime: '10 min ago',
      unreadCount: 2,
      avatarInitials: 'RK'
    },
    {
      scholarId: '2',
      scholarName: 'Priya Sharma',
      academicStage: 'Masters',
      field: 'Data Science',
      lastMessage: 'I have a question about the fellowship application process.',
      lastMessageTime: '2 hours ago',
      unreadCount: 1,
      avatarInitials: 'PS'
    },
    {
      scholarId: '3',
      scholarName: 'Anita Desai',
      academicStage: 'PhD',
      field: 'Economics',
      lastMessage: 'Looking forward to our session this week!',
      lastMessageTime: '1 day ago',
      unreadCount: 0,
      avatarInitials: 'AD'
    },
    {
      scholarId: '4',
      scholarName: 'Vikram Patel',
      academicStage: 'UG',
      field: 'Engineering',
      lastMessage: 'Could you review my statement of purpose draft?',
      lastMessageTime: '2 days ago',
      unreadCount: 0,
      avatarInitials: 'VP'
    },
    {
      scholarId: '5',
      scholarName: 'Meera Singh',
      academicStage: 'Masters',
      field: 'Public Health',
      lastMessage: 'Thank you for connecting me with Prof. Johnson.',
      lastMessageTime: '3 days ago',
      unreadCount: 0,
      avatarInitials: 'MS'
    }
  ];

  // Mock messages for selected scholar
  const messages: Message[] = [
    {
      id: '1',
      senderId: '1',
      senderName: 'Rajesh Kumar',
      senderRole: 'scholar',
      content: 'Hello Dr. Mehta! I hope this message finds you well. I wanted to share my updated research proposal with you.',
      timestamp: '2026-01-23T10:30:00',
      tag: null,
      attachments: [
        {
          id: 'f1',
          name: 'Research_Proposal_Draft_v2.pdf',
          size: '1.2 MB',
          type: 'pdf',
          url: '#'
        }
      ],
      read: true
    },
    {
      id: '2',
      senderId: 'mentor',
      senderName: 'You',
      senderRole: 'mentor',
      content: 'Thank you for sharing, Rajesh. I have reviewed your proposal and added some comments. Please see the annotated version attached. Overall, your research questions are strong, but we need to refine the methodology section.',
      timestamp: '2026-01-23T14:20:00',
      tag: 'feedback',
      attachments: [
        {
          id: 'f2',
          name: 'Research_Proposal_Annotated.pdf',
          size: '1.5 MB',
          type: 'pdf',
          url: '#'
        }
      ],
      read: true
    },
    {
      id: '3',
      senderId: '1',
      senderName: 'Rajesh Kumar',
      senderRole: 'scholar',
      content: 'Thank you so much for the detailed feedback! I will work on the methodology section and update it by this weekend.',
      timestamp: '2026-01-23T16:45:00',
      tag: null,
      attachments: [],
      read: true
    },
    {
      id: '4',
      senderId: 'mentor',
      senderName: 'You',
      senderRole: 'mentor',
      content: 'Sounds good! Please also review the literature review section and ensure you are citing recent work from the past 3-5 years. Let\'s schedule a session next week to discuss your revisions.',
      timestamp: '2026-01-23T17:00:00',
      tag: 'action-required',
      attachments: [],
      read: true
    },
    {
      id: '5',
      senderId: '1',
      senderName: 'Rajesh Kumar',
      senderRole: 'scholar',
      content: 'Thank you for the detailed feedback on my research proposal. I have updated the methodology section based on your comments.',
      timestamp: '2026-01-24T09:15:00',
      tag: null,
      attachments: [
        {
          id: 'f3',
          name: 'Research_Proposal_v3.pdf',
          size: '1.3 MB',
          type: 'pdf',
          url: '#'
        }
      ],
      read: false
    },
    {
      id: '6',
      senderId: '1',
      senderName: 'Rajesh Kumar',
      senderRole: 'scholar',
      content: 'I also have a question about the timeline for submitting my application. When do you think would be the best time?',
      timestamp: '2026-01-24T09:20:00',
      tag: null,
      attachments: [],
      read: false
    }
  ];

  const selectedConversation = conversations.find(c => c.scholarId === selectedScholar);

  const filteredConversations = conversations.filter(conv =>
    conv.scholarName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.field.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!messageText.trim() && !attachedFile) return;
    
    // Here you would send the message to the backend
    console.log('Sending message:', {
      text: messageText,
      tag: selectedTag,
      file: attachedFile
    });
    
    // Reset form
    setMessageText('');
    setSelectedTag(null);
    setAttachedFile(null);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachedFile(e.target.files[0]);
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
      return `${diffInMinutes} min ago`;
    } else if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const getTagStyles = (tag: MessageTag) => {
    switch (tag) {
      case 'feedback':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'reminder':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'action-required':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return '';
    }
  };

  const getTagIcon = (tag: MessageTag) => {
    switch (tag) {
      case 'feedback':
        return <FileText className="w-3 h-3" />;
      case 'reminder':
        return <Bell className="w-3 h-3" />;
      case 'action-required':
        return <Flag className="w-3 h-3" />;
      default:
        return null;
    }
  };

  const getStageColor = (stage: AcademicStage) => {
    switch (stage) {
      case 'PhD':
        return 'bg-purple-100 text-purple-800';
      case 'Masters':
        return 'bg-blue-100 text-blue-800';
      case 'UG':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <MentorLayout>
      <div className="max-w-[1600px] mx-auto h-[calc(100vh-8rem)]">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Scholar Messages</h1>
          <p className="text-gray-600">Communicate with your assigned scholars</p>
        </div>

        {/* Two-Column Layout */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden h-[calc(100%-6rem)] flex">
          {/* Left Column - Conversation List */}
          <div className="w-96 border-r border-gray-200 flex flex-col">
            {/* Search Bar */}
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search scholars..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Conversation List */}
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-gray-500">No scholars found</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {filteredConversations.map((conv) => (
                    <button
                      key={conv.scholarId}
                      onClick={() => setSelectedScholar(conv.scholarId)}
                      className={`w-full p-4 text-left hover:bg-gray-50 transition-colors ${
                        selectedScholar === conv.scholarId ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {/* Avatar */}
                        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                          {conv.avatarInitials}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <h3 className="font-semibold text-gray-900 truncate">{conv.scholarName}</h3>
                            {conv.unreadCount > 0 && (
                              <span className="ml-2 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                                {conv.unreadCount}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStageColor(conv.academicStage)}`}>
                              {conv.academicStage}
                            </span>
                            <span className="text-xs text-gray-500">{conv.field}</span>
                          </div>
                          <p className="text-sm text-gray-600 truncate mb-1">{conv.lastMessage}</p>
                          <p className="text-xs text-gray-500">{conv.lastMessageTime}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Chat Thread */}
          <div className="flex-1 flex flex-col">
            {selectedConversation ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {selectedConversation.avatarInitials}
                    </div>
                    <div>
                      <h2 className="font-semibold text-gray-900">{selectedConversation.scholarName}</h2>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStageColor(selectedConversation.academicStage)}`}>
                          {selectedConversation.academicStage}
                        </span>
                        <span className="text-sm text-gray-600">{selectedConversation.field}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderRole === 'mentor' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-2xl ${message.senderRole === 'mentor' ? 'order-2' : 'order-1'}`}>
                        {/* Message Bubble */}
                        <div
                          className={`rounded-lg p-4 ${
                            message.senderRole === 'mentor'
                              ? 'bg-blue-600 text-white'
                              : 'bg-white border border-gray-200 text-gray-900'
                          }`}
                        >
                          {/* Tag */}
                          {message.tag && (
                            <div className="mb-2">
                              <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full border ${getTagStyles(message.tag)}`}>
                                {getTagIcon(message.tag)}
                                {message.tag.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                              </span>
                            </div>
                          )}

                          {/* Content */}
                          <p className="text-sm leading-relaxed">{message.content}</p>

                          {/* Attachments */}
                          {message.attachments.length > 0 && (
                            <div className="mt-3 space-y-2">
                              {message.attachments.map((file) => (
                                <div
                                  key={file.id}
                                  className={`flex items-center gap-3 p-3 rounded-lg ${
                                    message.senderRole === 'mentor'
                                      ? 'bg-blue-700'
                                      : 'bg-gray-50 border border-gray-200'
                                  }`}
                                >
                                  <FileText className="w-5 h-5 flex-shrink-0" />
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{file.name}</p>
                                    <p className={`text-xs ${message.senderRole === 'mentor' ? 'text-blue-200' : 'text-gray-500'}`}>
                                      {file.size}
                                    </p>
                                  </div>
                                  <a
                                    href={file.url}
                                    download
                                    className={`p-2 rounded-lg transition-colors ${
                                      message.senderRole === 'mentor'
                                        ? 'hover:bg-blue-800'
                                        : 'hover:bg-gray-100'
                                    }`}
                                  >
                                    <Download className="w-4 h-4" />
                                  </a>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Timestamp */}
                          <p className={`text-xs mt-2 ${message.senderRole === 'mentor' ? 'text-blue-200' : 'text-gray-500'}`}>
                            {formatTimestamp(message.timestamp)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Composer */}
                <div className="p-4 border-t border-gray-200 bg-white">
                  {/* Tag Selector */}
                  <div className="mb-3">
                    <div className="relative inline-block">
                      <button
                        onClick={() => setShowTagDropdown(!showTagDropdown)}
                        className="flex items-center gap-2 px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        {selectedTag ? (
                          <>
                            {getTagIcon(selectedTag)}
                            <span>{selectedTag.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}</span>
                          </>
                        ) : (
                          <>
                            <Filter className="w-4 h-4" />
                            <span>Add Tag (Optional)</span>
                          </>
                        )}
                        <ChevronDown className="w-4 h-4" />
                      </button>

                      {showTagDropdown && (
                        <div className="absolute bottom-full left-0 mb-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-10">
                          <button
                            onClick={() => {
                              setSelectedTag(null);
                              setShowTagDropdown(false);
                            }}
                            className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                          >
                            No Tag
                          </button>
                          <button
                            onClick={() => {
                              setSelectedTag('feedback');
                              setShowTagDropdown(false);
                            }}
                            className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex items-center gap-2"
                          >
                            <FileText className="w-4 h-4 text-blue-600" />
                            Feedback
                          </button>
                          <button
                            onClick={() => {
                              setSelectedTag('reminder');
                              setShowTagDropdown(false);
                            }}
                            className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex items-center gap-2"
                          >
                            <Bell className="w-4 h-4 text-yellow-600" />
                            Reminder
                          </button>
                          <button
                            onClick={() => {
                              setSelectedTag('action-required');
                              setShowTagDropdown(false);
                            }}
                            className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex items-center gap-2"
                          >
                            <Flag className="w-4 h-4 text-red-600" />
                            Action Required
                          </button>
                        </div>
                      )}
                    </div>

                    {selectedTag && (
                      <button
                        onClick={() => setSelectedTag(null)}
                        className="ml-2 text-sm text-gray-500 hover:text-gray-700"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  {/* Attached File Preview */}
                  {attachedFile && (
                    <div className="mb-3 flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <FileText className="w-5 h-5 text-gray-600 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{attachedFile.name}</p>
                        <p className="text-xs text-gray-500">{(attachedFile.size / 1024).toFixed(1)} KB</p>
                      </div>
                      <button
                        onClick={() => setAttachedFile(null)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                      >
                        <X className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  )}

                  {/* Input Area */}
                  <div className="flex items-end gap-2">
                    <div className="flex-1">
                      <textarea
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        placeholder="Type your message..."
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer">
                        <Paperclip className="w-5 h-5 text-gray-600" />
                        <input
                          type="file"
                          onChange={handleFileSelect}
                          accept=".pdf,.doc,.docx"
                          className="hidden"
                        />
                      </label>
                      <button
                        onClick={handleSendMessage}
                        disabled={!messageText.trim() && !attachedFile}
                        className="p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg transition-colors"
                      >
                        <Send className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </div>

                  {/* Info Note */}
                  <div className="mt-3 flex items-start gap-2 text-xs text-gray-500">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <p>Messages and files cannot be deleted after sending. Supported files: PDF, DOC, DOCX (Max 10MB)</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-600 font-medium mb-1">No conversation selected</p>
                  <p className="text-sm text-gray-500">Select a scholar to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </MentorLayout>
  );
}