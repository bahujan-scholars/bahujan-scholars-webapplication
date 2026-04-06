import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import {
  BookOpen, Search, Filter, Eye, Check, X, Clock, CheckCircle, XCircle,
  AlertCircle, User, Calendar, FileText, Tag, ChevronDown, ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';

type ProposalStatus = 'pending' | 'approved' | 'rejected';
type CourseCategory = 'graduate-school' | 'research-skills' | 'funding' | 'career' | 'writing' | 'other';

interface Module {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
}

interface CourseProposal {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  level: string;
  type: string;
  discipline: string;
  objectives: string;
  targetAudience: string;
  prerequisites: string;
  estimatedDuration: string;
  rationale: string;
  modules: Module[];
  proposedBy: string;
  proposedByEmail: string;
  proposedDate: string;
  status: ProposalStatus;
  reviewedBy?: string;
  reviewedDate?: string;
  reviewNotes?: string;
}

export default function CourseProposalsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('pending');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProposal, setSelectedProposal] = useState<CourseProposal | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [reviewNotes, setReviewNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  // Mock data
  const [proposals, setProposals] = useState<CourseProposal[]>([
    {
      id: 'prop-1',
      title: 'Navigating the Job Market in Academia',
      description: 'A comprehensive guide to securing tenure-track positions, including CV preparation, job talks, and interview strategies.',
      category: 'career',
      level: 'Advanced',
      type: 'Instructor-Led',
      discipline: 'Academic Career Development',
      objectives: '• Understand the academic job market landscape\n• Craft compelling CVs and cover letters\n• Prepare effective job talks\n• Excel in campus interviews',
      targetAudience: 'PhD candidates in their final years and recent graduates',
      prerequisites: 'Completed or near-completion of PhD',
      estimatedDuration: '15',
      rationale: 'Many Bahujan scholars face unique challenges navigating the academic job market. This course will provide targeted strategies and insights to help them succeed in securing tenure-track positions.',
      modules: [
        {
          id: 'm1',
          title: 'Understanding the Academic Job Market',
          description: 'Market trends, timeline, and expectations',
          estimatedHours: 3
        },
        {
          id: 'm2',
          title: 'Application Materials',
          description: 'CV, cover letter, research & teaching statements',
          estimatedHours: 5
        },
        {
          id: 'm3',
          title: 'The Job Talk',
          description: 'Preparing and delivering an effective presentation',
          estimatedHours: 4
        },
        {
          id: 'm4',
          title: 'Campus Interviews',
          description: 'Strategies for one-on-one and panel interviews',
          estimatedHours: 3
        }
      ],
      proposedBy: 'Dr. Rajesh Kumar',
      proposedByEmail: 'mentor@bahujanscholars.org',
      proposedDate: '2026-01-28',
      status: 'pending'
    },
    {
      id: 'prop-2',
      title: 'Grant Writing for Social Science Research',
      description: 'Learn to write compelling grant proposals for social science research, from federal agencies to private foundations.',
      category: 'funding',
      level: 'Intermediate',
      type: 'Self-Paced',
      discipline: 'Social Sciences',
      objectives: '• Identify appropriate funding sources\n• Understand grant requirements\n• Craft compelling narratives\n• Develop realistic budgets',
      targetAudience: 'Graduate students and early-career researchers in social sciences',
      prerequisites: 'Basic research experience',
      estimatedDuration: '12',
      rationale: 'Securing research funding is critical for graduate students. This course will demystify the grant writing process and provide practical strategies for success.',
      modules: [
        {
          id: 'm1',
          title: 'Finding Funding Opportunities',
          description: 'Federal agencies, foundations, and other sources',
          estimatedHours: 2
        },
        {
          id: 'm2',
          title: 'Understanding the RFP',
          description: 'Analyzing requests for proposals',
          estimatedHours: 2
        },
        {
          id: 'm3',
          title: 'Writing the Narrative',
          description: 'Crafting compelling project descriptions',
          estimatedHours: 5
        },
        {
          id: 'm4',
          title: 'Budget Development',
          description: 'Creating realistic and justified budgets',
          estimatedHours: 3
        }
      ],
      proposedBy: 'Dr. Priya Sharma',
      proposedByEmail: 'priya.sharma@university.edu',
      proposedDate: '2026-01-25',
      status: 'pending'
    },
    {
      id: 'prop-3',
      title: 'Qualitative Data Analysis with NVivo',
      description: 'Hands-on training in qualitative data analysis using NVivo software',
      category: 'research-skills',
      level: 'Intermediate',
      type: 'Hybrid',
      discipline: 'Research Methods',
      objectives: '• Set up and organize qualitative data in NVivo\n• Code and categorize data effectively\n• Generate themes and patterns\n• Create visualizations',
      targetAudience: 'Graduate students conducting qualitative research',
      prerequisites: 'Basic understanding of qualitative research methods',
      estimatedDuration: '10',
      rationale: 'NVivo is an essential tool for qualitative researchers. Providing training will enhance research quality and efficiency.',
      modules: [
        {
          id: 'm1',
          title: 'Introduction to NVivo',
          description: 'Interface, setup, and basic functions',
          estimatedHours: 2
        },
        {
          id: 'm2',
          title: 'Coding Strategies',
          description: 'Open, axial, and selective coding',
          estimatedHours: 4
        },
        {
          id: 'm3',
          title: 'Analysis and Visualization',
          description: 'Generating themes and creating reports',
          estimatedHours: 4
        }
      ],
      proposedBy: 'Dr. Anil Mehta',
      proposedByEmail: 'anil.mehta@university.edu',
      proposedDate: '2026-01-20',
      status: 'approved',
      reviewedBy: 'Admin User',
      reviewedDate: '2026-01-22',
      reviewNotes: 'Excellent proposal. Fills a critical gap in our research methods offerings.'
    },
    {
      id: 'prop-4',
      title: 'Introduction to Python for Data Science',
      description: 'Learn Python programming basics for data analysis and visualization',
      category: 'research-skills',
      level: 'Beginner',
      type: 'Self-Paced',
      discipline: 'Data Science',
      objectives: '• Basic Python syntax\n• Data manipulation with pandas\n• Data visualization\n• Basic statistical analysis',
      targetAudience: 'Graduate students with no programming experience',
      prerequisites: 'None',
      estimatedDuration: '20',
      rationale: 'Programming skills are increasingly essential across disciplines. This course will provide foundational skills.',
      modules: [
        {
          id: 'm1',
          title: 'Python Basics',
          description: 'Syntax, variables, data types',
          estimatedHours: 5
        },
        {
          id: 'm2',
          title: 'Working with Data',
          description: 'Pandas library for data manipulation',
          estimatedHours: 8
        },
        {
          id: 'm3',
          title: 'Visualization',
          description: 'Creating charts with matplotlib and seaborn',
          estimatedHours: 5
        },
        {
          id: 'm4',
          title: 'Statistical Analysis',
          description: 'Basic statistical tests',
          estimatedHours: 2
        }
      ],
      proposedBy: 'Dr. Sunita Rao',
      proposedByEmail: 'sunita.rao@university.edu',
      proposedDate: '2026-01-15',
      status: 'rejected',
      reviewedBy: 'Admin User',
      reviewedDate: '2026-01-18',
      reviewNotes: 'We appreciate the proposal, but this overlaps significantly with our existing "Data Analysis for Researchers" course. Please consider proposing a more advanced Python course instead.'
    }
  ]);

  const getCategoryLabel = (category: CourseCategory): string => {
    const labels: Record<CourseCategory, string> = {
      'graduate-school': 'Graduate School',
      'research-skills': 'Research Skills',
      'funding': 'Funding & Fellowships',
      'career': 'Career Development',
      'writing': 'Academic Writing',
      'other': 'Other'
    };
    return labels[category];
  };

  const getCategoryColor = (category: CourseCategory): string => {
    const colors: Record<CourseCategory, string> = {
      'graduate-school': 'bg-blue-100 text-blue-800 border-blue-200',
      'research-skills': 'bg-purple-100 text-purple-800 border-purple-200',
      'funding': 'bg-green-100 text-green-800 border-green-200',
      'career': 'bg-amber-100 text-amber-800 border-amber-200',
      'writing': 'bg-maroon-100 text-maroon-800 border-maroon-200',
      'other': 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colors[category];
  };

  const getStatusColor = (status: ProposalStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
    }
  };

  const getStatusIcon = (status: ProposalStatus) => {
    switch (status) {
      case 'pending':
        return Clock;
      case 'approved':
        return CheckCircle;
      case 'rejected':
        return XCircle;
    }
  };

  const filteredProposals = proposals.filter(proposal => {
    if (statusFilter !== 'all' && proposal.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && proposal.category !== categoryFilter) return false;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        proposal.title.toLowerCase().includes(query) ||
        proposal.proposedBy.toLowerCase().includes(query) ||
        proposal.description.toLowerCase().includes(query)
      );
    }
    
    return true;
  });

  const stats = {
    pending: proposals.filter(p => p.status === 'pending').length,
    approved: proposals.filter(p => p.status === 'approved').length,
    rejected: proposals.filter(p => p.status === 'rejected').length,
    total: proposals.length
  };

  const handleViewDetails = (proposal: CourseProposal) => {
    setSelectedProposal(proposal);
    setShowDetailsModal(true);
  };

  const handleApproveProposal = () => {
    if (selectedProposal) {
      setProposals(proposals.map(p => 
        p.id === selectedProposal.id 
          ? {
              ...p,
              status: 'approved',
              reviewedBy: 'Admin User',
              reviewedDate: new Date().toISOString().split('T')[0],
              reviewNotes
            }
          : p
      ));
      toast.success(`Course proposal "${selectedProposal.title}" approved!`);
      setShowApproveModal(false);
      setShowDetailsModal(false);
      setReviewNotes('');
      setSelectedProposal(null);
    }
  };

  const handleRejectProposal = () => {
    if (!rejectionReason.trim()) {
      toast.error('Please provide a reason for rejection');
      return;
    }

    if (selectedProposal) {
      setProposals(proposals.map(p => 
        p.id === selectedProposal.id 
          ? {
              ...p,
              status: 'rejected',
              reviewedBy: 'Admin User',
              reviewedDate: new Date().toISOString().split('T')[0],
              reviewNotes: rejectionReason
            }
          : p
      ));
      toast.success(`Course proposal "${selectedProposal.title}" rejected.`);
      setShowRejectModal(false);
      setShowDetailsModal(false);
      setRejectionReason('');
      setSelectedProposal(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Course Proposals</h1>
          <p className="text-gray-600">Review and manage course proposals from mentors and scholars</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="w-5 h-5 text-yellow-700" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
                <p className="text-sm font-semibold text-gray-700">Pending Review</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-700" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.approved}</p>
                <p className="text-sm font-semibold text-gray-700">Approved</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-red-100 rounded-lg">
                <XCircle className="w-5 h-5 text-red-700" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.rejected}</p>
                <p className="text-sm font-semibold text-gray-700">Rejected</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOpen className="w-5 h-5 text-blue-700" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                <p className="text-sm font-semibold text-gray-700">Total Proposals</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search proposals by title, mentor, or content..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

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

          {showFilters && (
            <div className="grid md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-200">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Categories</option>
                  <option value="graduate-school">Graduate School</option>
                  <option value="research-skills">Research Skills</option>
                  <option value="funding">Funding & Fellowships</option>
                  <option value="career">Career Development</option>
                  <option value="writing">Academic Writing</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Proposals List */}
        {filteredProposals.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No proposals found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProposals.map(proposal => {
              const StatusIcon = getStatusIcon(proposal.status);
              const totalHours = proposal.modules.reduce((sum, m) => sum + m.estimatedHours, 0);

              return (
                <div
                  key={proposal.id}
                  className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-5">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${getCategoryColor(proposal.category)}`}>
                      <BookOpen className="w-7 h-7" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1 pr-4">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{proposal.title}</h3>
                          <p className="text-gray-600 line-clamp-2 mb-3">{proposal.description}</p>
                        </div>

                        <div className="flex flex-col gap-2 items-end">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold border ${getStatusColor(proposal.status)}`}>
                            <StatusIcon className="w-4 h-4" />
                            {proposal.status.charAt(0).toUpperCase() + proposal.status.slice(1)}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border ${getCategoryColor(proposal.category)}`}>
                          <Tag className="w-3.5 h-3.5" />
                          {getCategoryLabel(proposal.category)}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border bg-gray-100 text-gray-800 border-gray-200">
                          {proposal.level}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border bg-gray-100 text-gray-800 border-gray-200">
                          {proposal.type}
                        </span>
                      </div>

                      <div className="grid md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-gray-200">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Proposed By</p>
                          <p className="text-sm font-semibold text-gray-900">{proposal.proposedBy}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Date Submitted</p>
                          <p className="text-sm font-semibold text-gray-900">{formatDate(proposal.proposedDate)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Modules</p>
                          <p className="text-sm font-semibold text-gray-900">{proposal.modules.length}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Total Duration</p>
                          <p className="text-sm font-semibold text-gray-900">{totalHours}h</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleViewDetails(proposal)}
                          className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 text-sm font-medium"
                        >
                          <Eye className="w-4 h-4" />
                          View Details
                        </button>

                        {proposal.status === 'pending' && (
                          <>
                            <button
                              onClick={() => {
                                setSelectedProposal(proposal);
                                setShowApproveModal(true);
                              }}
                              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium"
                            >
                              <Check className="w-4 h-4" />
                              Approve
                            </button>
                            <button
                              onClick={() => {
                                setSelectedProposal(proposal);
                                setShowRejectModal(true);
                              }}
                              className="flex items-center gap-2 px-4 py-2 border-2 border-red-300 text-red-700 rounded-lg hover:bg-red-50 text-sm font-medium"
                            >
                              <X className="w-4 h-4" />
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Details Modal */}
        {showDetailsModal && selectedProposal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedProposal.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">Proposed by {selectedProposal.proposedBy}</p>
                </div>
                <button
                  onClick={() => {
                    setShowDetailsModal(false);
                    setSelectedProposal(null);
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Status Badge */}
                <div>
                  {(() => {
                    const StatusIcon = getStatusIcon(selectedProposal.status);
                    return (
                      <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border ${getStatusColor(selectedProposal.status)}`}>
                        <StatusIcon className="w-5 h-5" />
                        {selectedProposal.status.charAt(0).toUpperCase() + selectedProposal.status.slice(1)}
                      </span>
                    );
                  })()}
                </div>

                {/* Basic Info */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                  <p className="text-gray-700">{selectedProposal.description}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Category</h4>
                    <p className="text-gray-700">{getCategoryLabel(selectedProposal.category)}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Level</h4>
                    <p className="text-gray-700">{selectedProposal.level}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Type</h4>
                    <p className="text-gray-700">{selectedProposal.type}</p>
                  </div>
                </div>

                {selectedProposal.discipline && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Discipline</h4>
                    <p className="text-gray-700">{selectedProposal.discipline}</p>
                  </div>
                )}

                {selectedProposal.objectives && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Learning Objectives</h4>
                    <p className="text-gray-700 whitespace-pre-line">{selectedProposal.objectives}</p>
                  </div>
                )}

                {selectedProposal.targetAudience && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Target Audience</h4>
                    <p className="text-gray-700">{selectedProposal.targetAudience}</p>
                  </div>
                )}

                {selectedProposal.prerequisites && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Prerequisites</h4>
                    <p className="text-gray-700">{selectedProposal.prerequisites}</p>
                  </div>
                )}

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Course Rationale</h4>
                  <p className="text-gray-700">{selectedProposal.rationale}</p>
                </div>

                {/* Modules */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Course Modules ({selectedProposal.modules.length})</h4>
                  <div className="space-y-3">
                    {selectedProposal.modules.map((module, index) => (
                      <div key={module.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <div className="flex items-center justify-center w-8 h-8 bg-blue-900 text-white rounded-lg font-bold text-sm flex-shrink-0">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <h5 className="font-bold text-gray-900 mb-1">{module.title}</h5>
                            {module.description && (
                              <p className="text-sm text-gray-600 mb-2">{module.description}</p>
                            )}
                            <p className="text-xs text-gray-500">
                              Estimated: {module.estimatedHours} hours
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Proposal Info */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-3">Proposal Information</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Proposed By</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedProposal.proposedBy}</p>
                      <p className="text-xs text-gray-500">{selectedProposal.proposedByEmail}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Date Submitted</p>
                      <p className="text-sm font-semibold text-gray-900">{formatDate(selectedProposal.proposedDate)}</p>
                    </div>
                    {selectedProposal.reviewedBy && (
                      <>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Reviewed By</p>
                          <p className="text-sm font-semibold text-gray-900">{selectedProposal.reviewedBy}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Review Date</p>
                          <p className="text-sm font-semibold text-gray-900">{selectedProposal.reviewedDate && formatDate(selectedProposal.reviewedDate)}</p>
                        </div>
                      </>
                    )}
                  </div>
                  {selectedProposal.reviewNotes && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs text-gray-500 mb-1">Review Notes</p>
                      <p className="text-sm text-gray-700">{selectedProposal.reviewNotes}</p>
                    </div>
                  )}
                </div>
              </div>

              {selectedProposal.status === 'pending' && (
                <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3 bg-gray-50">
                  <button
                    onClick={() => {
                      setShowDetailsModal(false);
                      setShowRejectModal(true);
                    }}
                    className="flex items-center gap-2 px-5 py-2.5 border-2 border-red-300 text-red-700 rounded-lg hover:bg-red-50 font-medium"
                  >
                    <X className="w-4 h-4" />
                    Reject Proposal
                  </button>
                  <button
                    onClick={() => {
                      setShowDetailsModal(false);
                      setShowApproveModal(true);
                    }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                  >
                    <Check className="w-4 h-4" />
                    Approve Proposal
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Approve Modal */}
        {showApproveModal && selectedProposal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900">Approve Course Proposal</h3>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-gray-700">
                  You are about to approve the course proposal <strong>"{selectedProposal.title}"</strong> by {selectedProposal.proposedBy}.
                </p>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Review Notes (Optional)
                  </label>
                  <textarea
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                    placeholder="Add any notes or feedback for the proposer..."
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-800">
                    Once approved, this course will be added to the platform and the proposer will be notified.
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">
                <button
                  onClick={() => {
                    setShowApproveModal(false);
                    setReviewNotes('');
                  }}
                  className="px-5 py-2.5 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApproveProposal}
                  className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                >
                  <Check className="w-4 h-4" />
                  Approve Proposal
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Reject Modal */}
        {showRejectModal && selectedProposal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900">Reject Course Proposal</h3>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-gray-700">
                  You are about to reject the course proposal <strong>"{selectedProposal.title}"</strong> by {selectedProposal.proposedBy}.
                </p>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Rejection Reason <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Please provide a clear reason for rejection to help the proposer understand..."
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-sm text-red-800">
                    The proposer will be notified of the rejection along with your feedback. Please provide constructive feedback.
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">
                <button
                  onClick={() => {
                    setShowRejectModal(false);
                    setRejectionReason('');
                  }}
                  className="px-5 py-2.5 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRejectProposal}
                  className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium"
                >
                  <X className="w-4 h-4" />
                  Reject Proposal
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
