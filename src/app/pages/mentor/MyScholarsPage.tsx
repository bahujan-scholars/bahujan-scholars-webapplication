import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search,
  Filter,
  ChevronDown,
  MessageSquare,
  User,
  TrendingUp,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  MapPin,
  Mail,
  Phone,
  ExternalLink
} from 'lucide-react';

type AcademicStage = 'UG' | 'Masters' | 'PhD';
type ScholarStatus = 'on-track' | 'needs-attention' | 'at-risk' | 'excellent';

interface Scholar {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarInitials: string;
  academicStage: AcademicStage;
  field: string;
  institution: string;
  location: string;
  currentGoal: string;
  progressPercentage: number;
  nextSessionDate: string | null;
  nextSessionTime: string | null;
  status: ScholarStatus;
  totalSessions: number;
  lastContact: string;
  joinedDate: string;
}

export default function MyScholarsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<ScholarStatus | 'all'>('all');
  const [filterStage, setFilterStage] = useState<AcademicStage | 'all'>('all');
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showStageDropdown, setShowStageDropdown] = useState(false);

  // Mock scholars data
  const scholars: Scholar[] = [
    {
      id: '1',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@university.edu',
      phone: '+1 (555) 123-4567',
      avatarInitials: 'RK',
      academicStage: 'PhD',
      field: 'Computer Science',
      institution: 'Stanford University',
      location: 'Palo Alto, CA',
      currentGoal: 'Complete dissertation proposal and identify committee members',
      progressPercentage: 75,
      nextSessionDate: '2026-01-27',
      nextSessionTime: '2:00 PM EST',
      status: 'on-track',
      totalSessions: 12,
      lastContact: '2 days ago',
      joinedDate: '2025-09-01'
    },
    {
      id: '2',
      name: 'Priya Sharma',
      email: 'priya.sharma@college.edu',
      phone: '+1 (555) 234-5678',
      avatarInitials: 'PS',
      academicStage: 'Masters',
      field: 'Data Science',
      institution: 'UC Berkeley',
      location: 'Berkeley, CA',
      currentGoal: 'Prepare PhD applications for Fall 2027 admission cycle',
      progressPercentage: 45,
      nextSessionDate: '2026-01-25',
      nextSessionTime: '4:00 PM EST',
      status: 'needs-attention',
      totalSessions: 8,
      lastContact: '1 week ago',
      joinedDate: '2025-10-15'
    },
    {
      id: '3',
      name: 'Anita Desai',
      email: 'anita.desai@university.edu',
      phone: '+1 (555) 345-6789',
      avatarInitials: 'AD',
      academicStage: 'PhD',
      field: 'Economics',
      institution: 'MIT',
      location: 'Cambridge, MA',
      currentGoal: 'Revise research methodology and submit IRB approval',
      progressPercentage: 30,
      nextSessionDate: '2026-01-28',
      nextSessionTime: '1:00 PM EST',
      status: 'at-risk',
      totalSessions: 15,
      lastContact: '2 weeks ago',
      joinedDate: '2025-08-20'
    },
    {
      id: '4',
      name: 'Vikram Patel',
      email: 'vikram.patel@college.edu',
      phone: '+1 (555) 456-7890',
      avatarInitials: 'VP',
      academicStage: 'UG',
      field: 'Engineering',
      institution: 'Georgia Tech',
      location: 'Atlanta, GA',
      currentGoal: 'Research graduate programs and prepare application materials',
      progressPercentage: 90,
      nextSessionDate: '2026-01-26',
      nextSessionTime: '3:00 PM EST',
      status: 'excellent',
      totalSessions: 6,
      lastContact: '3 days ago',
      joinedDate: '2025-11-01'
    },
    {
      id: '5',
      name: 'Meera Singh',
      email: 'meera.singh@university.edu',
      phone: '+1 (555) 567-8901',
      avatarInitials: 'MS',
      academicStage: 'Masters',
      field: 'Public Health',
      institution: 'Johns Hopkins',
      location: 'Baltimore, MD',
      currentGoal: 'Complete thesis proposal and begin literature review',
      progressPercentage: 65,
      nextSessionDate: '2026-01-29',
      nextSessionTime: '5:00 PM EST',
      status: 'on-track',
      totalSessions: 10,
      lastContact: '4 days ago',
      joinedDate: '2025-09-15'
    }
  ];

  const filteredScholars = scholars.filter(scholar => {
    const matchesSearch = 
      scholar.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scholar.field.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scholar.institution.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || scholar.status === filterStatus;
    const matchesStage = filterStage === 'all' || scholar.academicStage === filterStage;
    return matchesSearch && matchesStatus && matchesStage;
  });

  const scholarsByStatus = {
    'needs-attention': scholars.filter(s => s.status === 'needs-attention').length,
    'at-risk': scholars.filter(s => s.status === 'at-risk').length,
    'on-track': scholars.filter(s => s.status === 'on-track').length,
    'excellent': scholars.filter(s => s.status === 'excellent').length
  };

  const getStatusStyles = (status: ScholarStatus) => {
    switch (status) {
      case 'excellent':
        return {
          badge: 'bg-green-100 text-green-800 border-green-200',
          label: 'Excellent Progress',
          icon: CheckCircle,
          iconColor: 'text-green-600'
        };
      case 'on-track':
        return {
          badge: 'bg-blue-100 text-blue-800 border-blue-200',
          label: 'On Track',
          icon: CheckCircle,
          iconColor: 'text-blue-600'
        };
      case 'needs-attention':
        return {
          badge: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          label: 'Needs Attention',
          icon: AlertCircle,
          iconColor: 'text-yellow-600'
        };
      case 'at-risk':
        return {
          badge: 'bg-red-100 text-red-800 border-red-200',
          label: 'At Risk',
          icon: AlertCircle,
          iconColor: 'text-red-600'
        };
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
    }
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 75) return 'bg-green-600';
    if (percentage >= 50) return 'bg-blue-600';
    if (percentage >= 25) return 'bg-yellow-600';
    return 'bg-red-600';
  };

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">My Scholars</h1>
              <p className="text-gray-600">Manage and support your assigned scholars</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">{scholars.length}</div>
              <div className="text-sm text-gray-600">Total Scholars</div>
            </div>
          </div>
        </div>

        {/* Status Overview Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-900">Excellent</span>
            </div>
            <div className="text-2xl font-bold text-green-600">{scholarsByStatus.excellent}</div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">On Track</span>
            </div>
            <div className="text-2xl font-bold text-blue-600">{scholarsByStatus['on-track']}</div>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="w-4 h-4 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-900">Needs Attention</span>
            </div>
            <div className="text-2xl font-bold text-yellow-600">{scholarsByStatus['needs-attention']}</div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="w-4 h-4 text-red-600" />
              <span className="text-sm font-medium text-red-900">At Risk</span>
            </div>
            <div className="text-2xl font-bold text-red-600">{scholarsByStatus['at-risk']}</div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, field, or institution..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <button
                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Status: {filterStatus === 'all' ? 'All' : getStatusStyles(filterStatus).label}</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showStatusDropdown && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-10">
                  <button
                    onClick={() => {
                      setFilterStatus('all');
                      setShowStatusDropdown(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                  >
                    All Status
                  </button>
                  {(['excellent', 'on-track', 'needs-attention', 'at-risk'] as ScholarStatus[]).map(status => {
                    const styles = getStatusStyles(status);
                    return (
                      <button
                        key={status}
                        onClick={() => {
                          setFilterStatus(status);
                          setShowStatusDropdown(false);
                        }}
                        className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex items-center gap-2"
                      >
                        <styles.icon className={`w-4 h-4 ${styles.iconColor}`} />
                        {styles.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Stage Filter */}
            <div className="relative">
              <button
                onClick={() => setShowStageDropdown(!showStageDropdown)}
                className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Stage: {filterStage === 'all' ? 'All' : filterStage}</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showStageDropdown && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-10">
                  <button
                    onClick={() => {
                      setFilterStage('all');
                      setShowStageDropdown(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                  >
                    All Stages
                  </button>
                  {(['PhD', 'Masters', 'UG'] as AcademicStage[]).map(stage => (
                    <button
                      key={stage}
                      onClick={() => {
                        setFilterStage(stage);
                        setShowStageDropdown(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                    >
                      {stage}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Scholars List */}
        <div className="space-y-4">
          {filteredScholars.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <User className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 font-medium mb-2">No scholars found</p>
              <p className="text-sm text-gray-500">Try adjusting your search or filters</p>
            </div>
          ) : (
            filteredScholars.map((scholar) => {
              const statusStyles = getStatusStyles(scholar.status);
              const StatusIcon = statusStyles.icon;

              return (
                <div
                  key={scholar.id}
                  className="bg-white rounded-xl border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <div className="p-6">
                    <div className="flex items-start gap-6">
                      {/* Avatar */}
                      <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl font-semibold flex-shrink-0">
                        {scholar.avatarInitials}
                      </div>

                      {/* Main Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">{scholar.name}</h3>
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStageColor(scholar.academicStage)}`}>
                                {scholar.academicStage}
                              </span>
                              <span className="text-sm text-gray-600">{scholar.field}</span>
                              <span className="text-gray-300">•</span>
                              <span className="text-sm text-gray-600">{scholar.institution}</span>
                            </div>
                            <div className="flex items-center gap-1 text-sm text-gray-500">
                              <MapPin className="w-4 h-4" />
                              {scholar.location}
                            </div>
                          </div>
                          
                          {/* Status Badge */}
                          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${statusStyles.badge}`}>
                            <StatusIcon className={`w-4 h-4 ${statusStyles.iconColor}`} />
                            <span className="text-sm font-medium">{statusStyles.label}</span>
                          </div>
                        </div>

                        {/* Current Goal */}
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                          <div className="flex items-start gap-2 mb-2">
                            <TrendingUp className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <p className="text-xs font-medium text-gray-700 mb-1">Current Goal</p>
                              <p className="text-sm text-gray-900">{scholar.currentGoal}</p>
                            </div>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="text-gray-600">Progress</span>
                              <span className="font-medium text-gray-900">{scholar.progressPercentage}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full transition-all ${getProgressColor(scholar.progressPercentage)}`}
                                style={{ width: `${scholar.progressPercentage}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-xs text-gray-500 mb-1">Next Session</p>
                            {scholar.nextSessionDate ? (
                              <div>
                                <p className="text-sm font-medium text-gray-900">
                                  {new Date(scholar.nextSessionDate).toLocaleDateString('en-US', { 
                                    month: 'short', 
                                    day: 'numeric' 
                                  })}
                                </p>
                                <p className="text-xs text-gray-600">{scholar.nextSessionTime}</p>
                              </div>
                            ) : (
                              <p className="text-sm text-gray-500">Not scheduled</p>
                            )}
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 mb-1">Total Sessions</p>
                            <p className="text-sm font-medium text-gray-900">{scholar.totalSessions}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 mb-1">Last Contact</p>
                            <p className="text-sm font-medium text-gray-900">{scholar.lastContact}</p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-3">
                          <Link
                            to={`/mentor/scholars/${scholar.id}/profile`}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                          >
                            <User className="w-4 h-4" />
                            View Profile
                          </Link>
                          <Link
                            to={`/mentor/messages/scholars?scholar=${scholar.id}`}
                            className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                          >
                            <MessageSquare className="w-4 h-4" />
                            Message
                          </Link>
                          <Link
                            to={`/mentor/scholars/${scholar.id}/progress`}
                            className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                          >
                            <TrendingUp className="w-4 h-4" />
                            View Progress
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </MentorLayout>
  );
}