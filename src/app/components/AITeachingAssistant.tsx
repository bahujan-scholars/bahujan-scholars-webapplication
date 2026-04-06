import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2, BookOpen } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const KNOWLEDGE_BASE = {
  // Application & Eligibility
  'how to apply': {
    response: `To apply for the mentorship program:\n\n1. **Community Member** → Sign up first to access resources\n2. **Scholar Application** → Click "Apply for Mentorship" in your dashboard\n3. **Submit Required Info**: Academic background, research interests, goals\n4. **Review Process**: 2-3 weeks for admin review\n5. **Matching**: Once approved, you'll be matched with a mentor\n\nWould you like to know about eligibility criteria or the matching process?`,
    followUps: ['What are the eligibility criteria?', 'How does mentor matching work?', 'How long does approval take?']
  },
  'eligibility': {
    response: `**Eligibility for Scholar Program:**\n\n✓ Belong to Bahujan communities (SC, ST, OBC, minorities)\n✓ Undergraduate seniors or recent graduates\n✓ Aspiring to pursue graduate education (Masters/PhD)\n✓ Strong academic record and research interest\n✓ Commitment to community engagement\n\n**No cost** - all mentorship is completely free!\n\nReady to apply?`,
    followUps: ['How do I apply?', 'What documents do I need?', 'Is there an age limit?']
  },
  'documents needed': {
    response: `**Required Documents for Scholar Application:**\n\n📄 Academic transcripts (unofficial okay)\n📄 Statement of Purpose (500-1000 words)\n📄 CV/Resume\n📄 One recommendation letter (optional but recommended)\n📄 Research interests description\n\nYou can save your application as a draft and complete it over multiple sessions!`,
    followUps: ['How to write a good SOP?', 'Can I apply without transcripts?', 'Who should write my recommendation?']
  },

  // Mentorship Programs
  'one-to-one mentoring': {
    response: `**One-to-One Mentoring Program:**\n\n👥 Personalized 1:1 mentor-mentee matching\n📅 Regular monthly meetings (at minimum)\n🎯 Customized guidance for your goals\n📝 Progress tracking & milestone setting\n💬 Direct messaging with your mentor\n\n**What you get:**\n• PhD/Masters application guidance\n• Research proposal feedback\n• SOP & CV reviews\n• Career planning\n• Academic networking advice\n\nInterested in learning about group mentoring too?`,
    followUps: ['Tell me about group mentoring', 'How are mentors matched?', 'How long is the mentorship?']
  },
  'group mentoring': {
    response: `**Group Mentoring Program (Monthly Webinars):**\n\n📺 Live monthly webinars with expert scholars\n👥 Cohort-based learning with peers\n🎥 Access to all past session recordings\n💡 Topics: Applications, Research, Fellowships, Academic Life\n🤝 Community building & networking\n\n**Recent Topics:**\n• Mastering the PhD Application Process\n• Writing Compelling Research Proposals\n• Fellowship Application Strategies\n• Building Your Academic Network\n\nAll sessions recorded and available to members!`,
    followUps: ['How do I join a webinar?', 'Can I access past recordings?', 'What\'s the schedule?']
  },
  'difference between programs': {
    response: `**One-to-One vs Group Mentoring:**\n\n**One-to-One (For Scholars):**\n• Requires application & approval\n• Personal mentor match\n• Private 1:1 sessions\n• Customized to YOUR goals\n• Progress tracking\n\n**Group Mentoring (For All Members):**\n• Open to all community members\n• Monthly webinars\n• Learn with peers\n• General topics\n• No application needed\n\nYou can participate in BOTH! Scholars get access to everything.`,
    followUps: ['How do I become a Scholar?', 'When are group sessions?', 'Can I do both programs?']
  },

  // Mentor Matching
  'how matching works': {
    response: `**AI-Powered Mentor Matching Process:**\n\n🤖 Our system uses smart algorithms to match you based on:\n\n✓ Research interests & academic field\n✓ Geographic preferences\n✓ Career goals (PhD, Masters, industry)\n✓ Language preferences\n✓ Mentor availability & capacity\n\n**Timeline:**\n• Application submitted → 2-3 weeks review\n• Approval → Matching algorithm runs\n• Match found → Both parties notified\n• Introduction call → Start mentorship!\n\nYou can request a re-match if needed within first month.`,
    followUps: ['Can I choose my mentor?', 'What if we don\'t match well?', 'How long to get matched?']
  },

  // Resources & Opportunities
  'resources available': {
    response: `**Available Resources:**\n\n📚 **Articles & Guides:**\n• PhD application guides\n• SOP writing templates\n• Research proposal frameworks\n• Academic CV examples\n\n🎥 **Video Content:**\n• Webinar recordings\n• Workshop sessions\n• Success stories\n\n📋 **Templates:**\n• Statement of Purpose templates\n• Email templates for contacting professors\n• Research proposal outlines\n\n🎯 **Opportunities Database:**\n• Fellowships & scholarships\n• PhD positions globally\n• Summer research programs\n• Conference opportunities\n\nAll resources are curated specifically for Bahujan scholars!`,
    followUps: ['Show me PhD resources', 'Where are fellowship opportunities?', 'How do I access templates?']
  },
  'opportunities': {
    response: `**Opportunities Database Features:**\n\n🔍 **Smart Search & Filters:**\n• Filter by country, field, deadline\n• Fellowship vs PhD vs Postdoc\n• Funding status\n\n✨ **AI-Powered Recommendations:**\n• Personalized opportunities based on your profile\n• Deadline alerts\n• Match scores\n\n📊 **Opportunity Types:**\n• PhD positions with funding\n• Master's scholarships\n• Research fellowships\n• Summer programs\n• Postdoc positions\n\n💾 **Save & Track:**\n• Bookmark opportunities\n• Set deadline reminders\n• Track application status\n\nNew opportunities added weekly!`,
    followUps: ['How do I get recommendations?', 'Can I save opportunities?', 'Show me PhD opportunities']
  },

  // Scholar Directory
  'scholar directory': {
    response: `**Scholar Directory:**\n\n🌍 Connect with Bahujan scholars worldwide!\n\n**Find scholars by:**\n• Research field\n• Current university\n• Country/location\n• Academic stage (PhD, Masters, etc.)\n\n**Features:**\n• View academic profiles\n• See research interests\n• Connect for peer support\n• Learn from their journeys\n\n**Privacy:** You control what information is visible in your profile.\n\nBuilding a strong community network is key to success!`,
    followUps: ['How do I update my profile?', 'Can I message other scholars?', 'Who can see my profile?']
  },

  // Technical Questions
  'community member vs scholar': {
    response: `**Community Member vs Scholar Status:**\n\n**Community Member (Free):**\n✓ Access to events & webinars\n✓ View group mentoring recordings\n✓ Browse resources & articles\n✓ Access opportunities database\n✓ View scholar directory\n✗ No 1:1 mentor\n✗ Cannot apply for some opportunities\n\n**Scholar (Approved Mentee - Free):**\n✓ Everything above PLUS:\n✓ Personal 1:1 mentor match\n✓ Private mentorship sessions\n✓ Progress tracking tools\n✓ Priority opportunity recommendations\n✓ Direct mentor messaging\n✓ Upload documents for review\n\n**To become a Scholar:** Apply through "Apply for Mentorship"`,
    followUps: ['How do I apply to be a Scholar?', 'How long does approval take?', 'What are the requirements?']
  },
  'application timeline': {
    response: `**Application & Matching Timeline:**\n\n📝 **Week 0:** Submit Scholar application\n⏱️ **Weeks 1-2:** Admin review & evaluation\n✅ **Week 2-3:** Approval decision sent via email\n🤖 **Week 3-4:** AI matching algorithm runs\n👥 **Week 4-5:** Mentor match & introductions\n📞 **Week 5:** First mentorship session!\n\n**Tips for faster processing:**\n• Complete all required fields\n• Upload supporting documents\n• Write a detailed SOP\n• Respond promptly to admin emails\n\nYou can check your application status anytime in your dashboard!`,
    followUps: ['What if my application is rejected?', 'Can I reapply?', 'How do I check status?']
  },

  // Program Logistics
  'session frequency': {
    response: `**Mentorship Session Guidelines:**\n\n**One-to-One Mentoring:**\n• Minimum: 1 session per month\n• Typical: 2-3 sessions per month\n• Duration: 45-60 minutes each\n• Scheduled by mutual agreement\n• Via Zoom (integrated in platform)\n\n**Group Mentoring Webinars:**\n• 1 webinar per month\n• 60-90 minutes\n• Last Saturday of each month\n• Recordings available next day\n\n**Flexibility:** Mentors and mentees set their own schedule. Platform provides scheduling tools!`,
    followUps: ['Can I schedule more sessions?', 'What if I miss a session?', 'How do I reschedule?']
  },
  'cost': {
    response: `**Program Cost: 100% FREE! 🎉**\n\nBahujan Scholars is a nonprofit platform.\n\n**Everything included at no cost:**\n✓ Mentor matching\n✓ All mentorship sessions\n✓ Group webinars\n✓ Resources & templates\n✓ Opportunities database\n✓ Platform access\n✓ Progress tracking tools\n\n**Our mission:** Make quality mentorship accessible to all Bahujan students pursuing graduate education.\n\n**How we sustain:** Grants, donations, and volunteer mentors who believe in our cause.`,
    followUps: ['How can I support the platform?', 'Can I become a mentor?', 'Who funds this?']
  },

  // Mentor Information
  'become a mentor': {
    response: `**Become a Mentor!**\n\n**Who can mentor:**\n✓ PhD students (2nd year+)\n✓ Postdocs\n✓ Faculty members\n✓ Industry professionals with graduate degrees\n✓ Passionate about supporting Bahujan students\n\n**Commitment:**\n• 1-2 hours per month minimum\n• 1-2 mentees typically\n• 6-month minimum commitment\n\n**Apply:** Contact us at mentors@bahujanscholars.org\n\n**Benefits:**\n• Give back to community\n• Develop mentoring skills\n• Join mentor community\n• Recognition & certificate\n\nWe especially welcome Bahujan mentors as role models!`,
    followUps: ['What support do mentors get?', 'How much time commitment?', 'Can I mentor remotely?']
  },

  // Default fallback
  'default': {
    response: `I'm here to help! I can answer questions about:\n\n• 📝 Application process & eligibility\n• 👥 Mentorship programs (1:1 & group)\n• 🎯 Resources & opportunities\n• 🤝 Mentor matching\n• 📚 Scholar directory\n• ⚙️ Platform features\n\nTry asking: "How do I apply?" or "What's the difference between programs?"`,
    followUps: ['How do I apply?', 'Tell me about mentorship programs', 'What resources are available?']
  }
};

