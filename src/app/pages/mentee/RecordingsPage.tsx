import { MenteeLayout } from '@/app/components/MenteeLayout';
import { 
  PlayCircle,
  Download,
  Search,
  Filter,
  Calendar,
  Clock,
  User,
  Tag,
  Lock,
  Eye,
  BookOpen,
  Bookmark,
  X,
  Play,
  Pause,
  Volume2,
  Maximize,
  SkipBack,
  SkipForward,
  Loader2,
  CheckCircle,
  AlertCircle,
  FileText,
  Heart,
  Star,
  VolumeX
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

type SessionType = 'webinar' | 'workshop' | 'panel';
type RecordingStatus = 'available' | 'processing' | 'restricted';

interface Resource {
  name: string;
  url: string;
  type: string;
}

interface Recording {
  id: string;
  title: string;
  type: SessionType;
  topics: string[];
  date: string;
  duration: string;
  facilitators: string[];
  summary: string;
  fullDescription: string;
  status: RecordingStatus;
  videoUrl?: string;
  watchProgress?: number; // percentage
  resources?: Resource[];
  keyTakeaways?: string[];
  restrictionReason?: string;
}

export default function RecordingsPage() {
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterTopic, setFilterTopic] = useState<string>('all');
  const [filterDate, setFilterDate] = useState<string>('all');
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedRecording, setSelectedRecording] = useState<Recording | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const [savedRecordings, setSavedRecordings] = useState<Set<string>>(new Set(['rec-2']));
  const [downloadingResource, setDownloadingResource] = useState<string | null>(null);

  // Mock data - recordings
  const recordings: Recording[] = [
    {
      id: 'rec-1',
      title: 'Crafting a Compelling Statement of Purpose',
      type: 'workshop',
      topics: ['SOP', 'PhD Applications', 'Writing'],
      date: '2026-01-20',
      duration: '1h 32m',
      facilitators: ['Dr. Amit Patel', 'Prof. Sarah Johnson'],
      summary: 'Comprehensive workshop on writing statements of purpose that stand out. Covered storytelling techniques and common mistakes.',
      fullDescription: 'This intensive workshop guided participants through the process of writing a compelling Statement of Purpose for PhD applications. We covered the essential elements of a strong SOP, including how to craft a narrative that connects your personal background, academic achievements, and future research goals.',
      status: 'available',
      videoUrl: 'https://example.com/video1.mp4',
      watchProgress: 65,
      keyTakeaways: [
        'Connect personal journey to research goals authentically',
        'Tailor each SOP to the specific program and faculty',
        'Avoid common pitfalls: clichés, generic statements, and excessive length',
        'Show, don\'t tell - use concrete examples and achievements',
        'Have multiple reviewers from different backgrounds'
      ],
      resources: [
        { name: 'SOP Writing Guide.pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', type: 'PDF' },
        { name: 'Sample SOPs.zip', url: 'https://github.com/gitbrent/pptxgenjs/raw/master/demos/demo.zip', type: 'ZIP' },
        { name: 'SOP Checklist.docx', url: 'https://file-examples.com/wp-content/storage/2017/02/file-sample_100kB.docx', type: 'DOCX' },
        { name: 'Workshop Slides.pptx', url: 'https://scholar.harvard.edu/files/torman_personal/files/samplepptx.pptx', type: 'PPTX' }
      ]
    },
    {
      id: 'rec-2',
      title: 'Funding Opportunities for International Students',
      type: 'webinar',
      topics: ['Funding', 'Scholarships', 'Fellowships'],
      date: '2026-01-15',
      duration: '1h 15m',
      facilitators: ['Dr. Meera Desai'],
      summary: 'Comprehensive overview of funding sources including fellowships, scholarships, and grants for Bahujan students.',
      fullDescription: 'Discover the landscape of funding opportunities available for Bahujan students pursuing graduate education. This session covered university-specific funding, external fellowships (Ford Foundation, Fulbright, etc.), and strategies for identifying and applying to lesser-known scholarships.',
      status: 'available',
      videoUrl: 'https://example.com/video2.mp4',
      watchProgress: 100,
      keyTakeaways: [
        'Start funding search 12-18 months before application deadlines',
        'Focus on both university-specific and external funding sources',
        'Many fellowships are specifically designed for underrepresented groups',
        'Strong personal statement is crucial for funding applications',
        'Apply to multiple sources to maximize chances'
      ],
      resources: [
        { name: 'Funding Opportunities Database.xlsx', url: '#', type: 'XLSX' },
        { name: 'Fellowship Application Guide.pdf', url: '#', type: 'PDF' },
        { name: 'Budget Planning Template.xlsx', url: '#', type: 'XLSX' }
      ]
    },
    {
      id: 'rec-3',
      title: 'PhD Interview Preparation Masterclass',
      type: 'workshop',
      topics: ['Interviews', 'PhD Applications', 'Communication'],
      date: '2026-01-10',
      duration: '58m',
      facilitators: ['Prof. David Chen'],
      summary: 'Master the art of PhD interviews. Practice responding to common questions and discussing research interests confidently.',
      fullDescription: 'Prepare for PhD interviews with confidence. This masterclass covered common interview formats, typical questions, and strategies for articulating your research interests and fit with programs. We conducted mock interviews and provided real-time feedback.',
      status: 'available',
      videoUrl: 'https://example.com/video3.mp4',
      keyTakeaways: [
        'Research the program and faculty thoroughly before interview',
        'Prepare 2-3 minute research interest pitch',
        'Ask thoughtful questions about lab culture and mentorship style',
        'Be honest about what you don\'t know',
        'Follow up with thank you emails within 24 hours'
      ],
      resources: [
        { name: 'Interview Questions Guide.pdf', url: '#', type: 'PDF' },
        { name: 'Mock Interview Recording.mp4', url: '#', type: 'MP4' }
      ]
    },
    {
      id: 'rec-4',
      title: 'Research Methodology for Social Sciences',
      type: 'panel',
      topics: ['Research', 'Methodology', 'Academic Skills'],
      date: '2026-01-05',
      duration: '1h 45m',
      facilitators: ['Dr. Priya Sharma', 'Dr. James Wilson', 'Dr. Lakshmi Iyer'],
      summary: 'Panel discussion on research methodology, literature review strategies, and formulating research questions.',
      fullDescription: 'Join a panel of successful PhD students and recent graduates as they shared insights on developing essential research skills. Learned about literature review strategies, formulating research questions, working with advisors, and balancing coursework with research.',
      status: 'processing',
      watchProgress: 0,
      resources: []
    },
    {
      id: 'rec-5',
      title: 'Academic Writing Workshop Series - Part 1',
      type: 'workshop',
      topics: ['Writing', 'Academic Skills', 'Research'],
      date: '2025-12-28',
      duration: '2h 10m',
      facilitators: ['Prof. Robert Anderson'],
      summary: 'First part of three-part series on academic writing. Focus on structure, argumentation, and clear communication.',
      fullDescription: 'This workshop series helps graduate students develop strong academic writing skills. Part 1 focused on understanding academic writing conventions, structuring arguments effectively, and developing a clear and engaging writing style.',
      status: 'available',
      videoUrl: 'https://example.com/video5.mp4',
      watchProgress: 0,
      keyTakeaways: [
        'Academic writing requires clarity and precision above all',
        'Every paragraph should have one clear main idea',
        'Use topic sentences to guide readers through your argument',
        'Avoid passive voice when possible',
        'Edit ruthlessly - less is often more'
      ],
      resources: [
        { name: 'Writing Style Guide.pdf', url: '#', type: 'PDF' },
        { name: 'Grammar Checklist.docx', url: '#', type: 'DOCX' }
      ]
    },
    {
      id: 'rec-6',
      title: 'Navigating Imposter Syndrome in Academia',
      type: 'webinar',
      topics: ['Mental Health', 'Professional Development', 'Well-being'],
      date: '2025-12-20',
      duration: '1h 20m',
      facilitators: ['Dr. Anjali Mehta', 'Dr. Carlos Rodriguez'],
      summary: 'Open discussion about imposter syndrome, mental health challenges in academia, and strategies for building confidence.',
      fullDescription: 'Imposter syndrome affects many graduate students, especially those from underrepresented backgrounds. This session provided a safe space to discuss these feelings and learn practical strategies for managing self-doubt and building authentic confidence.',
      status: 'restricted',
      restrictionReason: 'This session contains sensitive content and is restricted to mentees actively enrolled in the one-to-one mentoring program.',
      resources: []
    },
    {
      id: 'rec-7',
      title: 'Building Your Academic Network',
      type: 'webinar',
      topics: ['Networking', 'Professional Development', 'Career'],
      date: '2025-12-15',
      duration: '1h 5m',
      facilitators: ['Dr. Anjali Mehta'],
      summary: 'Learn strategies for building meaningful academic connections, reaching out to faculty, and leveraging conferences.',
      fullDescription: 'Networking is crucial for academic success. This webinar taught how to build authentic professional relationships, reach out to faculty effectively, and make the most of conferences and academic events.',
      status: 'available',
      videoUrl: 'https://example.com/video7.mp4',
      watchProgress: 30,
      keyTakeaways: [
        'Quality over quantity - build genuine relationships',
        'Prepare elevator pitch for conferences',
        'Use email templates but personalize each message',
        'Follow up and maintain connections over time',
        'LinkedIn is valuable for academic networking'
      ],
      resources: [
        { name: 'Email Templates.docx', url: '#', type: 'DOCX' },
        { name: 'Networking Checklist.pdf', url: '#', type: 'PDF' }
      ]
    }
  ];

  // Filter recordings
  const filteredRecordings = recordings.filter(recording => {
    const matchesSearch = searchQuery === '' || 
      recording.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recording.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      recording.facilitators.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesType = filterType === 'all' || recording.type === filterType;
    const matchesTopic = filterTopic === 'all' || recording.topics.some(t => t.toLowerCase().includes(filterTopic.toLowerCase()));
    
    let matchesDate = true;
    if (filterDate === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      matchesDate = new Date(recording.date) >= weekAgo;
    } else if (filterDate === 'month') {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      matchesDate = new Date(recording.date) >= monthAgo;
    } else if (filterDate === 'three-months') {
      const threeMonthsAgo = new Date();
      threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
      matchesDate = new Date(recording.date) >= threeMonthsAgo;
    }
    
    return matchesSearch && matchesType && matchesTopic && matchesDate;
  });

  // Get unique topics
  const allTopics = Array.from(new Set(recordings.flatMap(r => r.topics)));

  // Handle watch recording
  const handleWatchRecording = (recording: Recording) => {
    if (recording.status !== 'available') return;
    setSelectedRecording(recording);
    setShowVideoModal(true);
    setIsPlaying(false);
    setCurrentTime(0);
  };

  // Video event handlers
  useEffect(() => {
    if (videoRef.current && showVideoModal) {
      videoRef.current.addEventListener('timeupdate', handleTimeUpdate);
      videoRef.current.addEventListener('loadedmetadata', handleLoadedMetadata);
      
      return () => {
        if (videoRef.current) {
          videoRef.current.removeEventListener('timeupdate', handleTimeUpdate);
          videoRef.current.removeEventListener('loadedmetadata', handleLoadedMetadata);
        }
      };
    }
  }, [showVideoModal]);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = pos * duration;
    }
  };

  const skipBackward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 10);
    }
  };

  const skipForward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.min(duration, videoRef.current.currentTime + 10);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoContainerRef.current) {
      if (!isFullscreen) {
        if (videoContainerRef.current.requestFullscreen) {
          videoContainerRef.current.requestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Handle view details
  const handleViewDetails = (recording: Recording) => {
    setSelectedRecording(recording);
    setShowDetailModal(true);
  };

  // Handle save to favorites
  const handleSaveToFavorites = (recordingId: string) => {
    setSavedRecordings(prev => {
      const newSet = new Set(prev);
      if (newSet.has(recordingId)) {
        newSet.delete(recordingId);
      } else {
        newSet.add(recordingId);
      }
      return newSet;
    });
  };

  // Handle download resource
  const handleDownloadResource = async (resource: Resource) => {
    setDownloadingResource(resource.name);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const link = document.createElement('a');
    link.href = resource.url;
    link.download = resource.name;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setDownloadingResource(null);
  };

  // Get type badge
  const getTypeBadge = (type: SessionType) => {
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

  // Get status badge
  const getStatusBadge = (status: RecordingStatus) => {
    if (status === 'available') {
      return (
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 flex items-center gap-1.5">
          <CheckCircle className="w-3.5 h-3.5" />
          Available
        </span>
      );
    } else if (status === 'processing') {
      return (
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-800 flex items-center gap-1.5">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          Processing
        </span>
      );
    } else {
      return (
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5" />
          Restricted
        </span>
      );
    }
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchQuery('');
    setFilterType('all');
    setFilterTopic('all');
    setFilterDate('all');
  };

  const hasActiveFilters = searchQuery !== '' || filterType !== 'all' || filterTopic !== 'all' || filterDate !== 'all';

  return (
    <MenteeLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Session Recordings</h1>
          <p className="text-gray-600">
            Watch recordings from past group webinars and workshops
          </p>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          {/* Search Bar */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title, topic, or facilitator..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Filters</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

            {/* Date Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <select
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
              >
                <option value="all">All Time</option>
                <option value="week">Past Week</option>
                <option value="month">Past Month</option>
                <option value="three-months">Past 3 Months</option>
              </select>
            </div>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="mt-4 text-sm text-purple-700 hover:text-purple-900 font-medium flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              Clear All Filters
            </button>
          )}
        </div>

        {/* Results Count */}
        {hasActiveFilters && (
          <div className="mb-4 text-sm text-gray-600">
            Showing {filteredRecordings.length} of {recordings.length} recordings
          </div>
        )}

        {/* Recordings List */}
        {filteredRecordings.length > 0 ? (
          <div className="space-y-4">
            {filteredRecordings.map((recording) => {
              const isSaved = savedRecordings.has(recording.id);

              return (
                <div
                  key={recording.id}
                  className={`bg-white rounded-xl border-2 p-6 transition-all ${
                    recording.status === 'available' 
                      ? 'border-gray-200 hover:shadow-lg hover:border-purple-200' 
                      : 'border-gray-200 opacity-75'
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        {getTypeBadge(recording.type)}
                        {getStatusBadge(recording.status)}
                        
                        {recording.watchProgress !== undefined && recording.watchProgress > 0 && recording.status === 'available' && (
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 flex items-center gap-1.5">
                            <Eye className="w-3.5 h-3.5" />
                            {recording.watchProgress}% watched
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-2">{recording.title}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{recording.summary}</p>

                      {/* Topics */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {recording.topics.map((topic, idx) => (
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
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span>
                            {new Date(recording.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span>{recording.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="truncate">{recording.facilitators.join(', ')}</span>
                        </div>
                      </div>

                      {/* Restriction Message */}
                      {recording.status === 'restricted' && recording.restrictionReason && (
                        <div className="mt-3 flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                          <Lock className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-red-800">{recording.restrictionReason}</p>
                        </div>
                      )}

                      {/* Processing Message */}
                      {recording.status === 'processing' && (
                        <div className="mt-3 flex items-start gap-2 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                          <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-orange-800">This recording is being processed and will be available soon.</p>
                        </div>
                      )}

                      {/* Watch Progress Bar */}
                      {recording.watchProgress !== undefined && recording.watchProgress > 0 && recording.status === 'available' && (
                        <div className="mt-3">
                          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-purple-600 transition-all duration-300"
                              style={{ width: `${recording.watchProgress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Save Button */}
                    <button
                      onClick={() => handleSaveToFavorites(recording.id)}
                      className={`ml-4 p-2.5 rounded-lg transition-colors ${
                        isSaved 
                          ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' 
                          : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600'
                      }`}
                      title={isSaved ? 'Remove from favorites' : 'Save to favorites'}
                    >
                      <Star className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    {/* Watch Recording */}
                    <button
                      onClick={() => handleWatchRecording(recording)}
                      disabled={recording.status !== 'available'}
                      className={`px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                        recording.status === 'available'
                          ? 'bg-purple-900 text-white hover:bg-purple-800'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <PlayCircle className="w-4 h-4" />
                      {recording.watchProgress && recording.watchProgress > 0 && recording.watchProgress < 100
                        ? 'Resume Watching'
                        : 'Watch Recording'}
                    </button>

                    {/* View Details */}
                    <button
                      onClick={() => handleViewDetails(recording)}
                      className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2"
                    >
                      <BookOpen className="w-4 h-4" />
                      View Details
                    </button>

                    {/* Download Resources */}
                    {recording.resources && recording.resources.length > 0 && recording.status === 'available' && (
                      <button
                        onClick={() => handleViewDetails(recording)}
                        className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2"
                      >
                        <Download className="w-4 h-4" />
                        Resources ({recording.resources.length})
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
                <PlayCircle className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No Recordings Found
              </h3>
              <p className="text-gray-600 mb-6">
                {hasActiveFilters
                  ? 'Try adjusting your search or filters to find more recordings.'
                  : 'No recordings available at the moment. Check back after upcoming sessions!'}
              </p>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="px-6 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Video Player Modal */}
      {showVideoModal && selectedRecording && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50">
          <div className="bg-black rounded-xl max-w-5xl w-full overflow-hidden">
            {/* Video Header */}
            <div className="bg-gray-900 px-6 py-4 flex items-center justify-between">
              <div className="flex-1 pr-4">
                <h3 className="text-lg font-bold text-white mb-1">{selectedRecording.title}</h3>
                <p className="text-sm text-gray-400">{selectedRecording.facilitators.join(', ')}</p>
              </div>
              <button
                onClick={() => {
                  setShowVideoModal(false);
                  setIsPlaying(false);
                }}
                className="text-gray-400 hover:text-white p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Video Player */}
            <div ref={videoContainerRef} className="relative bg-black aspect-video">
              {/* Real HTML5 Video Player */}
              <video
                ref={videoRef}
                className="w-full h-full"
                onClick={togglePlay}
                onEnded={() => setIsPlaying(false)}
              >
                {/* Demo video from BigBuckBunny - standard test video */}
                <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              
              {/* Play overlay (shows when paused) */}
              {!isPlaying && (
                <div 
                  className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer"
                  onClick={togglePlay}
                >
                  <div className="w-20 h-20 bg-white/90 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors">
                    <Play className="w-10 h-10 text-purple-900 ml-1" />
                  </div>
                </div>
              )}
            </div>

            {/* Video Controls */}
            <div className="bg-gray-900 px-6 py-4">
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center gap-3 text-sm text-gray-400 mb-2">
                  <span>{formatTime(currentTime)}</span>
                  <div 
                    className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden cursor-pointer"
                    onClick={handleSeek}
                  >
                    <div 
                      className="h-full bg-purple-600 transition-all"
                      style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                    ></div>
                  </div>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Control Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={skipBackward}
                    className="text-white hover:text-purple-400 transition-colors"
                    title="Skip backward 10s"
                  >
                    <SkipBack className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={togglePlay}
                    className="w-10 h-10 bg-purple-600 hover:bg-purple-700 rounded-full flex items-center justify-center text-white transition-colors"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>
                  <button 
                    onClick={skipForward}
                    className="text-white hover:text-purple-400 transition-colors"
                    title="Skip forward 10s"
                  >
                    <SkipForward className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={toggleMute}
                    className="text-white hover:text-purple-400 transition-colors"
                    title={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                </div>
                <button 
                  onClick={toggleFullscreen}
                  className="text-white hover:text-purple-400 transition-colors"
                  title="Fullscreen"
                >
                  <Maximize className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedRecording && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-3xl w-full p-6 my-8 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-3">
                  {getTypeBadge(selectedRecording.type)}
                  {getStatusBadge(selectedRecording.status)}
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedRecording.title}</h2>
                
                {/* Date & Time */}
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>
                      {new Date(selectedRecording.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>Duration: {selectedRecording.duration}</span>
                  </div>
                </div>

                {/* Topics */}
                <div className="flex flex-wrap gap-2">
                  {selectedRecording.topics.map((topic, idx) => (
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
              <h3 className="font-semibold text-gray-900 mb-3">Session Summary</h3>
              <p className="text-gray-700 leading-relaxed">{selectedRecording.fullDescription}</p>
            </div>

            {/* Facilitators */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <User className="w-5 h-5 text-purple-600" />
                Facilitator{selectedRecording.facilitators.length > 1 ? 's' : ''}
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedRecording.facilitators.map((facilitator, idx) => (
                  <div key={idx} className="px-4 py-2 bg-purple-50 border border-purple-200 rounded-lg">
                    <p className="text-sm font-medium text-purple-900">{facilitator}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Takeaways */}
            {selectedRecording.keyTakeaways && selectedRecording.keyTakeaways.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                  Key Takeaways
                </h3>
                <div className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-100 rounded-lg p-4">
                  <ul className="space-y-2">
                    {selectedRecording.keyTakeaways.map((takeaway, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                        <span className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-semibold mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="pt-0.5">{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Resources */}
            {selectedRecording.resources && selectedRecording.resources.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-600" />
                  Session Resources
                </h3>
                <div className="space-y-2">
                  {selectedRecording.resources.map((resource, idx) => (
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
                        disabled={downloadingResource === resource.name}
                        className="ml-3 px-3 py-1.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors text-sm font-medium flex items-center gap-1.5 disabled:opacity-50"
                      >
                        {downloadingResource === resource.name ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            Downloading...
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5" />
                            Download
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
              {selectedRecording.status === 'available' && (
                <button
                  onClick={() => {
                    setShowDetailModal(false);
                    handleWatchRecording(selectedRecording);
                  }}
                  className="flex-1 px-6 py-3 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <PlayCircle className="w-5 h-5" />
                  {selectedRecording.watchProgress && selectedRecording.watchProgress > 0 && selectedRecording.watchProgress < 100
                    ? 'Resume Watching'
                    : 'Watch Recording'}
                </button>
              )}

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