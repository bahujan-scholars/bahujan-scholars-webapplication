import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, TrendingUp, AlertTriangle, GraduationCap, Search, Filter,
  Eye, MessageCircle, UserPlus, Flag, Archive, ChevronDown, X, CheckCircle
} from 'lucide-react';

type AcademicStage = 'Undergraduate' | 'Masters' | 'PhD' | 'Postdoc';
type ScholarStatus = 'Active' | 'At Risk' | 'Completed' | 'Paused' | 'Archived';
type RiskLevel = 'None' | 'Low' | 'Medium' | 'High';

interface Scholar {
  id: string;
  name: string;
  email: string;
  academicStage: AcademicStage;
  discipline: string;
  status: ScholarStatus;
  programs: string[];
  mentorAssigned: boolean;
  mentorName?: string;
  progress: number;
  lastActivity: string;
  riskLevel: RiskLevel;
  joinDate: string;
}

interface Mentor {
  id: string;
  name: string;
  discipline: string;
  expertise: string[];
  activeScholarCount: number;
  maxCapacity: number;
}

// Mock Data
const MOCK_SCHOLARS: Scholar[] = [
  {
    id: 's1',
    name: 'Priya Sharma',
    email: 'priya.sharma@university.edu',
    academicStage: 'PhD',
    discipline: 'Sociology',
    status: 'Active',
    programs: ['One-to-One Mentoring', 'Research Methods Course'],
    mentorAssigned: true,
    mentorName: 'Dr. Meena Patel',
    progress: 75,
    lastActivity: '2026-01-23',
    riskLevel: 'None',
    joinDate: '2025-06-15'
  },
  {
    id: 's2',
    name: 'Rahul Kumar',
    email: 'rahul.kumar@college.edu',
    academicStage: 'Masters',
    discipline: 'Computer Science',
    status: 'Active',
    programs: ['Group Mentoring', 'Career Development Webinar'],
    mentorAssigned: true,
    mentorName: 'Dr. Anil Desai',
    progress: 60,
    lastActivity: '2026-01-22',
    riskLevel: 'Low',
    joinDate: '2025-08-20'
  },
  {
    id: 's3',
    name: 'Anjali Verma',
    email: 'anjali.verma@institute.edu',
    academicStage: 'PhD',
    discipline: 'Economics',
    status: 'At Risk',
    programs: ['One-to-One Mentoring'],
    mentorAssigned: true,
    mentorName: 'Dr. Sunita Rao',
    progress: 35,
    lastActivity: '2026-01-10',
    riskLevel: 'High',
    joinDate: '2025-09-01'
  },
  {
    id: 's4',
    name: 'Vikram Singh',
    email: 'vikram.singh@university.edu',
    academicStage: 'Undergraduate',
    discipline: 'Political Science',
    status: 'Active',
    programs: ['Group Mentoring'],
    mentorAssigned: false,
    progress: 45,
    lastActivity: '2026-01-24',
    riskLevel: 'None',
    joinDate: '2025-10-10'
  },
  {
    id: 's5',
    name: 'Deepa Joshi',
    email: 'deepa.joshi@college.edu',
    academicStage: 'Masters',
    discipline: 'Education',
    status: 'Active',
    programs: ['One-to-One Mentoring', 'Writing Workshop Course'],
    mentorAssigned: true,
    mentorName: 'Dr. Kavita Nair',
    progress: 80,
    lastActivity: '2026-01-23',
    riskLevel: 'None',
    joinDate: '2025-07-05'
  },
  {
    id: 's6',
    name: 'Arjun Reddy',
    email: 'arjun.reddy@institute.edu',
    academicStage: 'PhD',
    discipline: 'History',
    status: 'At Risk',
    programs: ['One-to-One Mentoring'],
    mentorAssigned: true,
    mentorName: 'Dr. Ramesh Iyer',
    progress: 25,
    lastActivity: '2025-12-15',
    riskLevel: 'High',
    joinDate: '2025-05-20'
  },
  {
    id: 's7',
    name: 'Kavya Pillai',
    email: 'kavya.pillai@university.edu',
    academicStage: 'Masters',
    discipline: 'Psychology',
    status: 'Active',
    programs: ['Group Mentoring', 'Mental Health Support Group'],
    mentorAssigned: false,
    progress: 55,
    lastActivity: '2026-01-21',
    riskLevel: 'Low',
    joinDate: '2025-09-15'
  },
  {
    id: 's8',
    name: 'Sanjay Patil',
    email: 'sanjay.patil@college.edu',
    academicStage: 'PhD',
    discipline: 'Anthropology',
    status: 'Completed',
    programs: ['One-to-One Mentoring'],
    mentorAssigned: true,
    mentorName: 'Dr. Lakshmi Menon',
    progress: 100,
    lastActivity: '2025-12-20',
    riskLevel: 'None',
    joinDate: '2024-01-10'
  },
  {
    id: 's9',
    name: 'Neha Gupta',
    email: 'neha.gupta@institute.edu',
    academicStage: 'Undergraduate',
    discipline: 'Data Science',
    status: 'Active',
    programs: ['Group Mentoring'],
    mentorAssigned: false,
    progress: 40,
    lastActivity: '2026-01-23',
    riskLevel: 'None',
    joinDate: '2025-11-01'
  },
  {
    id: 's10',
    name: 'Ravi Narayanan',
    email: 'ravi.narayanan@university.edu',
    academicStage: 'Postdoc',
    discipline: 'Philosophy',
    status: 'Active',
    programs: ['One-to-One Mentoring', 'Academic Job Market Course'],
    mentorAssigned: true,
    mentorName: 'Dr. Priya Krishnan',
    progress: 70,
    lastActivity: '2026-01-24',
    riskLevel: 'None',
    joinDate: '2025-08-01'
  },
  {
    id: 's11',
    name: 'Meera Chatterjee',
    email: 'meera.chatterjee@college.edu',
    academicStage: 'Masters',
    discipline: 'Sociology',
    status: 'Paused',
    programs: ['One-to-One Mentoring'],
    mentorAssigned: true,
    mentorName: 'Dr. Meena Patel',
    progress: 50,
    lastActivity: '2025-11-30',
    riskLevel: 'Medium',
    joinDate: '2025-06-01'
  },
  {
    id: 's12',
    name: 'Aditya Srinivasan',
    email: 'aditya.srinivasan@institute.edu',
    academicStage: 'PhD',
    discipline: 'Computer Science',
    status: 'At Risk',
    programs: ['One-to-One Mentoring', 'Research Methods Course'],
    mentorAssigned: true,
    mentorName: 'Dr. Anil Desai',
    progress: 30,
    lastActivity: '2026-01-05',
    riskLevel: 'High',
    joinDate: '2025-04-15'
  }
];

