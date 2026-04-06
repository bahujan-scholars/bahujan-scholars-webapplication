import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, Users, Calendar, AlertCircle, TrendingUp, Search,
  Eye, MessageSquare, Upload, CalendarPlus, MoreVertical, 
  Send, X, CheckCircle, Info, FileText, Edit2, Copy, Pause, Archive
} from 'lucide-react';

interface GroupProgram {
  id: string;
  name: string;
  tags: string[];
  type: 'Webinar' | 'Cohort' | 'Course';
  status: 'Draft' | 'Active' | 'Paused' | 'Completed' | 'Archived';
  audience: 'Members' | 'Registered Students' | 'Both';
  facilitators: string[];
  participantCount: number;
  nextSessionDate: string;
  attendanceTrend: number; // percentage
  recordingStatus: 'Available' | 'Processing' | 'Missing' | 'N/A';
  needsAttention: {
    missingMeetingLink?: boolean;
    missingRecording?: boolean;
    lowAttendance?: boolean;
  };
}

export default function GroupMentoringAdminPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterAudience, setFilterAudience] = useState('all');
  const [filterTag, setFilterTag] = useState('all');
  const [dateRangeStart, setDateRangeStart] = useState('');
  const [dateRangeEnd, setDateRangeEnd] = useState('');
  
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [showResourceModal, setShowResourceModal] = useState(false);
  const [showSessionModal, setShowSessionModal] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<GroupProgram | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  
  const [announcementTitle, setAnnouncementTitle] = useState('');
  const [announcementContent, setAnnouncementContent] = useState('');
  const [resourceTitle, setResourceTitle] = useState('');
  const [resourceFile, setResourceFile] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [sessionTitle, setSessionTitle] = useState('');
  const [sessionDate, setSessionDate] = useState('');
  const [sessionTime, setSessionTime] = useState('');
  const [sessionLink, setSessionLink] = useState('');
  
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [programs] = useState<GroupProgram[]>([
    {
      id: '1',
      name: 'PhD Application Bootcamp - Spring 2024',
      tags: ['Applications', 'PhD', 'Research'],
      type: 'Cohort',
      status: 'Active',
      audience: 'Both',
      facilitators: ['Dr. Aisha Patel', 'Prof. Rajesh Kumar', 'Dr. Priya Sharma'],
      participantCount: 31,
      nextSessionDate: '2024-02-15',
      attendanceTrend: 94,
      recordingStatus: 'Available',
      needsAttention: {}
    },
    {
      id: '2',
      name: 'Research Methodology Workshop',
      tags: ['Research', 'Methods', 'Writing'],
      type: 'Webinar',
      status: 'Active',
      audience: 'Members',
      facilitators: ['Dr. Vikram Mehta', 'Prof. Sunita Reddy'],
      participantCount: 20,
      nextSessionDate: '2024-02-18',
      attendanceTrend: 78,
      recordingStatus: 'Missing',
      needsAttention: {
        lowAttendance: true,
        missingRecording: true
      }
    },
    {
      id: '3',
      name: 'Statement of Purpose Writing Intensive',
      tags: ['Writing', 'Applications'],
      type: 'Course',
      status: 'Active',
      audience: 'Registered Students',
      facilitators: ['Dr. Anjali Gupta'],
      participantCount: 16,
      nextSessionDate: '2024-02-20',
      attendanceTrend: 88,
      recordingStatus: 'Available',
      needsAttention: {}
    },
    {
      id: '4',
      name: 'Academic Career Planning - Fall 2023',
      tags: ['Career', 'Planning'],
      type: 'Cohort',
      status: 'Completed',
      audience: 'Both',
      facilitators: ['Prof. Deepak Iyer', 'Dr. Meera Shah'],
      participantCount: 24,
      nextSessionDate: '',
      attendanceTrend: 85,
      recordingStatus: 'Available',
      needsAttention: {}
    },
    {
      id: '5',
      name: 'Introduction to Qualitative Research',
      tags: ['Research', 'Methods', 'Qualitative'],
      type: 'Webinar',
      status: 'Active',
      audience: 'Members',
      facilitators: ['Dr. Kavita Rao'],
      participantCount: 45,
      nextSessionDate: '2024-02-22',
      attendanceTrend: 92,
      recordingStatus: 'Available',
      needsAttention: {
        missingMeetingLink: true
      }
    },
    {
      id: '6',
      name: 'Grant Writing Masterclass',
      tags: ['Writing', 'Funding', 'Grants'],
      type: 'Course',
      status: 'Draft',
      audience: 'Both',
      facilitators: ['Prof. Amit Singh'],
      participantCount: 0,
      nextSessionDate: '2024-03-01',
      attendanceTrend: 0,
      recordingStatus: 'N/A',
      needsAttention: {}
    }
  ]);

  const allTags = Array.from(new Set(programs.flatMap(p => p.tags))).sort();

  const stats = {
    activePrograms: programs.filter(p => p.status === 'Active').length,
    upcomingSessions: programs.filter(p => {
      if (!p.nextSessionDate) return false;
      const sessionDate = new Date(p.nextSessionDate);
      const today = new Date();
      const daysFromNow = (sessionDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
      return daysFromNow >= 0 && daysFromNow <= 30;
    }).length,
    needsAttention: programs.filter(p => Object.keys(p.needsAttention).length > 0).length,
    totalParticipants: programs.filter(p => p.status === 'Active').reduce((sum, p) => sum + p.participantCount, 0)
  };

  const filteredPrograms = programs.filter(p => {
    if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (filterType !== 'all' && p.type !== filterType) return false;
    if (filterStatus !== 'all' && p.status !== filterStatus) return false;
    if (filterAudience !== 'all' && p.audience !== filterAudience) return false;
    if (filterTag !== 'all' && !p.tags.includes(filterTag)) return false;
    if (dateRangeStart && p.nextSessionDate && p.nextSessionDate < dateRangeStart) return false;
    if (dateRangeEnd && p.nextSessionDate && p.nextSessionDate > dateRangeEnd) return false;
    return true;
  });

  const getAttendanceColor = (rate: number) => {
    if (rate >= 90) return 'text-green-600';
    if (rate >= 75) return 'text-amber-600';
    return 'text-red-600';
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      Draft: 'bg-gray-100 text-gray-700 border-gray-300',
      Active: 'bg-green-100 text-green-700 border-green-300',
      Paused: 'bg-amber-100 text-amber-700 border-amber-300',
      Completed: 'bg-blue-100 text-blue-700 border-blue-300',
      Archived: 'bg-gray-100 text-gray-600 border-gray-300'
    };
    return styles[status as keyof typeof styles] || styles.Draft;
  };

  const getTypeBadge = (type: string) => {
    const styles = {
      Webinar: 'bg-purple-50 text-purple-700 border-purple-200',
      Cohort: 'bg-blue-50 text-blue-700 border-blue-200',
      Course: 'bg-indigo-50 text-indigo-700 border-indigo-200'
    };
    return styles[type as keyof typeof styles] || styles.Webinar;
  };

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handlePostAnnouncement = () => {
    if (!announcementTitle.trim() || !announcementContent.trim()) return;
    showToastMessage('Announcement posted successfully');
    setShowAnnouncementModal(false);
    setAnnouncementTitle('');
    setAnnouncementContent('');
  };

  const handleAddResource = () => {
    if (!resourceTitle.trim()) return;
    showToastMessage(`Resource "${resourceTitle}" ${selectedFile ? `(${selectedFile.name})` : ''} added successfully`);
    setShowResourceModal(false);
    setResourceTitle('');
    setSelectedFile(null);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleScheduleSession = () => {
    if (!sessionTitle.trim() || !sessionDate || !sessionTime) return;
    showToastMessage('Session scheduled successfully');
    setShowSessionModal(false);
    setSessionTitle('');
    setSessionDate('');
    setSessionTime('');
    setSessionLink('');
  };

  const handleFilterByKPI = (filter: string) => {
    if (filter === 'active') {
      setFilterStatus('Active');
    } else if (filter === 'upcoming') {
      setFilterStatus('Active');
      const today = new Date().toISOString().split('T')[0];
      const thirtyDaysLater = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      setDateRangeStart(today);
      setDateRangeEnd(thirtyDaysLater);
    } else if (filter === 'attention') {
      // Show all programs with needs attention
      setFilterStatus('all');
      setDateRangeStart('');
      setDateRangeEnd('');
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Group Mentoring</h1>
            <p className="text-gray-600 mt-2">Manage webinars, cohorts, and courses</p>
          </div>
          <button
            onClick={() => navigate('/admin/group-mentoring/create')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
          >
            <Plus className="w-5 h-5" />
            Create Program
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <button
            onClick={() => handleFilterByKPI('active')}
            className="text-left p-5 rounded-xl border-2 bg-white border-gray-200 hover:border-green-300 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Active Programs</h3>
              <Users className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-green-600">{stats.activePrograms}</p>
            <p className="text-xs text-gray-500 mt-1">Currently running</p>
          </button>

          <button
            onClick={() => handleFilterByKPI('upcoming')}
            className="text-left p-5 rounded-xl border-2 bg-white border-gray-200 hover:border-blue-300 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Upcoming Sessions (30 days)</h3>
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-blue-600">{stats.upcomingSessions}</p>
            <p className="text-xs text-gray-500 mt-1">Scheduled sessions</p>
          </button>

          <button
            onClick={() => handleFilterByKPI('attention')}
            className="text-left p-5 rounded-xl border-2 bg-white border-gray-200 hover:border-amber-300 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Needs Attention</h3>
              <AlertCircle className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-3xl font-bold text-amber-600">{stats.needsAttention}</p>
            <p className="text-xs text-gray-500 mt-1">Require intervention</p>
          </button>

          <div className="text-left p-5 rounded-xl border-2 bg-white border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Total Participants</h3>
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-purple-600">{stats.totalParticipants}</p>
            <p className="text-xs text-gray-500 mt-1">Active programs</p>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="lg:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search programs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Types</option>
              <option value="Webinar">Webinar</option>
              <option value="Cohort">Cohort</option>
              <option value="Course">Course</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="Draft">Draft</option>
              <option value="Active">Active</option>
              <option value="Paused">Paused</option>
              <option value="Completed">Completed</option>
              <option value="Archived">Archived</option>
            </select>

            <select
              value={filterAudience}
              onChange={(e) => setFilterAudience(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Audience</option>
              <option value="Members">Members</option>
              <option value="Registered Students">Registered Students</option>
              <option value="Both">Both</option>
            </select>

            <select
              value={filterTag}
              onChange={(e) => setFilterTag(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Tags</option>
              {allTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>

          {/* Date Range Filter */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Date Range Start</label>
              <input
                type="date"
                value={dateRangeStart}
                onChange={(e) => setDateRangeStart(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Date Range End</label>
              <input
                type="date"
                value={dateRangeEnd}
                onChange={(e) => setDateRangeEnd(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>

          {/* Active Filters Display */}
          {(searchQuery || filterType !== 'all' || filterStatus !== 'all' || filterAudience !== 'all' || filterTag !== 'all' || dateRangeStart || dateRangeEnd) && (
            <div className="mt-3 flex items-center gap-2 flex-wrap">
              <span className="text-xs font-medium text-gray-600">Active Filters:</span>
              {searchQuery && (
                <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                  Search: {searchQuery}
                </span>
              )}
              {filterType !== 'all' && (
                <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                  Type: {filterType}
                </span>
              )}
              {filterStatus !== 'all' && (
                <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                  Status: {filterStatus}
                </span>
              )}
              <button
                onClick={() => {
                  setSearchQuery('');
                  setFilterType('all');
                  setFilterStatus('all');
                  setFilterAudience('all');
                  setFilterTag('all');
                  setDateRangeStart('');
                  setDateRangeEnd('');
                }}
                className="px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded-full"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* Program Cards */}
        {filteredPrograms.length === 0 ? (
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No programs found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your filters or create a new program</p>
            <button
              onClick={() => navigate('/admin/group-mentoring/create')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
            >
              <Plus className="w-5 h-5" />
              Create Program
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPrograms.map((program) => (
              <div key={program.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{program.name}</h3>
                      {Object.keys(program.needsAttention).length > 0 && (
                        <div className="relative group">
                          <AlertCircle className="w-5 h-5 text-amber-600 cursor-help" />
                          <div className="absolute left-0 top-6 bg-gray-900 text-white text-xs rounded-lg p-3 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 shadow-xl">
                            <p className="font-semibold mb-2">Needs Attention:</p>
                            {program.needsAttention.missingMeetingLink && (
                              <p className="mb-1">• Next session missing meeting link</p>
                            )}
                            {program.needsAttention.missingRecording && (
                              <p className="mb-1">• Recent session missing recording</p>
                            )}
                            {program.needsAttention.lowAttendance && (
                              <p className="mb-1">• Attendance below 80% threshold (last 2 sessions)</p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getTypeBadge(program.type)}`}>
                        {program.type}
                      </span>
                      <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusBadge(program.status)}`}>
                        {program.status}
                      </span>
                      <span className="px-3 py-1 text-xs font-medium bg-gray-50 text-gray-700 rounded-full border border-gray-200">
                        {program.audience}
                      </span>
                      {program.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-3 py-1 text-xs font-medium bg-blue-50 text-blue-700 rounded-full border border-blue-200">
                          {tag}
                        </span>
                      ))}
                      {program.tags.length > 3 && (
                        <span className="px-3 py-1 text-xs font-medium bg-gray-50 text-gray-600 rounded-full">
                          +{program.tags.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4 pb-4 border-b border-gray-200">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Facilitators</p>
                    <p className="text-sm font-semibold text-gray-900">{program.facilitators.length}</p>
                    <div className="text-xs text-gray-600 mt-1 space-y-0.5">
                      {program.facilitators.slice(0, 2).map((name, idx) => (
                        <p key={idx} className="truncate">{name}</p>
                      ))}
                      {program.facilitators.length > 2 && (
                        <p className="text-gray-500">+{program.facilitators.length - 2} more</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 mb-1">Participants</p>
                    <p className="text-lg font-bold text-gray-900">{program.participantCount}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 mb-1">Next Session</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {program.nextSessionDate 
                        ? new Date(program.nextSessionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                        : 'N/A'}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 mb-1">Attendance Trend</p>
                    {program.attendanceTrend > 0 ? (
                      <p className={`text-lg font-bold ${getAttendanceColor(program.attendanceTrend)}`}>
                        {program.attendanceTrend}%
                      </p>
                    ) : (
                      <p className="text-sm text-gray-400">No data</p>
                    )}
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 mb-1">Recording Status</p>
                    <p className={`text-xs font-semibold ${
                      program.recordingStatus === 'Available' ? 'text-green-600' :
                      program.recordingStatus === 'Processing' ? 'text-blue-600' :
                      program.recordingStatus === 'Missing' ? 'text-red-600' :
                      'text-gray-400'
                    }`}>
                      {program.recordingStatus}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => navigate(`/admin/group-mentoring/${program.id}`)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    View Program
                  </button>

                  <button
                    onClick={() => { setSelectedProgram(program); setShowAnnouncementModal(true); }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Post Announcement
                  </button>

                  <button
                    onClick={() => { setSelectedProgram(program); setShowResourceModal(true); }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    Add Resource
                  </button>

                  <button
                    onClick={() => { setSelectedProgram(program); setShowSessionModal(true); }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
                  >
                    <CalendarPlus className="w-4 h-4" />
                    Schedule Session
                  </button>

                  <div className="relative">
                    <button
                      onClick={() => setOpenMenuId(openMenuId === program.id ? null : program.id)}
                      className="inline-flex items-center justify-center p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <MoreVertical className="w-5 h-5" />
                    </button>

                    {openMenuId === program.id && (
                      <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-xl border border-gray-200 py-1 w-48 z-10">
                        <button
                          onClick={() => {
                            navigate(`/admin/group-mentoring/${program.id}/edit`);
                            setOpenMenuId(null);
                          }}
                          className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Edit2 className="w-4 h-4" />
                          Edit Program
                        </button>
                        <button
                          onClick={() => {
                            showToastMessage('Program duplicated successfully');
                            setOpenMenuId(null);
                          }}
                          className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Copy className="w-4 h-4" />
                          Duplicate
                        </button>
                        {program.status === 'Active' && (
                          <button
                            onClick={() => {
                              showToastMessage('Program paused');
                              setOpenMenuId(null);
                            }}
                            className="w-full px-4 py-2 text-left text-sm text-amber-700 hover:bg-amber-50 flex items-center gap-2"
                          >
                            <Pause className="w-4 h-4" />
                            Pause Program
                          </button>
                        )}
                        <button
                          onClick={() => {
                            showToastMessage('Program archived');
                            setOpenMenuId(null);
                          }}
                          className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Archive className="w-4 h-4" />
                          Archive
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Post Announcement Modal */}
      {showAnnouncementModal && selectedProgram && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowAnnouncementModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Post Announcement</h2>
              <button onClick={() => setShowAnnouncementModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-900">
                <span className="font-semibold">Program:</span> {selectedProgram.name}
              </p>
              <p className="text-sm text-blue-700 mt-1">
                This will notify {selectedProgram.participantCount} participants
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Announcement Title</label>
                <input
                  type="text"
                  value={announcementTitle}
                  onChange={(e) => setAnnouncementTitle(e.target.value)}
                  placeholder="Enter announcement title..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                <textarea
                  value={announcementContent}
                  onChange={(e) => setAnnouncementContent(e.target.value)}
                  rows={6}
                  placeholder="Type your announcement message..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handlePostAnnouncement}
                disabled={!announcementTitle.trim() || !announcementContent.trim()}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Post Announcement
              </button>
              <button
                onClick={() => setShowAnnouncementModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Resource Modal */}
      {showResourceModal && selectedProgram && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowResourceModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Add Resource</h2>
              <button onClick={() => setShowResourceModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-900">
                <span className="font-semibold">Program:</span> {selectedProgram.name}
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Resource Title</label>
                <input
                  type="text"
                  value={resourceTitle}
                  onChange={(e) => setResourceTitle(e.target.value)}
                  placeholder="Enter resource title..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Upload File</label>
                <label className="block border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-500 transition-colors cursor-pointer">
                  <input
                    type="file"
                    onChange={handleFileSelect}
                    accept=".pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx,.mp4,.mov,.avi"
                    className="hidden"
                  />
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  {selectedFile ? (
                    <div className="text-sm font-semibold text-green-700">
                      <p className="mb-1">✓ File Selected:</p>
                      <p>{selectedFile.name}</p>
                      <p className="text-xs text-gray-500 mt-1">({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)</p>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                      <p className="text-xs text-gray-500 mt-1">PDF, PPT, DOCX, Video up to 100MB</p>
                    </>
                  )}
                </label>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAddResource}
                disabled={!resourceTitle.trim()}
                className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Resource
              </button>
              <button
                onClick={() => setShowResourceModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Session Modal */}
      {showSessionModal && selectedProgram && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowSessionModal(false)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Schedule Session</h2>
              <button onClick={() => setShowSessionModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4 p-3 bg-indigo-50 rounded-lg border border-indigo-200">
              <p className="text-sm text-indigo-900">
                <span className="font-semibold">Program:</span> {selectedProgram.name}
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Session Title</label>
                <input
                  type="text"
                  value={sessionTitle}
                  onChange={(e) => setSessionTitle(e.target.value)}
                  placeholder="e.g., Research Methods Introduction"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={sessionDate}
                    onChange={(e) => setSessionDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Time</label>
                  <input
                    type="time"
                    value={sessionTime}
                    onChange={(e) => setSessionTime(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Meeting Link (optional)</label>
                <input
                  type="url"
                  value={sessionLink}
                  onChange={(e) => setSessionLink(e.target.value)}
                  placeholder="https://zoom.us/j/..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleScheduleSession}
                disabled={!sessionTitle.trim() || !sessionDate || !sessionTime}
                className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Schedule Session
              </button>
              <button
                onClick={() => setShowSessionModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-white rounded-xl shadow-2xl border-2 border-green-500 p-4 max-w-md animate-slide-up">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <p className="font-semibold text-gray-900">{toastMessage}</p>
            <button onClick={() => setShowToast(false)}>
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.3s ease-out; }
      `}</style>
    </AdminLayout>
  );
}