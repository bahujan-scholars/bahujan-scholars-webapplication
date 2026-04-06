import { DashboardLayout } from '@/app/components/DashboardLayout';
import { PlayCircle, Search, Filter, Tag, Calendar, Clock, Users, Edit, Eye, Globe, Lock, Download, X, ChevronRight, Play } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

type RecordingStatus = 'draft' | 'published';
type RecordingCategory = 'phd-applications' | 'research-methods' | 'academic-writing' | 'career-development' | 'fellowship-applications' | 'other';

interface Recording {
  id: string;
  sessionId: string;
  title: string;
  description: string;
  category: RecordingCategory;
  dateRecorded: string;
  duration: number; // in minutes
  attendees: number;
  status: RecordingStatus;
  thumbnailUrl: string;
  videoUrl: string;
  viewCount: number;
  uploadedAt: string;
}

export default function RecordingsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [dateRangeStart, setDateRangeStart] = useState('');
  const [dateRangeEnd, setDateRangeEnd] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedRecording, setSelectedRecording] = useState<Recording | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list');
  const [editingRecording, setEditingRecording] = useState<Recording | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);

  // Recordings Data
  const [recordings, setRecordings] = useState<Recording[]>([
    {
      id: '1',
      sessionId: '4',
      title: 'PhD Application Strategies for 2025-26',
      description: 'Comprehensive overview of the PhD application process, including timelines, program selection, and preparing strong application materials. This session covers key strategies for identifying the right programs, crafting compelling statements of purpose, and building a competitive application profile.',
      category: 'phd-applications',
      dateRecorded: '2026-01-10',
      duration: 90,
      attendees: 45,
      status: 'published',
      thumbnailUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400',
      videoUrl: 'https://example.com/video/1',
      viewCount: 127,
      uploadedAt: '2026-01-11'
    },
    {
      id: '2',
      sessionId: '5',
      title: 'Academic Writing Workshop',
      description: 'Practical techniques for improving academic writing clarity, structure, and argumentation. Topics include developing a clear thesis, structuring academic arguments, and using evidence effectively.',
      category: 'academic-writing',
      dateRecorded: '2026-01-05',
      duration: 60,
      attendees: 26,
      status: 'published',
      thumbnailUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400',
      videoUrl: 'https://example.com/video/2',
      viewCount: 89,
      uploadedAt: '2026-01-06'
    },
    {
      id: '3',
      sessionId: '6',
      title: 'Building an Academic Career Path',
      description: 'Exploring career options within and beyond academia for graduate degree holders. Discussion of academic vs. industry pathways, postdoctoral opportunities, and alternative careers.',
      category: 'career-development',
      dateRecorded: '2025-12-20',
      duration: 75,
      attendees: 32,
      status: 'draft',
      thumbnailUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
      videoUrl: 'https://example.com/video/3',
      viewCount: 0,
      uploadedAt: '2025-12-21'
    },
    {
      id: '4',
      sessionId: '7',
      title: 'Research Proposal Development',
      description: 'Step-by-step guidance on developing a strong research proposal for PhD applications and fellowship submissions.',
      category: 'research-methods',
      dateRecorded: '2025-12-10',
      duration: 85,
      attendees: 38,
      status: 'published',
      thumbnailUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400',
      videoUrl: 'https://example.com/video/4',
      viewCount: 156,
      uploadedAt: '2025-12-11'
    },
    {
      id: '5',
      sessionId: '8',
      title: 'Fellowship Application Masterclass',
      description: 'In-depth session on identifying and applying for prestigious fellowships, including Fulbright, Rhodes, and field-specific opportunities.',
      category: 'fellowship-applications',
      dateRecorded: '2025-11-28',
      duration: 95,
      attendees: 52,
      status: 'draft',
      thumbnailUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400',
      videoUrl: 'https://example.com/video/5',
      viewCount: 0,
      uploadedAt: '2025-11-29'
    },
  ]);

  // Filter logic
  const filteredRecordings = recordings.filter(recording => {
    const matchesSearch = searchQuery === '' ||
      recording.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recording.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || recording.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || recording.status === selectedStatus;

    let matchesDateRange = true;
    if (dateRangeStart && dateRangeEnd) {
      const recordingDate = new Date(recording.dateRecorded);
      const startDate = new Date(dateRangeStart);
      const endDate = new Date(dateRangeEnd);
      matchesDateRange = recordingDate >= startDate && recordingDate <= endDate;
    }

    return matchesSearch && matchesCategory && matchesStatus && matchesDateRange;
  });

  // Helper functions
  const getCategoryLabel = (category: RecordingCategory): string => {
    const labels: Record<RecordingCategory, string> = {
      'phd-applications': 'PhD Applications',
      'research-methods': 'Research Methods',
      'academic-writing': 'Academic Writing',
      'career-development': 'Career Development',
      'fellowship-applications': 'Fellowship Applications',
      'other': 'Other'
    };
    return labels[category];
  };

  const getCategoryColor = (category: RecordingCategory): string => {
    const colors: Record<RecordingCategory, string> = {
      'phd-applications': 'bg-blue-100 text-blue-800 border-blue-200',
      'research-methods': 'bg-purple-100 text-purple-800 border-purple-200',
      'academic-writing': 'bg-green-100 text-green-800 border-green-200',
      'career-development': 'bg-amber-100 text-amber-800 border-amber-200',
      'fellowship-applications': 'bg-maroon-100 text-maroon-800 border-maroon-200',
      'other': 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colors[category];
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins} min`;
  };

  const handleToggleStatus = (recordingId: string) => {
    const updatedRecordings = recordings.map(recording => {
      if (recording.id === recordingId) {
        const newStatus: RecordingStatus = recording.status === 'published' ? 'draft' : 'published';
        return { ...recording, status: newStatus };
      }
      return recording;
    });
    setRecordings(updatedRecordings);
  };

  const handleViewDetails = (recording: Recording) => {
    setSelectedRecording(recording);
    setViewMode('detail');
  };

  const handleEditRecording = (recording: Recording) => {
    setEditingRecording(recording);
    setShowEditModal(true);
  };

  const handleUpdateRecording = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRecording) return;

    const updatedRecordings = recordings.map(recording => {
      if (recording.id === editingRecording.id) {
        return editingRecording;
      }
      return recording;
    });

    setRecordings(updatedRecordings);
    setEditingRecording(null);
    setShowEditModal(false);
  };

  const handleDownloadRecording = (recording: Recording) => {
    // Simulate download
    alert(`Downloading: ${recording.title}`);
  };

  // Stats
  const totalRecordings = recordings.length;
  const publishedRecordings = recordings.filter(r => r.status === 'published').length;
  const draftRecordings = recordings.filter(r => r.status === 'draft').length;
  const totalViews = recordings.reduce((sum, r) => sum + r.viewCount, 0);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {viewMode === 'list' && (
          <>
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Session Recordings</h1>
              <p className="text-gray-600">Manage and share recordings from your group mentoring sessions</p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Recordings</p>
                    <p className="text-3xl font-bold text-gray-900">{totalRecordings}</p>
                  </div>
                  <PlayCircle className="w-12 h-12 text-blue-900" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Published</p>
                    <p className="text-3xl font-bold text-gray-900">{publishedRecordings}</p>
                  </div>
                  <Globe className="w-12 h-12 text-green-600" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Drafts</p>
                    <p className="text-3xl font-bold text-gray-900">{draftRecordings}</p>
                  </div>
                  <Lock className="w-12 h-12 text-amber-600" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Views</p>
                    <p className="text-3xl font-bold text-gray-900">{totalViews}</p>
                  </div>
                  <Eye className="w-12 h-12 text-purple-600" />
                </div>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search recordings..."
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>

                {/* Filter Toggle */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-5 py-3 border rounded-lg font-medium transition-colors ${
                    showFilters
                      ? 'bg-blue-50 border-blue-300 text-blue-900'
                      : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Filter className="w-5 h-5" />
                  Filters
                </button>
              </div>

              {/* Filter Options */}
              {showFilters && (
                <div className="grid md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-200">
                  {/* Category Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Topic / Category
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="all">All Categories</option>
                      <option value="phd-applications">PhD Applications</option>
                      <option value="fellowship-applications">Fellowship Applications</option>
                      <option value="research-methods">Research Methods</option>
                      <option value="academic-writing">Academic Writing</option>
                      <option value="career-development">Career Development</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Status Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Visibility Status
                    </label>
                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="all">All Status</option>
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  {/* Date Range */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date Range
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="date"
                        value={dateRangeStart}
                        onChange={(e) => setDateRangeStart(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Start"
                      />
                      <input
                        type="date"
                        value={dateRangeEnd}
                        onChange={(e) => setDateRangeEnd(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="End"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Recordings List */}
            {filteredRecordings.length === 0 ? (
              // Empty State
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12">
                <div className="text-center max-w-md mx-auto">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <PlayCircle className="w-10 h-10 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {recordings.length === 0 ? 'No recordings available' : 'No recordings found'}
                  </h3>
                  <p className="text-gray-600">
                    {recordings.length === 0
                      ? 'Recordings from your completed group sessions will appear here once uploaded or processed.'
                      : 'Try adjusting your search or filters to find recordings.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredRecordings.map((recording) => (
                  <div
                    key={recording.id}
                    className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                  >
                    {/* Thumbnail */}
                    <div className="relative aspect-video bg-gray-200 group cursor-pointer" onClick={() => handleViewDetails(recording)}>
                      <img
                        src={recording.thumbnailUrl}
                        alt={recording.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                        <div className="w-16 h-16 bg-white bg-opacity-0 group-hover:bg-opacity-90 rounded-full flex items-center justify-center transition-all">
                          <Play className="w-8 h-8 text-blue-900 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                      {/* Duration Badge */}
                      <div className="absolute bottom-3 right-3 px-2 py-1 bg-black bg-opacity-75 text-white text-xs font-medium rounded">
                        {formatDuration(recording.duration)}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      {/* Title and Category */}
                      <div className="mb-3">
                        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{recording.title}</h3>
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${getCategoryColor(recording.category)}`}>
                          <Tag className="w-3.5 h-3.5" />
                          {getCategoryLabel(recording.category)}
                        </span>
                      </div>

                      {/* Metadata Grid */}
                      <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-gray-200">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Recorded</p>
                          <div className="flex items-center gap-1 text-xs font-medium text-gray-900">
                            <Calendar className="w-3.5 h-3.5 text-gray-500" />
                            <span>{formatDate(recording.dateRecorded)}</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Attendees</p>
                          <div className="flex items-center gap-1 text-xs font-medium text-gray-900">
                            <Users className="w-3.5 h-3.5 text-gray-500" />
                            <span>{recording.attendees}</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Views</p>
                          <div className="flex items-center gap-1 text-xs font-medium text-gray-900">
                            <Eye className="w-3.5 h-3.5 text-gray-500" />
                            <span>{recording.viewCount}</span>
                          </div>
                        </div>
                      </div>

                      {/* Status and Actions */}
                      <div className="flex items-center justify-between">
                        {/* Status Badge */}
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                          recording.status === 'published'
                            ? 'bg-green-100 text-green-800 border-green-200'
                            : 'bg-gray-100 text-gray-800 border-gray-200'
                        }`}>
                          {recording.status === 'published' ? (
                            <>
                              <Globe className="w-3.5 h-3.5" />
                              Published
                            </>
                          ) : (
                            <>
                              <Lock className="w-3.5 h-3.5" />
                              Draft
                            </>
                          )}
                        </span>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleViewDetails(recording)}
                            className="p-2 text-blue-900 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Play / Preview"
                          >
                            <PlayCircle className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleEditRecording(recording)}
                            className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Edit Details"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleToggleStatus(recording.id)}
                            className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                            title={recording.status === 'published' ? 'Unpublish' : 'Publish'}
                          >
                            {recording.status === 'published' ? <Lock className="w-5 h-5" /> : <Globe className="w-5 h-5" />}
                          </button>
                          <button
                            onClick={() => handleDownloadRecording(recording)}
                            className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Download"
                          >
                            <Download className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Recording Detail View */}
        {viewMode === 'detail' && selectedRecording && (
          <div className="space-y-6">
            {/* Back Button */}
            <button
              onClick={() => {
                setViewMode('list');
                setSelectedRecording(null);
              }}
              className="text-blue-900 hover:underline flex items-center gap-2"
            >
              ← Back to Recordings
            </button>

            {/* Video Player */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="aspect-video bg-gray-900 flex items-center justify-center">
                <div className="text-center text-white">
                  <PlayCircle className="w-20 h-20 mx-auto mb-4 opacity-75" />
                  <p className="text-lg font-medium">Video Player</p>
                  <p className="text-sm text-gray-400 mt-2">Recording: {selectedRecording.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{formatDuration(selectedRecording.duration)}</p>
                </div>
              </div>
            </div>

            {/* Recording Details */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">{selectedRecording.title}</h1>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border ${getCategoryColor(selectedRecording.category)}`}>
                    <Tag className="w-4 h-4" />
                    {getCategoryLabel(selectedRecording.category)}
                  </span>
                </div>

                {/* Visibility Toggle */}
                <button
                  onClick={() => handleToggleStatus(selectedRecording.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedRecording.status === 'published'
                      ? 'bg-green-100 text-green-800 hover:bg-green-200'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {selectedRecording.status === 'published' ? (
                    <>
                      <Globe className="w-5 h-5" />
                      Published
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5" />
                      Draft
                    </>
                  )}
                </button>
              </div>

              {/* Session Description */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Session Description
                </h3>
                <p className="text-gray-900 leading-relaxed">{selectedRecording.description}</p>
              </div>

              {/* Session Details Grid */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Session Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Date Recorded</p>
                        <p className="font-medium text-gray-900">{formatDate(selectedRecording.dateRecorded)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Duration</p>
                        <p className="font-medium text-gray-900">{formatDuration(selectedRecording.duration)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Attendees</p>
                        <p className="font-medium text-gray-900">{selectedRecording.attendees} participants</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Eye className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Total Views</p>
                        <p className="font-medium text-gray-900">{selectedRecording.viewCount} views</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Related Session
                  </h3>
                  <Link
                    to={`/mentor/group-sessions/${selectedRecording.sessionId}`}
                    className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors"
                  >
                    <div>
                      <p className="font-medium text-blue-900">View Original Session</p>
                      <p className="text-sm text-blue-700 mt-1">See session details and participants</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-blue-700" />
                  </Link>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-gray-200">
                <button
                  onClick={() => handleEditRecording(selectedRecording)}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium"
                >
                  <Edit className="w-5 h-5" />
                  Edit Details
                </button>
                <button
                  onClick={() => handleDownloadRecording(selectedRecording)}
                  className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  <Download className="w-5 h-5" />
                  Download Recording
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Recording Modal */}
        {showEditModal && editingRecording && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Edit Recording Details</h2>
                  <p className="text-sm text-gray-600 mt-1">Update recording information</p>
                </div>
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingRecording(null);
                  }}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              <form onSubmit={handleUpdateRecording} className="px-8 py-6 space-y-6">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Title <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={editingRecording.title}
                    onChange={(e) => setEditingRecording({ ...editingRecording, title: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Description <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    value={editingRecording.description}
                    onChange={(e) => setEditingRecording({ ...editingRecording, description: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Category <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={editingRecording.category}
                    onChange={(e) => setEditingRecording({ ...editingRecording, category: e.target.value as RecordingCategory })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="phd-applications">PhD Applications</option>
                    <option value="fellowship-applications">Fellowship Applications</option>
                    <option value="research-methods">Research Methods</option>
                    <option value="academic-writing">Academic Writing</option>
                    <option value="career-development">Career Development</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Form Actions */}
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => {
                      setShowEditModal(false);
                      setEditingRecording(null);
                    }}
                    className="flex-1 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium"
                  >
                    Update Recording
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}