const MOCK_MENTORS: Mentor[] = [
  { id: 'm1', name: 'Dr. Meena Patel', discipline: 'Sociology', expertise: ['Qualitative Research', 'Social Justice'], activeScholarCount: 3, maxCapacity: 5 },
  { id: 'm2', name: 'Dr. Anil Desai', discipline: 'Computer Science', expertise: ['AI/ML', 'Data Science'], activeScholarCount: 2, maxCapacity: 4 },
  { id: 'm3', name: 'Dr. Sunita Rao', discipline: 'Economics', expertise: ['Development Economics', 'Policy'], activeScholarCount: 1, maxCapacity: 3 },
  { id: 'm4', name: 'Dr. Kavita Nair', discipline: 'Education', expertise: ['Pedagogy', 'Curriculum Design'], activeScholarCount: 2, maxCapacity: 5 },
  { id: 'm5', name: 'Dr. Ramesh Iyer', discipline: 'History', expertise: ['Social History', 'Archives'], activeScholarCount: 1, maxCapacity: 3 },
  { id: 'm6', name: 'Dr. Lakshmi Menon', discipline: 'Anthropology', expertise: ['Ethnography', 'Urban Studies'], activeScholarCount: 1, maxCapacity: 4 },
  { id: 'm7', name: 'Dr. Priya Krishnan', discipline: 'Philosophy', expertise: ['Ethics', 'Critical Theory'], activeScholarCount: 1, maxCapacity: 3 },
];