const QUICK_QUESTIONS = [
  'How do I apply?',
  'What are the eligibility criteria?',
  'Tell me about one-to-one mentoring',
  'Tell me about group mentoring',
  'What resources are available?',
  'Is there any cost?',
  'How does mentor matching work?',
  'Community member vs scholar'
];

export function AITeachingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI Teaching Assistant. 👋\n\nI can help you with questions about:\n• Applying to the mentorship program\n• Understanding our programs\n• Finding resources & opportunities\n• Platform features\n\nHow can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const findBestMatch = (query: string): { response: string; followUps: string[] } => {
    const lowerQuery = query.toLowerCase();
    
    // Direct keyword matching
    for (const [key, value] of Object.entries(KNOWLEDGE_BASE)) {
      if (lowerQuery.includes(key.toLowerCase())) {
        return value;
      }
    }

    // Pattern matching
    if (lowerQuery.includes('apply') || lowerQuery.includes('application')) {
      return KNOWLEDGE_BASE['how to apply'];
    }
    if (lowerQuery.includes('eligible') || lowerQuery.includes('requirement') || lowerQuery.includes('qualify')) {
      return KNOWLEDGE_BASE['eligibility'];
    }
    if (lowerQuery.includes('document') || lowerQuery.includes('upload') || lowerQuery.includes('submit')) {
      return KNOWLEDGE_BASE['documents needed'];
    }
    if (lowerQuery.includes('1:1') || lowerQuery.includes('one to one') || lowerQuery.includes('one-to-one') || lowerQuery.includes('personal mentor')) {
      return KNOWLEDGE_BASE['one-to-one mentoring'];
    }
    if (lowerQuery.includes('group') || lowerQuery.includes('webinar') || lowerQuery.includes('cohort')) {
      return KNOWLEDGE_BASE['group mentoring'];
    }
    if (lowerQuery.includes('match') || lowerQuery.includes('pairing') || lowerQuery.includes('assign')) {
      return KNOWLEDGE_BASE['how matching works'];
    }
    if (lowerQuery.includes('resource') || lowerQuery.includes('material') || lowerQuery.includes('guide')) {
      return KNOWLEDGE_BASE['resources available'];
    }
    if (lowerQuery.includes('opportunit') || lowerQuery.includes('fellowship') || lowerQuery.includes('scholarship')) {
      return KNOWLEDGE_BASE['opportunities'];
    }
    if (lowerQuery.includes('directory') || lowerQuery.includes('other scholar') || lowerQuery.includes('connect')) {
      return KNOWLEDGE_BASE['scholar directory'];
    }
    if (lowerQuery.includes('difference') || lowerQuery.includes('member vs') || lowerQuery.includes('scholar status')) {
      return KNOWLEDGE_BASE['community member vs scholar'];
    }
    if (lowerQuery.includes('timeline') || lowerQuery.includes('how long') || lowerQuery.includes('wait')) {
      return KNOWLEDGE_BASE['application timeline'];
    }
    if (lowerQuery.includes('session') || lowerQuery.includes('meeting') || lowerQuery.includes('how often')) {
      return KNOWLEDGE_BASE['session frequency'];
    }
    if (lowerQuery.includes('cost') || lowerQuery.includes('price') || lowerQuery.includes('fee') || lowerQuery.includes('pay')) {
      return KNOWLEDGE_BASE['cost'];
    }
    if (lowerQuery.includes('mentor') && (lowerQuery.includes('become') || lowerQuery.includes('join') || lowerQuery.includes('volunteer'))) {
      return KNOWLEDGE_BASE['become a mentor'];
    }

    return KNOWLEDGE_BASE['default'];
  };

  const handleSendMessage = async (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI processing delay
    setTimeout(() => {
      const { response, followUps } = findBestMatch(messageText);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);

      // Add follow-up suggestions as a separate message
      if (followUps && followUps.length > 0) {
        setTimeout(() => {
          const followUpMessage: Message = {
            id: (Date.now() + 2).toString(),
            text: '__FOLLOWUPS__' + JSON.stringify(followUps),
            sender: 'bot',
            timestamp: new Date()
          };
          setMessages(prev => [...prev, followUpMessage]);
          setIsTyping(false);
        }, 500);
      } else {
        setIsTyping(false);
      }
    }, 1000);
  };

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 group"
          aria-label="Open AI Assistant"
        >
          <Sparkles className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg">AI Teaching Assistant</h3>
                <p className="text-xs text-blue-100 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  Online 24/7
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => {
              // Check if this is a follow-up suggestions message
              if (message.text.startsWith('__FOLLOWUPS__')) {
                const followUps = JSON.parse(message.text.replace('__FOLLOWUPS__', ''));
                return (
                  <div key={message.id} className="flex justify-start">
                    <div className="max-w-[85%] space-y-2">
                      <p className="text-xs text-gray-500 ml-1">Suggested questions:</p>
                      {followUps.map((q: string, idx: number) => (
                        <button
                          key={idx}
                          onClick={() => handleQuickQuestion(q)}
                          className="block w-full text-left px-4 py-2 bg-white border border-blue-200 text-blue-700 rounded-lg text-sm hover:bg-blue-50 hover:border-blue-300 transition-colors"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                        : 'bg-white border border-gray-200 text-gray-800'
                    }`}
                  >
                    {message.sender === 'bot' && (
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-purple-600" />
                        <span className="text-xs font-semibold text-purple-600">AI Assistant</span>
                      </div>
                    )}
                    <p className="text-sm whitespace-pre-line leading-relaxed">{message.text}</p>
                    <p className={`text-xs mt-2 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 text-purple-600 animate-spin" />
                    <span className="text-sm text-gray-600">AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="px-4 py-3 bg-white border-t border-gray-200 overflow-x-auto">
              <p className="text-xs font-semibold text-gray-700 mb-2">Quick questions:</p>
              <div className="flex gap-2 flex-wrap">
                {QUICK_QUESTIONS.slice(0, 4).map((question, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickQuestion(question)}
                    className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-medium transition-colors whitespace-nowrap"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim()}
                className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed text-white rounded-xl transition-all flex items-center justify-center"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              AI responses are based on platform information
            </p>
          </div>
        </div>
      )}
    </>
  );
}
