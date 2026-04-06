import { MenteeLayout } from '@/app/components/MenteeLayout';
import { 
  Video,
  Calendar,
  Clock,
  Users,
  Tag,
  CheckCircle,
  Download,
  User,
  PlayCircle,
  Plus,
  X,
  Loader2,
  AlertCircle,
  BookOpen,
  FileText,
  Award,
  Check
} from 'lucide-react';
import { useState } from 'react';

type WebinarType = 'webinar' | 'workshop' | 'panel';
type WebinarStatus = 'upcoming' | 'live' | 'completed';

interface Speaker {
  id: string;
  name: string;
  title: string;
  institution: string;
  bio: string;
  expertise: string[];
}

interface Resource {
  name: string;
  url: string;
  type: string;
}

interface Webinar {
  id: string;
  title: string;
  type: WebinarType;
  topics: string[];
  date: string;
  time: string;
  timezone: string;
  duration: string;
  hosts: string[];
  description: string;
  fullDescription: string;
  agenda: string[];
  speakers: Speaker[];
  eligibility: string;
  capacity?: number;
  registered?: number;
  status: WebinarStatus;
  meetingLink?: string;
  recordingLink?: string;
  resources?: Resource[];
}

export default function UpcomingWebinarsPage() {
  // State management
  const [registeredWebinars, setRegisteredWebinars] = useState<Set<string>>(new Set(['webinar-2']));
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedWebinar, setSelectedWebinar] = useState<Webinar | null>(null);
  const [registeringWebinar, setRegisteringWebinar] = useState<string | null>(null);
  const [joiningWebinar, setJoiningWebinar] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<string>('all');
  const [filterTopic, setFilterTopic] = useState<string>('all');

  // Mock data - webinars
  const webinars: Webinar[] = [
    {
      id: 'webinar-1',
      title: 'Crafting a Compelling Statement of Purpose',
      type: 'workshop',
      topics: ['SOP', 'PhD Applications', 'Writing'],
      date: '2026-01-28',
      time: '6:00 PM',
      timezone: 'EST',
      duration: '90 minutes',
      hosts: ['Dr. Amit Patel', 'Prof. Sarah Johnson'],
      description: 'Learn how to write statements of purpose that stand out. Cover storytelling techniques, common mistakes, and how to connect your journey to research goals.',
      fullDescription: 'This intensive workshop will guide you through the process of writing a compelling Statement of Purpose for PhD applications. We will cover the essential elements of a strong SOP, including how to craft a narrative that connects your personal background, academic achievements, and future research goals. You\'ll learn strategies for tailoring your statement to different programs and avoiding common pitfalls that weaken applications.',
      agenda: [
        'Introduction: What Makes an SOP Compelling? (15 min)',
        'Structure and Key Components (20 min)',
        'Crafting Your Narrative Arc (25 min)',
        'Common Mistakes to Avoid (15 min)',
        'Live Editing Session (10 min)',
        'Q&A (5 min)'
      ],
      speakers: [
        {
          id: 'speaker-1',
          name: 'Dr. Amit Patel',
          title: 'Senior Advisor',
          institution: 'Bahujan Scholars',
          bio: 'Dr. Patel has reviewed over 500 PhD applications and has helped hundreds of students gain admission to top universities worldwide.',
          expertise: ['Application Strategy', 'SOP Writing', 'Graduate Admissions']
        },
        {
          id: 'speaker-2',
          name: 'Prof. Sarah Johnson',
          title: 'Associate Professor',
          institution: 'Stanford University',
          bio: 'Prof. Johnson serves on the admissions committee for Stanford\'s PhD program in Computer Science and has extensive experience evaluating applications.',
          expertise: ['Computer Science', 'Admissions', 'Research Mentorship']
        }
      ],
      eligibility: 'Open to all mentees',
      capacity: 50,
      registered: 32,
      status: 'upcoming',
      resources: [
        { name: 'SOP Writing Guide.pdf', url: '#', type: 'PDF' },
        { name: 'Sample SOPs.zip', url: '#', type: 'ZIP' },
        { name: 'SOP Checklist.docx', url: '#', type: 'DOCX' }
      ]
    },
    {
      id: 'webinar-2',
      title: 'Funding Opportunities for International Students',
      type: 'webinar',
      topics: ['Funding', 'Scholarships', 'Fellowships'],
      date: '2026-01-26',
      time: '5:00 PM',
      timezone: 'EST',
      duration: '75 minutes',
      hosts: ['Dr. Meera Desai'],
      description: 'Comprehensive overview of funding sources including fellowships, scholarships, and grants specifically available for Bahujan and international students.',
      fullDescription: 'Discover the landscape of funding opportunities available for Bahujan students pursuing graduate education. This session will cover university-specific funding, external fellowships (Ford Foundation, Fulbright, etc.), and strategies for identifying and applying to lesser-known scholarships. Learn how to craft compelling funding applications and maximize your chances of securing financial support.',
      agenda: [
        'Overview of Funding Landscape (15 min)',
        'University-Specific Funding Programs (20 min)',
        'External Fellowships and Scholarships (20 min)',
        'Application Strategies (15 min)',
        'Q&A Session (5 min)'
      ],
      speakers: [
        {
          id: 'speaker-3',
          name: 'Dr. Meera Desai',
          title: 'Funding Specialist',
          institution: 'Bahujan Scholars',
          bio: 'Dr. Desai has helped students secure over $5 million in funding and maintains a comprehensive database of opportunities for underrepresented students.',
          expertise: ['Funding Strategy', 'Fellowship Applications', 'Grant Writing']
        }
      ],
      eligibility: 'Open to all mentees',
      capacity: 100,
      registered: 78,
      status: 'upcoming',
      resources: [
        { name: 'Funding Opportunities Database.xlsx', url: '#', type: 'XLSX' },
        { name: 'Fellowship Application Guide.pdf', url: '#', type: 'PDF' }
      ]
    },
    {
      id: 'webinar-3',
      title: 'PhD Interview Preparation Masterclass',
      type: 'workshop',
      topics: ['Interviews', 'PhD Applications', 'Communication'],
      date: '2026-01-25',
      time: '4:00 PM',
      timezone: 'EST',
      duration: '60 minutes',
      hosts: ['Prof. David Chen'],
      description: 'Master the art of PhD interviews. Practice responding to common questions, learn how to discuss your research interests confidently.',
      fullDescription: 'Prepare for PhD interviews with confidence. This masterclass covers common interview formats, typical questions, and strategies for articulating your research interests and fit with programs. We\'ll conduct mock interviews and provide real-time feedback to help you refine your communication skills.',
      agenda: [
        'Interview Formats and What to Expect (10 min)',
        'Common Questions and How to Answer (20 min)',
        'Mock Interview Session (20 min)',
        'Tips and Best Practices (5 min)',
        'Q&A (5 min)'
      ],
      speakers: [
        {
          id: 'speaker-4',
          name: 'Prof. David Chen',
          title: 'Professor of Engineering',
          institution: 'UC Berkeley',
          bio: 'Prof. Chen has conducted over 200 PhD admission interviews and currently serves as the graduate admissions chair for his department.',
          expertise: ['Interview Coaching', 'Graduate Admissions', 'Engineering Education']
        }
      ],
      eligibility: 'Mentees who have submitted applications',
      status: 'live',
      meetingLink: 'https://zoom.us/j/meeting123',
      capacity: 30,
      registered: 24
    },
    {
      id: 'webinar-4',
      title: 'Research Skills for PhD Success',
      type: 'panel',
      topics: ['Research', 'PhD Applications', 'Academic Skills'],
      date: '2026-02-05',
      time: '7:00 PM',
      timezone: 'EST',
      duration: '90 minutes',
      hosts: ['Dr. Priya Sharma', 'Dr. James Wilson', 'Dr. Lakshmi Iyer'],
      description: 'Panel discussion with current PhD students and recent graduates on developing research skills, finding your niche, and thriving in grad school.',
      fullDescription: 'Join a panel of successful PhD students and recent graduates as they share insights on developing essential research skills. Learn about literature review strategies, formulating research questions, working with advisors, and balancing coursework with research. This interactive session includes plenty of time for your questions.',
      agenda: [
        'Panelist Introductions (10 min)',
        'Developing Research Skills (25 min)',
        'Working with Your Advisor (20 min)',
        'Work-Life Balance in PhD (15 min)',
        'Open Q&A (20 min)'
      ],
      speakers: [
        {
          id: 'speaker-5',
          name: 'Dr. Priya Sharma',
          title: 'Postdoctoral Researcher',
          institution: 'MIT',
          bio: 'Dr. Sharma recently completed her PhD in Computer Science and is now a postdoc working on AI ethics and fairness.',
          expertise: ['Computer Science', 'Research Methodology', 'AI Ethics']
        },
        {
          id: 'speaker-6',
          name: 'Dr. James Wilson',
          title: 'PhD Candidate',
          institution: 'Stanford University',
          bio: 'James is completing his PhD in Mechanical Engineering with a focus on robotics and has published 8 peer-reviewed papers.',
          expertise: ['Robotics', 'Research Publication', 'Technical Writing']
        },
        {
          id: 'speaker-7',
          name: 'Dr. Lakshmi Iyer',
          title: 'Assistant Professor',
          institution: 'Cornell University',
          bio: 'Dr. Iyer is a faculty member who recently completed her PhD and now mentors graduate students in her lab.',
          expertise: ['Bioengineering', 'Mentorship', 'Academic Career']
        }
      ],
      eligibility: 'Open to all mentees',
      capacity: 75,
      registered: 45,
      status: 'upcoming'
    },
    {
      id: 'webinar-5',
      title: 'Building Your Academic Network',
      type: 'webinar',
      topics: ['Networking', 'Professional Development', 'Career'],
      date: '2026-02-12',
      time: '6:30 PM',
      timezone: 'EST',
      duration: '60 minutes',
      hosts: ['Dr. Anjali Mehta'],
      description: 'Learn strategies for building meaningful academic connections, reaching out to faculty, and leveraging conferences to expand your network.',
      fullDescription: 'Networking is crucial for academic success. This webinar will teach you how to build authentic professional relationships, reach out to faculty effectively, and make the most of conferences and academic events. We\'ll cover email templates, networking etiquette, and strategies for maintaining long-term connections.',
      agenda: [
        'Why Academic Networking Matters (10 min)',
        'How to Reach Out to Faculty (15 min)',
        'Conference Networking Strategies (15 min)',
        'Using LinkedIn and Academic Social Media (10 min)',
        'Q&A (10 min)'
      ],
      speakers: [
        {
          id: 'speaker-8',
          name: 'Dr. Anjali Mehta',
          title: 'Career Development Advisor',
          institution: 'Bahujan Scholars',
          bio: 'Dr. Mehta specializes in career development for graduate students and has coached hundreds of students on professional networking.',
          expertise: ['Career Development', 'Networking', 'Professional Skills']
        }
      ],
      eligibility: 'Open to all mentees',
      capacity: 60,
      registered: 28,
      status: 'upcoming'
    }
  ];

  // Filter webinars
  const filteredWebinars = webinars.filter(webinar => {
    const matchesType = filterType === 'all' || webinar.type === filterType;
    const matchesTopic = filterTopic === 'all' || webinar.topics.some(t => t.toLowerCase().includes(filterTopic.toLowerCase()));
    const notCompleted = webinar.status !== 'completed';
    return matchesType && matchesTopic && notCompleted;
  });

  // Get unique topics
  const allTopics = Array.from(new Set(webinars.flatMap(w => w.topics)));

  // Handle registration
  const handleRegister = async (webinarId: string) => {
    setRegisteringWebinar(webinarId);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRegisteredWebinars(prev => new Set([...prev, webinarId]));
    setRegisteringWebinar(null);
  };

  // Handle joining live session
  const handleJoinLive = async (webinar: Webinar) => {
    setJoiningWebinar(webinar.id);
    await new Promise(resolve => setTimeout(resolve, 800));
    if (webinar.meetingLink) {
      window.open(webinar.meetingLink, '_blank');
    }
    setJoiningWebinar(null);
  };

  // Handle view details
  const handleViewDetails = (webinar: Webinar) => {
    setSelectedWebinar(webinar);
    setShowDetailModal(true);
  };

  // Handle add to calendar
  const handleAddToCalendar = (webinar: Webinar) => {
    const event = {
      title: webinar.title,
      description: webinar.description,
      location: 'Online',
      start: `${webinar.date} ${webinar.time}`,
      duration: webinar.duration
    };
    
    console.log('Adding to calendar:', event);
    // In production, this would trigger actual calendar export
  };

  // Handle download resource
  const handleDownloadResource = (resource: Resource) => {
    const link = document.createElement('a');
    link.href = resource.url;
    link.download = resource.name;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Get type badge styling
  const getTypeBadge = (type: WebinarType) => {
    const styles = {
      'webinar': 'bg-purple-100 text-purple-800',
      'workshop': 'bg-blue-100 text-blue-800',
      'panel': 'bg-green-100 text-green-800'
    };

    const labels = {
      'webinar': 'Group Webinar',
      'workshop': 'Workshop',
      'panel': 'Panel Discussion'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[type]}`}>
        {labels[type]}
      </span>
    );
  };

  // Check if webinar is registered
  const isRegistered = (webinarId: string) => registeredWebinars.has(webinarId);

  // Check if registration is full
  const isRegistrationFull = (webinar: Webinar) => {
    if (!webinar.capacity || !webinar.registered) return false;
    return webinar.registered >= webinar.capacity;
  };

  return (
    <MenteeLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Upcoming Webinars</h1>
          <p className="text-gray-600">
            Live group learning sessions hosted by mentors and experts
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Tag className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Filter Webinars</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Session Type
              </label>
              <select
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="webinar">Group Webinars</option>
                <option value="workshop">Workshops</option>
                <option value="panel">Panel Discussions</option>
              </select>
            </div>

            {/* Topic Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Topic
              </label>
              <select
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                value={filterTopic}
                onChange={(e) => setFilterTopic(e.target.value)}
              >
                <option value="all">All Topics</option>
                {allTopics.map(topic => (
                  <option key={topic} value={topic}>{topic}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Clear Filters */}
          {(filterType !== 'all' || filterTopic !== 'all') && (
            <button
              onClick={() => {
                setFilterType('all');
                setFilterTopic('all');
              }}
              className="mt-4 text-sm text-purple-700 hover:text-purple-900 font-medium flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              Clear Filters
            </button>
          )}
        </div>

        {/* Webinars List */}
        {filteredWebinars.length > 0 ? (
          <div className="space-y-4">
            {filteredWebinars.map((webinar) => {
              const registered = isRegistered(webinar.id);
              const isFull = isRegistrationFull(webinar);
              const isLive = webinar.status === 'live';
              const isRegistering = registeringWebinar === webinar.id;
              const isJoining = joiningWebinar === webinar.id;

              return (
                <div
                  key={webinar.id}
                  className={`bg-white rounded-xl border-2 p-6 transition-all hover:shadow-lg ${
                    isLive
                      ? 'border-green-300 bg-green-50/30'
                      : registered
                      ? 'border-purple-200'
                      : 'border-gray-200'
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        {getTypeBadge(webinar.type)}
                        
                        {isLive && (
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 flex items-center gap-1.5 animate-pulse">
                            <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                            LIVE NOW
                          </span>
                        )}

                        {registered && !isLive && (
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 flex items-center gap-1.5">
                            <CheckCircle className="w-3.5 h-3.5" />
                            Registered
                          </span>
                        )}

                        {isFull && !registered && (
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-800">
                            Almost Full
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-2">{webinar.title}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{webinar.description}</p>

                      {/* Topics */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {webinar.topics.map((topic, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium flex items-center gap-1"
                          >
                            <Tag className="w-3 h-3" />
                            {topic}
                          </span>
                        ))}
                      </div>

                      {/* Meta Information */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span>
                            {new Date(webinar.date).toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span>{webinar.time} {webinar.timezone} • {webinar.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="truncate">{webinar.hosts.join(', ')}</span>
                        </div>
                        {webinar.capacity && (
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span>
                              {webinar.registered}/{webinar.capacity} registered
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Eligibility */}
                      <div className="mt-3 flex items-center gap-2 text-sm">
                        <AlertCircle className="w-4 h-4 text-blue-600" />
                        <span className="text-blue-800 font-medium">{webinar.eligibility}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    {/* Join Live or Register */}
                    {isLive && registered ? (
                      <button
                        onClick={() => handleJoinLive(webinar)}
                        disabled={isJoining}
                        className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2 disabled:opacity-50"
                      >
                        {isJoining ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Joining...
                          </>
                        ) : (
                          <>
                            <Video className="w-4 h-4" />
                            Join Live
                          </>
                        )}
                      </button>
                    ) : !registered ? (
                      <button
                        onClick={() => handleRegister(webinar.id)}
                        disabled={isRegistering || isFull}
                        className={`px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                          isFull
                            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            : 'bg-purple-900 text-white hover:bg-purple-800'
                        }`}
                      >
                        {isRegistering ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Registering...
                          </>
                        ) : isFull ? (
                          'Registration Full'
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            Register
                          </>
                        )}
                      </button>
                    ) : null}

                    {/* View Details */}
                    <button
                      onClick={() => handleViewDetails(webinar)}
                      className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2"
                    >
                      <BookOpen className="w-4 h-4" />
                      View Details
                    </button>

                    {/* Add to Calendar */}
                    {!isLive && (
                      <button
                        onClick={() => handleAddToCalendar(webinar)}
                        className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2"
                      >
                        <Calendar className="w-4 h-4" />
                        Add to Calendar
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No Webinars Found
              </h3>
              <p className="text-gray-600 mb-6">
                {filterType !== 'all' || filterTopic !== 'all'
                  ? 'Try adjusting your filters to see more webinars.'
                  : 'No upcoming webinars scheduled at the moment. Check back soon for new sessions!'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Webinar Detail Modal */}
      {showDetailModal && selectedWebinar && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-3xl w-full p-6 my-8 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-3">
                  {getTypeBadge(selectedWebinar.type)}
                  {selectedWebinar.status === 'live' && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 flex items-center gap-1.5">
                      <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                      LIVE NOW
                    </span>
                  )}
                  {isRegistered(selectedWebinar.id) && selectedWebinar.status !== 'live' && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Registered
                    </span>
                  )}
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedWebinar.title}</h2>
                
                {/* Date & Time */}
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>
                      {new Date(selectedWebinar.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{selectedWebinar.time} {selectedWebinar.timezone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>Duration: {selectedWebinar.duration}</span>
                  </div>
                </div>

                {/* Topics */}
                <div className="flex flex-wrap gap-2">
                  {selectedWebinar.topics.map((topic, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setShowDetailModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1 flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Full Description */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">About This Session</h3>
              <p className="text-gray-700 leading-relaxed">{selectedWebinar.fullDescription}</p>
            </div>

            {/* Agenda */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-600" />
                Session Agenda
              </h3>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <ul className="space-y-2">
                  {selectedWebinar.agenda.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                      <span className="w-6 h-6 bg-purple-100 text-purple-800 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-semibold">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Speakers */}
            {selectedWebinar.speakers.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-600" />
                  Speaker{selectedWebinar.speakers.length > 1 ? 's' : ''}
                </h3>
                <div className="space-y-4">
                  {selectedWebinar.speakers.map((speaker) => (
                    <div key={speaker.id} className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-100 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                          {speaker.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{speaker.name}</h4>
                          <p className="text-sm text-gray-600 mb-2">
                            {speaker.title} • {speaker.institution}
                          </p>
                          <p className="text-sm text-gray-700 mb-2">{speaker.bio}</p>
                          <div className="flex flex-wrap gap-1.5">
                            {speaker.expertise.map((exp, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 bg-white text-purple-700 rounded text-xs font-medium"
                              >
                                {exp}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Resources */}
            {selectedWebinar.resources && selectedWebinar.resources.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-600" />
                  Resources
                </h3>
                <div className="space-y-2">
                  {selectedWebinar.resources.map((resource, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <FileText className="w-5 h-5 text-purple-600" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 text-sm truncate">{resource.name}</p>
                          <p className="text-xs text-gray-500">{resource.type}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDownloadResource(resource)}
                        className="ml-3 px-3 py-1.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors text-sm font-medium flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Eligibility & Capacity */}
            <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm font-medium text-blue-900 mb-1">Eligibility</p>
                <p className="text-sm text-blue-800">{selectedWebinar.eligibility}</p>
              </div>
              {selectedWebinar.capacity && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <p className="text-sm font-medium text-purple-900 mb-1">Capacity</p>
                  <p className="text-sm text-purple-800">
                    {selectedWebinar.registered}/{selectedWebinar.capacity} registered
                    {isRegistrationFull(selectedWebinar) && ' (Almost Full!)'}
                  </p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
              {selectedWebinar.status === 'live' && isRegistered(selectedWebinar.id) ? (
                <button
                  onClick={() => handleJoinLive(selectedWebinar)}
                  disabled={joiningWebinar === selectedWebinar.id}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  {joiningWebinar === selectedWebinar.id ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Joining...
                    </>
                  ) : (
                    <>
                      <Video className="w-5 h-5" />
                      Join Live Session
                    </>
                  )}
                </button>
              ) : !isRegistered(selectedWebinar.id) && selectedWebinar.status !== 'live' ? (
                <button
                  onClick={() => {
                    handleRegister(selectedWebinar.id);
                  }}
                  disabled={registeringWebinar === selectedWebinar.id || isRegistrationFull(selectedWebinar)}
                  className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                    isRegistrationFull(selectedWebinar)
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : 'bg-purple-900 text-white hover:bg-purple-800'
                  }`}
                >
                  {registeringWebinar === selectedWebinar.id ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Registering...
                    </>
                  ) : isRegistrationFull(selectedWebinar) ? (
                    'Registration Full'
                  ) : (
                    <>
                      <Plus className="w-5 h-5" />
                      Register for This Webinar
                    </>
                  )}
                </button>
              ) : null}

              <button
                onClick={() => handleAddToCalendar(selectedWebinar)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Add to Calendar
              </button>

              <button
                onClick={() => setShowDetailModal(false)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </MenteeLayout>
  );
}