export default function ScholarDirectoryPage() {
  const navigate = useNavigate();
  
  // State
  const [scholars, setScholars] = useState<Scholar[]>(MOCK_SCHOLARS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ScholarStatus | 'All'>('All');
  const [stageFilter, setStageFilter] = useState<AcademicStage | 'All'>('All');
  const [disciplineFilter, setDisciplineFilter] = useState('All');
  const [mentorFilter, setMentorFilter] = useState<'All' | 'Assigned' | 'Unassigned'>('All');
  const [showFilters, setShowFilters] = useState(false);

  // Modals
  const [showAssignMentorModal, setShowAssignMentorModal] = useState(false);
  const [showFlagRiskModal, setShowFlagRiskModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [selectedScholar, setSelectedScholar] = useState<Scholar | null>(null);
  const [selectedMentor, setSelectedMentor] = useState<string>('');
  const [riskReason, setRiskReason] = useState('');
  const [mentorSearchQuery, setMentorSearchQuery] = useState('');
  const [messageSubject, setMessageSubject] = useState('');
  const [messageBody, setMessageBody] = useState('');

  // Toast
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Calculate summary stats
  const totalScholars = scholars.filter(s => s.status !== 'Archived').length;
  const activeScholars = scholars.filter(s => s.status === 'Active').length;
  const atRiskScholars = scholars.filter(s => s.status === 'At Risk').length;
  const completedScholars = scholars.filter(s => s.status === 'Completed').length;

  // Filter scholars
  const getFilteredScholars = () => {
    return scholars.filter(scholar => {
      // Status filter (including clickable card filters)
      if (statusFilter !== 'All' && scholar.status !== statusFilter) return false;
      
      // Stage filter
      if (stageFilter !== 'All' && scholar.academicStage !== stageFilter) return false;
      
      // Discipline filter
      if (disciplineFilter !== 'All' && scholar.discipline !== disciplineFilter) return false;
      
      // Mentor filter
      if (mentorFilter === 'Assigned' && !scholar.mentorAssigned) return false;
      if (mentorFilter === 'Unassigned' && scholar.mentorAssigned) return false;
      
      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          scholar.name.toLowerCase().includes(query) ||
          scholar.email.toLowerCase().includes(query) ||
          scholar.discipline.toLowerCase().includes(query)
        );
      }
      
      return true;
    });
  };

  const filteredScholars = getFilteredScholars();

  // Get unique disciplines
  const disciplines = Array.from(new Set(scholars.map(s => s.discipline))).sort();

  // Handlers
  const handleViewProfile = (scholarId: string) => {
    navigate(`/admin/profile/${scholarId}`);
  };

  const handleMessageScholar = (scholar: Scholar) => {
    setSelectedScholar(scholar);
    setMessageSubject('');
    setMessageBody('');
    setShowMessageModal(true);
  };

  const handleSendMessage = () => {
    if (!selectedScholar) return;
    
    if (!messageSubject.trim() || !messageBody.trim()) {
      showToast('⚠️ Please fill in both subject and message');
      return;
    }

    showToast(`📧 Message sent to ${selectedScholar.name}`);
    setShowMessageModal(false);
    setSelectedScholar(null);
    setMessageSubject('');
    setMessageBody('');
  };

  const handleAssignMentor = (scholar: Scholar) => {
    setSelectedScholar(scholar);
    setSelectedMentor(scholar.mentorName || '');
    setMentorSearchQuery('');
    setShowAssignMentorModal(true);
  };

  const handleAssignMentorConfirm = () => {
    if (!selectedScholar || !selectedMentor) {
      showToast('⚠️ Please select a mentor');
      return;
    }

    setScholars(prev => prev.map(s =>
      s.id === selectedScholar.id
        ? { ...s, mentorAssigned: true, mentorName: selectedMentor }
        : s
    ));

    showToast(`✅ Mentor assigned to ${selectedScholar.name}`);
    setShowAssignMentorModal(false);
    setSelectedScholar(null);
    setSelectedMentor('');
  };

  const handleFlagRisk = (scholar: Scholar) => {
    setSelectedScholar(scholar);
    setRiskReason('');
    setShowFlagRiskModal(true);
  };

  const handleFlagRiskConfirm = () => {
    if (!selectedScholar || !riskReason.trim()) {
      showToast('⚠️ Please provide a reason');
      return;
    }

    setScholars(prev => prev.map(s =>
      s.id === selectedScholar.id
        ? { ...s, status: 'At Risk' as ScholarStatus, riskLevel: 'High' as RiskLevel }
        : s
    ));

    showToast(`⚠️ ${selectedScholar.name} flagged as at risk`);
    setShowFlagRiskModal(false);
    setSelectedScholar(null);
    setRiskReason('');
  };

  const handleArchiveScholar = (scholar: Scholar) => {
    if (!confirm(`Archive ${scholar.name}? They will be removed from the active list.`)) return;

    setScholars(prev => prev.map(s =>
      s.id === scholar.id ? { ...s, status: 'Archived' as ScholarStatus } : s
    ));

    showToast(`🗄️ ${scholar.name} archived`);
  };

  // Filter mentors by search
  const filteredMentors = MOCK_MENTORS.filter(mentor => {
    if (!mentorSearchQuery) return true;
    const query = mentorSearchQuery.toLowerCase();
    return (
      mentor.name.toLowerCase().includes(query) ||
      mentor.discipline.toLowerCase().includes(query) ||
      mentor.expertise.some(e => e.toLowerCase().includes(query))
    );
  });

  // Helper functions
  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
      case 'None': return 'bg-green-100 text-green-700 border-green-200';
      case 'Low': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Medium': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'High': return 'bg-red-100 text-red-700 border-red-200';
    }
  };

  const getStatusColor = (status: ScholarStatus) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-700 border-green-200';
      case 'At Risk': return 'bg-red-100 text-red-700 border-red-200';
      case 'Completed': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Paused': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'Archived': return 'bg-gray-100 text-gray-500 border-gray-200';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 70) return 'bg-green-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <AdminLayout>
      <div className="p-6 max-w-[1800px] mx-auto">
        {/* Toast */}
        {toastMessage && (
          <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
            <CheckCircle className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Scholar Directory</h1>
          <p className="text-gray-600">Single source of truth for all scholars across mentoring, programs, and opportunities</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <button
            onClick={() => setStatusFilter('All')}
            className={`bg-white rounded-xl border-2 p-6 text-left transition-all hover:shadow-lg ${
              statusFilter === 'All' ? 'border-blue-500 shadow-md' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{totalScholars}</p>
            <p className="text-sm font-semibold text-gray-700">Total Scholars</p>
            <p className="text-xs text-gray-500 mt-1">All active + at risk</p>
          </button>

          <button
            onClick={() => setStatusFilter('Active')}
            className={`bg-white rounded-xl border-2 p-6 text-left transition-all hover:shadow-lg ${
              statusFilter === 'Active' ? 'border-green-500 shadow-md' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{activeScholars}</p>
            <p className="text-sm font-semibold text-gray-700">Active Scholars</p>
            <p className="text-xs text-gray-500 mt-1">Engaged and on track</p>
          </button>

          <button
            onClick={() => setStatusFilter('At Risk')}
            className={`bg-white rounded-xl border-2 p-6 text-left transition-all hover:shadow-lg ${
              statusFilter === 'At Risk' ? 'border-red-500 shadow-md' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-red-100 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{atRiskScholars}</p>
            <p className="text-sm font-semibold text-gray-700">At Risk</p>
            <p className="text-xs text-gray-500 mt-1">Need intervention</p>
          </button>

          <button
            onClick={() => setStatusFilter('Completed')}
            className={`bg-white rounded-xl border-2 p-6 text-left transition-all hover:shadow-lg ${
              statusFilter === 'Completed' ? 'border-purple-500 shadow-md' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <GraduationCap className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{completedScholars}</p>
            <p className="text-sm font-semibold text-gray-700">Alumni / Completed</p>
            <p className="text-xs text-gray-500 mt-1">Success stories</p>
          </button>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email, or discipline..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold flex items-center gap-2"
            >
              <Filter className="w-5 h-5" />
              Filters
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Academic Stage</label>
                <select
                  value={stageFilter}
                  onChange={(e) => setStageFilter(e.target.value as AcademicStage | 'All')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="All">All Stages</option>
                  <option value="Undergraduate">Undergraduate</option>
                  <option value="Masters">Masters</option>
                  <option value="PhD">PhD</option>
                  <option value="Postdoc">Postdoc</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Discipline</label>
                <select
                  value={disciplineFilter}
                  onChange={(e) => setDisciplineFilter(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="All">All Disciplines</option>
                  {disciplines.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as ScholarStatus | 'All')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="All">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="At Risk">At Risk</option>
                  <option value="Completed">Completed</option>
                  <option value="Paused">Paused</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Mentor Status</label>
                <select
                  value={mentorFilter}
                  onChange={(e) => setMentorFilter(e.target.value as 'All' | 'Assigned' | 'Unassigned')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="All">All</option>
                  <option value="Assigned">Mentor Assigned</option>
                  <option value="Unassigned">No Mentor</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Scholars Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Scholar Name</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Academic Stage</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Discipline</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Programs</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Mentor</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Progress</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Last Activity</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Risk</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredScholars.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-6 py-12 text-center">
                      <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600">No scholars found</p>
                    </td>
                  </tr>
                ) : (
                  filteredScholars.map(scholar => (
                    <tr key={scholar.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleViewProfile(scholar.id)}
                          className="font-semibold text-blue-600 hover:text-blue-800 hover:underline text-left"
                        >
                          {scholar.name}
                        </button>
                        <p className="text-sm text-gray-500">{scholar.email}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-gray-900">{scholar.academicStage}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-900">{scholar.discipline}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          {scholar.programs.slice(0, 2).map((prog, idx) => (
                            <div key={idx} className="text-xs text-gray-600">{prog}</div>
                          ))}
                          {scholar.programs.length > 2 && (
                            <div className="text-xs text-gray-500">+{scholar.programs.length - 2} more</div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {scholar.mentorAssigned ? (
                          <div>
                            <span className="text-sm font-medium text-gray-900">{scholar.mentorName}</span>
                            <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">✓</span>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-500">No mentor</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                            <div
                              className={`h-2 rounded-full ${getProgressColor(scholar.progress)}`}
                              style={{ width: `${scholar.progress}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-gray-900 w-10">{scholar.progress}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">
                          {new Date(scholar.lastActivity).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getRiskColor(scholar.riskLevel)}`}>
                          {scholar.riskLevel}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleViewProfile(scholar.id)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                            title="View Profile"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleMessageScholar(scholar)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                            title="Message Scholar"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleAssignMentor(scholar)}
                            className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg"
                            title="Assign/Change Mentor"
                          >
                            <UserPlus className="w-4 h-4" />
                          </button>
                          {scholar.status !== 'At Risk' && scholar.status !== 'Archived' && (
                            <button
                              onClick={() => handleFlagRisk(scholar)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                              title="Flag At Risk"
                            >
                              <Flag className="w-4 h-4" />
                            </button>
                          )}
                          {scholar.status !== 'Archived' && (
                            <button
                              onClick={() => handleArchiveScholar(scholar)}
                              className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                              title="Archive Scholar"
                            >
                              <Archive className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Showing <span className="font-semibold">{filteredScholars.length}</span> of <span className="font-semibold">{scholars.filter(s => s.status !== 'Archived').length}</span> scholars
            </p>
          </div>
        </div>

        {/* Assign Mentor Modal */}
        {showAssignMentorModal && selectedScholar && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowAssignMentorModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Assign Mentor</h2>
                    <p className="text-sm text-gray-600 mt-1">For: {selectedScholar.name}</p>
                  </div>
                  <button onClick={() => setShowAssignMentorModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mentor Search */}
                <div className="mt-4 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search mentors by name, discipline, or expertise..."
                    value={mentorSearchQuery}
                    onChange={(e) => setMentorSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="p-6 space-y-3">
                {filteredMentors.map(mentor => (
                  <button
                    key={mentor.id}
                    onClick={() => setSelectedMentor(mentor.name)}
                    className={`w-full text-left p-4 border-2 rounded-xl transition-all ${
                      selectedMentor === mentor.name
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-bold text-gray-900">{mentor.name}</h3>
                          <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-lg font-semibold">
                            {mentor.discipline}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {mentor.expertise.map((exp, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded">
                              {exp}
                            </span>
                          ))}
                        </div>
                        <p className="text-sm text-gray-600 mt-2">
                          {mentor.activeScholarCount} / {mentor.maxCapacity} scholars
                        </p>
                      </div>
                      {selectedMentor === mentor.name && (
                        <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowAssignMentorModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAssignMentorConfirm}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                >
                  Assign Mentor
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Flag At Risk Modal */}
        {showFlagRiskModal && selectedScholar && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowFlagRiskModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
              <div className="border-b border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900">Flag Scholar At Risk</h2>
                <p className="text-sm text-gray-600 mt-1">{selectedScholar.name}</p>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">Provide a reason for flagging this scholar:</p>
                <textarea
                  value={riskReason}
                  onChange={(e) => setRiskReason(e.target.value)}
                  placeholder="e.g., No activity for 2 weeks, missed multiple mentoring sessions, low engagement..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                />
              </div>
              <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowFlagRiskModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleFlagRiskConfirm}
                  className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold"
                >
                  Flag At Risk
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Message Scholar Modal */}
        {showMessageModal && selectedScholar && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowMessageModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
              <div className="border-b border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900">Message Scholar</h2>
                <p className="text-sm text-gray-600 mt-1">{selectedScholar.name}</p>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">Subject:</p>
                <input
                  value={messageSubject}
                  onChange={(e) => setMessageSubject(e.target.value)}
                  placeholder="Enter subject..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-gray-700 mt-4 mb-2">Message:</p>
                <textarea
                  value={messageBody}
                  onChange={(e) => setMessageBody(e.target.value)}
                  placeholder="Enter message..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowMessageModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendMessage}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}