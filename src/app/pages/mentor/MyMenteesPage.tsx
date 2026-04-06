import { DashboardLayout } from '@/app/components/DashboardLayout';
import { Users, Mail, Calendar, TrendingUp, Search, Filter, MessageSquare, FileText, User, MapPin, AlertCircle, CheckCircle, Clock, ChevronRight, X, Phone, Video, BookOpen, Target } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

type MentorshipStatus = 'active' | 'on-track' | 'needs-attention' | 'completed';
type AcademicStage = 'phd-applicant' | 'phd-student' | 'masters-applicant' | 'masters-student' | 'postdoc';

interface Mentee {
  id: string;
  name: string;
  academicStage: AcademicStage;
  fieldOfStudy: string;
  institution: string;
  country: string;
  focusAreas: string[];
  startDate: string;
  nextSession: string | null;
  status: MentorshipStatus;
  lastInteraction: string;
  progress: number;
  avatar: string;
}

export default function MyMenteesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState<string>('all');
  const [selectedField, setSelectedField] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedMentee, setSelectedMentee] = useState<Mentee | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const mentees: Mentee[] = [
    {
      id: '1',
      name: 'Rajesh Kumar',
      academicStage: 'phd-applicant',
      fieldOfStudy: 'Computer Science',
      institution: 'Indian Institute of Technology, Delhi',
      country: 'India',
      focusAreas: ['PhD Applications', 'Statement of Purpose', 'Research Proposal'],
      startDate: '2025-09-15',
      nextSession: '2026-01-23',
      status: 'on-track',
      lastInteraction: '2026-01-21',
      progress: 75,
      avatar: 'RK'
    },
    {
      id: '2',
      name: 'Priya Sharma',
      academicStage: 'masters-student',
      fieldOfStudy: 'Data Science',
      institution: 'University of California, Berkeley',
      country: 'United States',
      focusAreas: ['Career Development', 'Research Methodologies', 'Academic Writing'],
      startDate: '2025-10-01',
      nextSession: '2026-01-24',
      status: 'active',
      lastInteraction: '2026-01-20',
      progress: 60,
      avatar: 'PS'
    },
    {
      id: '3',
      name: 'Anita Desai',
      academicStage: 'phd-applicant',
      fieldOfStudy: 'Economics',
      institution: 'Delhi School of Economics',
      country: 'India',
      focusAreas: ['Fellowship Applications', 'Graduate School Selection', 'Interview Preparation'],
      startDate: '2025-11-10',
      nextSession: '2026-01-26',
      status: 'needs-attention',
      lastInteraction: '2026-01-15',
      progress: 40,
      avatar: 'AD'
    },
    {
      id: '4',
      name: 'Vikram Patel',
      academicStage: 'phd-student',
      fieldOfStudy: 'Psychology',
      institution: 'Harvard University',
      country: 'United States',
      focusAreas: ['Dissertation Planning', 'Publication Strategy', 'Academic Networking'],
      startDate: '2025-08-01',
      nextSession: null,
      status: 'completed',
      lastInteraction: '2026-01-10',
      progress: 100,
      avatar: 'VP'
    },
  ];

  // Filter logic
  const filteredMentees = mentees.filter(mentee => {
    const matchesSearch = searchQuery === '' || 
      mentee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentee.fieldOfStudy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentee.institution.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStage = selectedStage === 'all' || mentee.academicStage === selectedStage;
    const matchesField = selectedField === 'all' || mentee.fieldOfStudy === selectedField;
    const matchesStatus = selectedStatus === 'all' || mentee.status === selectedStatus;

    return matchesSearch && matchesStage && matchesField && matchesStatus;
  });

  // Helper functions
  const getAcademicStageLabel = (stage: AcademicStage): string => {
    const labels: Record<AcademicStage, string> = {
      'phd-applicant': 'PhD Applicant',
      'phd-student': 'PhD Student',
      'masters-applicant': 'Master\'s Applicant',
      'masters-student': 'Master\'s Student',
      'postdoc': 'Postdoctoral Researcher'
    };
    return labels[stage];
  };

  const getStatusConfig = (status: MentorshipStatus) => {
    const configs = {
      'active': {
        label: 'Active',
        icon: CheckCircle,
        color: 'bg-blue-100 text-blue-800 border-blue-200',
        iconColor: 'text-blue-600'
      },
      'on-track': {
        label: 'On Track',
        icon: CheckCircle,
        color: 'bg-green-100 text-green-800 border-green-200',
        iconColor: 'text-green-600'
      },
      'needs-attention': {
        label: 'Needs Attention',
        icon: AlertCircle,
        color: 'bg-amber-100 text-amber-800 border-amber-200',
        iconColor: 'text-amber-600'
      },
      'completed': {
        label: 'Completed',
        icon: CheckCircle,
        color: 'bg-gray-100 text-gray-800 border-gray-200',
        iconColor: 'text-gray-600'
      }
    };
    return configs[status];
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getRelativeDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return formatDate(dateString);
  };

  // Get unique fields for filter
  const uniqueFields = Array.from(new Set(mentees.map(m => m.fieldOfStudy)));

  // Stats
  const activeMentees = mentees.filter(m => m.status === 'active' || m.status === 'on-track' || m.status === 'needs-attention').length;
  const needsAttention = mentees.filter(m => m.status === 'needs-attention').length;
  const upcomingSessions = mentees.filter(m => m.nextSession !== null).length;
  const avgProgress = Math.round(mentees.reduce((acc, m) => acc + m.progress, 0) / mentees.length);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Mentees</h1>
          <p className="text-gray-600">Overview of mentees you are currently mentoring</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Mentees</p>
                <p className="text-2xl font-bold text-gray-900">{activeMentees}</p>
              </div>
              <Users className="w-10 h-10 text-blue-900" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Upcoming Sessions</p>
                <p className="text-2xl font-bold text-gray-900">{upcomingSessions}</p>
              </div>
              <Calendar className="w-10 h-10 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Needs Attention</p>
                <p className="text-2xl font-bold text-gray-900">{needsAttention}</p>
              </div>
              <AlertCircle className="w-10 h-10 text-amber-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Avg Progress</p>
                <p className="text-2xl font-bold text-gray-900">{avgProgress}%</p>
              </div>
              <TrendingUp className="w-10 h-10 text-maroon-700" />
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
                  placeholder="Search mentees by name..."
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
              {/* Academic Stage Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Academic Stage
                </label>
                <select
                  value={selectedStage}
                  onChange={(e) => setSelectedStage(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Stages</option>
                  <option value="phd-applicant">PhD Applicant</option>
                  <option value="phd-student">PhD Student</option>
                  <option value="masters-applicant">Master's Applicant</option>
                  <option value="masters-student">Master's Student</option>
                  <option value="postdoc">Postdoctoral Researcher</option>
                </select>
              </div>

              {/* Field of Study Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Field of Study
                </label>
                <select
                  value={selectedField}
                  onChange={(e) => setSelectedField(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Fields</option>
                  {uniqueFields.map(field => (
                    <option key={field} value={field}>{field}</option>
                  ))}
                </select>
              </div>

              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mentorship Status
                </label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="on-track">On Track</option>
                  <option value="needs-attention">Needs Attention</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Mentees List */}
        {filteredMentees.length === 0 ? (
          // Empty State
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12">
            <div className="text-center max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {searchQuery || selectedStage !== 'all' || selectedField !== 'all' || selectedStatus !== 'all'
                  ? 'No mentees found'
                  : 'You currently have no assigned mentees'}
              </h3>
              <p className="text-gray-600">
                {searchQuery || selectedStage !== 'all' || selectedField !== 'all' || selectedStatus !== 'all'
                  ? 'Try adjusting your search or filters to find mentees.'
                  : 'New mentees will appear here once they are assigned to you through the mentorship program.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMentees.map((mentee) => {
              const statusConfig = getStatusConfig(mentee.status);
              const StatusIcon = statusConfig.icon;

              return (
                <div key={mentee.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-5">
                    {/* Avatar */}
                    <div className="w-14 h-14 bg-blue-900 rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                      {mentee.avatar}
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1">{mentee.name}</h3>
                          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
                            <span className="font-medium">{getAcademicStageLabel(mentee.academicStage)}</span>
                            <span className="text-gray-400">•</span>
                            <span>{mentee.fieldOfStudy}</span>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border ${statusConfig.color}`}>
                          <StatusIcon className={`w-4 h-4 ${statusConfig.iconColor}`} />
                          {statusConfig.label}
                        </span>
                      </div>

                      {/* Institution & Location */}
                      <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <User className="w-4 h-4 text-gray-400" />
                          <span>{mentee.institution}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span>{mentee.country}</span>
                        </div>
                      </div>

                      {/* Focus Areas */}
                      <div className="mb-4">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                          Mentorship Focus Areas
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {mentee.focusAreas.map((area, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-blue-50 text-blue-900 rounded-full text-xs font-medium"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Mentorship Context Grid */}
                      <div className="grid md:grid-cols-3 gap-4 mb-4 pb-4 border-b border-gray-200">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Started</p>
                          <p className="text-sm font-medium text-gray-900">{formatDate(mentee.startDate)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Next Session</p>
                          <p className="text-sm font-medium text-gray-900">
                            {mentee.nextSession ? formatDate(mentee.nextSession) : 'Not scheduled'}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Last Interaction</p>
                          <p className="text-sm font-medium text-gray-900">{getRelativeDate(mentee.lastInteraction)}</p>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                            Progress
                          </p>
                          <p className="text-sm font-semibold text-gray-900">{mentee.progress}%</p>
                        </div>
                        <div className="w-full bg-gray-200 h-2 rounded-full">
                          <div
                            className={`h-2 rounded-full transition-all ${
                              mentee.progress >= 75 ? 'bg-green-600' :
                              mentee.progress >= 50 ? 'bg-blue-900' :
                              mentee.progress >= 25 ? 'bg-amber-500' :
                              'bg-red-500'
                            }`}
                            style={{ width: `${mentee.progress}%` }}
                          />
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap gap-3">
                        <button
                          onClick={() => {
                            setSelectedMentee(mentee);
                            setShowPreviewModal(true);
                          }}
                          className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-sm font-medium"
                        >
                          <User className="w-4 h-4" />
                          Quick Preview
                        </button>
                        <Link
                          to={`/mentor/my-mentees/${mentee.id}`}
                          className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors text-sm font-medium"
                        >
                          <User className="w-4 h-4" />
                          View Profile
                        </Link>
                        <Link
                          to={`/messages?mentee=${mentee.id}`}
                          className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                        >
                          <MessageSquare className="w-4 h-4" />
                          Open Messages
                        </Link>
                        <Link
                          to={`/mentor/session-notes?mentee=${mentee.id}`}
                          className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                        >
                          <FileText className="w-4 h-4" />
                          Add Session Notes
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {showPreviewModal && selectedMentee && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-white text-lg font-bold">
                  {selectedMentee.avatar}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{selectedMentee.name}</h2>
                  <p className="text-sm text-gray-600">{getAcademicStageLabel(selectedMentee.academicStage)}</p>
                </div>
              </div>
              <button
                onClick={() => setShowPreviewModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Status Badge */}
              <div>
                {(() => {
                  const statusConfig = getStatusConfig(selectedMentee.status);
                  const StatusIcon = statusConfig.icon;
                  return (
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border ${statusConfig.color}`}>
                      <StatusIcon className={`w-4 h-4 ${statusConfig.iconColor}`} />
                      {statusConfig.label}
                    </span>
                  );
                })()}
              </div>

              {/* Basic Info */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Basic Information</h3>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <BookOpen className="w-4 h-4 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Field of Study</p>
                      <p className="text-sm font-medium text-gray-900">{selectedMentee.fieldOfStudy}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <User className="w-4 h-4 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Institution</p>
                      <p className="text-sm font-medium text-gray-900">{selectedMentee.institution}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Location</p>
                      <p className="text-sm font-medium text-gray-900">{selectedMentee.country}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Focus Areas */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Mentorship Focus Areas</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedMentee.focusAreas.map((area, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-blue-50 text-blue-900 rounded-lg text-sm font-medium"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Mentorship Timeline */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Mentorship Timeline</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Started</p>
                    <p className="text-sm font-medium text-gray-900">{formatDate(selectedMentee.startDate)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Next Session</p>
                    <p className="text-sm font-medium text-gray-900">
                      {selectedMentee.nextSession ? formatDate(selectedMentee.nextSession) : 'Not scheduled'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Last Interaction</p>
                    <p className="text-sm font-medium text-gray-900">{getRelativeDate(selectedMentee.lastInteraction)}</p>
                  </div>
                </div>
              </div>

              {/* Progress */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Progress Overview</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Overall Progress</span>
                    <span className="text-lg font-bold text-gray-900">{selectedMentee.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 h-3 rounded-full">
                    <div
                      className={`h-3 rounded-full transition-all ${\n                        selectedMentee.progress >= 75 ? 'bg-green-600' :\n                        selectedMentee.progress >= 50 ? 'bg-blue-900' :\n                        selectedMentee.progress >= 25 ? 'bg-amber-500' :\n                        'bg-red-500'\n                      }`}\n                      style={{ width: `${selectedMentee.progress}%` }}\n                    />\n                  </div>\n                  <p className="text-xs text-gray-500 mt-2">\n                    {selectedMentee.progress >= 75 ? 'Excellent progress!' :\n                     selectedMentee.progress >= 50 ? 'Good progress, keep going!' :\n                     selectedMentee.progress >= 25 ? 'Making steady progress' :\n                     'Needs more support and attention'}\n                  </p>\n                </div>\n              </div>\n\n              {/* Mock Milestones */}\n              <div>\n                <h3 className="text-sm font-semibold text-gray-900 mb-3">Recent Milestones</h3>\n                <div className="space-y-3">\n                  <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">\n                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />\n                    <div>\n                      <p className="text-sm font-medium text-gray-900">Completed Research Proposal Draft</p>\n                      <p className="text-xs text-gray-600">3 days ago</p>\n                    </div>\n                  </div>\n                  <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">\n                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />\n                    <div>\n                      <p className="text-sm font-medium text-gray-900">Submitted Application to 2 Universities</p>\n                      <p className="text-xs text-gray-600">1 week ago</p>\n                    </div>\n                  </div>\n                  <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">\n                    <Clock className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />\n                    <div>\n                      <p className="text-sm font-medium text-gray-900">Working on Statement of Purpose</p>\n                      <p className="text-xs text-gray-600">In progress</p>\n                    </div>\n                  </div>\n                </div>\n              </div>\n            </div>\n\n            {/* Modal Actions */}\n            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">\n              <button\n                onClick={() => setShowPreviewModal(false)}\n                className="px-4 py-2 border border-gray-300 hover:bg-white text-gray-700 rounded-lg font-medium transition-colors"\n              >\n                Close\n              </button>\n              <Link\n                to={`/messages?mentee=${selectedMentee.id}`}\n                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"\n              >\n                <MessageSquare className="w-4 h-4" />\n                Message\n              </Link>\n              <Link\n                to={`/mentor/my-mentees/${selectedMentee.id}`}\n                className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium"\n              >\n                <User className="w-4 h-4" />\n                View Full Profile\n              </Link>\n            </div>\n          </div>\n        </div>\n      )}\n    </DashboardLayout>\n  );\n}\n