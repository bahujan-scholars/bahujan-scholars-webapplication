import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import {
  Sparkles, Clock, Archive as ArchiveIcon, Plus, Search,
  Eye, Edit, X, CheckCircle, ExternalLink, ThumbsUp, ThumbsDown,
  Calendar, FileText, AlertCircle, Star,
  Globe, Users, UserCheck, Bot, Link as LinkIcon, Tag,
  StarOff
} from 'lucide-react';

type OpportunityType = 'Fellowship' | 'Scholarship' | 'Job' | 'Conference' | 'Research Call' | 'Grant' | 'Postdoc' | 'Summer Program';
type AcademicLevel = 'Undergraduate' | 'Masters' | 'PhD' | 'Postdoc' | 'Early Career' | 'All Levels';
type VisibilityType = 'Public' | 'Mentees Only' | 'Verified Scholars';
type OpportunityStatus = 'AI Suggestion' | 'Published' | 'Archived' | 'Rejected';

interface Opportunity {
  id: string;
  title: string;
  organization: string;
  type: OpportunityType;
  description: string;
  eligibility: string;
  academicLevel: AcademicLevel;
  discipline: string;
  deadline: string;
  applicationLink: string;
  visibility?: VisibilityType;
  status: OpportunityStatus;
  aiTags: string[];
  aiSource: string;
  crawlDate: string;
  lastUpdated?: string;
  featured?: boolean;
  funding?: string;
  location?: string;
  reviewedBy?: string;
  reviewedDate?: string;
  rejectionReason?: string;
}

// Initial mock data
const INITIAL_DATA: Opportunity[] = [
  // AI Suggestions (4 items)
  {
    id: 'ai1',
    title: 'Mellon Foundation Dissertation Fellowship in Social Justice',
    organization: 'Andrew W. Mellon Foundation',
    type: 'Fellowship',
    description: 'The Mellon Foundation offers dissertation completion fellowships to PhD candidates working on social justice-oriented research in the humanities and interpretive social sciences.',
    eligibility: 'PhD candidates who have completed all requirements except dissertation. Research must address issues of equity, justice, or social change.',
    academicLevel: 'PhD',
    discipline: 'Humanities',
    deadline: '2026-03-15',
    applicationLink: 'https://mellonfoundation.org/grants/dissertation-fellowship',
    status: 'AI Suggestion',
    aiTags: ['Social Justice', 'Humanities', 'Dissertation', 'Full Funding', 'Equity Focus'],
    aiSource: 'mellonfoundation.org',
    crawlDate: '2026-01-22',
    funding: '$60,000 stipend',
    location: 'US institutions'
  },
  {
    id: 'ai2',
    title: 'Ford Foundation Predoctoral Fellowship',
    organization: 'National Academies of Sciences',
    type: 'Fellowship',
    description: 'Supports individuals committed to a career in teaching and research at the college or university level who are well-prepared to use diversity as a resource for enriching the education of all students.',
    eligibility: 'U.S. citizens or nationals pursuing research-based PhD or ScD degrees. Must demonstrate commitment to diversity and inclusion in higher education.',
    academicLevel: 'PhD',
    discipline: 'All Disciplines',
    deadline: '2026-02-28',
    applicationLink: 'https://nrf.org/ford-fellowships',
    status: 'AI Suggestion',
    aiTags: ['Diversity', 'PhD Funding', 'Research', 'Teaching Career', 'Full Support'],
    aiSource: 'nrf.org',
    crawlDate: '2026-01-20',
    funding: '$27,000 annual stipend + tuition',
    location: 'US institutions'
  },
  {
    id: 'ai3',
    title: 'European Research Council Starting Grant',
    organization: 'European Research Council',
    type: 'Grant',
    description: 'Supports excellent researchers of any nationality who have 2-7 years of experience since PhD completion and want to establish independent research teams in Europe.',
    eligibility: 'Early-career researchers with promising scientific track record. Open to any research field.',
    academicLevel: 'Early Career',
    discipline: 'All Disciplines',
    deadline: '2026-04-10',
    applicationLink: 'https://erc.europa.eu/apply-grant/starting-grant',
    status: 'AI Suggestion',
    aiTags: ['Research Grant', 'Europe', 'Independent Research', 'Early Career', 'High Funding'],
    aiSource: 'erc.europa.eu',
    crawlDate: '2026-01-21',
    funding: 'Up to €1.5 million',
    location: 'European institutions'
  },
  {
    id: 'ai4',
    title: 'NSF Graduate Research Fellowship Program',
    organization: 'National Science Foundation',
    type: 'Fellowship',
    description: 'Recognizes and supports outstanding graduate students pursuing research-based master\'s and doctoral degrees in STEM and social sciences.',
    eligibility: 'U.S. citizens or permanent residents in first or second year of graduate school in NSF-supported fields.',
    academicLevel: 'Masters',
    discipline: 'Computer Science',
    deadline: '2026-03-25',
    applicationLink: 'https://www.nsfgrfp.org/',
    status: 'AI Suggestion',
    aiTags: ['STEM', 'Graduate Funding', 'Research', 'NSF', 'Annual Stipend'],
    aiSource: 'nsf.gov',
    crawlDate: '2026-01-23',
    funding: '$37,000 annual stipend',
    location: 'US institutions'
  },

  // Published (3 items)
  {
    id: 'pub1',
    title: 'Gates Cambridge Scholarship',
    organization: 'University of Cambridge',
    type: 'Scholarship',
    description: 'Full scholarships for outstanding students from outside the UK to pursue postgraduate study at Cambridge, with a preference for those with leadership potential and commitment to improving the lives of others.',
    eligibility: 'International students (non-UK) applying for full-time postgraduate degrees at Cambridge. Must demonstrate academic excellence, leadership, and commitment to social impact.',
    academicLevel: 'Masters',
    discipline: 'All Disciplines',
    deadline: '2026-05-15',
    applicationLink: 'https://www.gatescambridge.org/',
    visibility: 'Public',
    status: 'Published',
    featured: true,
    aiTags: ['International', 'Full Funding', 'Cambridge', 'Leadership', 'Social Impact'],
    aiSource: 'gatescambridge.org',
    crawlDate: '2025-11-10',
    lastUpdated: '2026-01-15',
    funding: 'Full cost of study + living allowance',
    location: 'University of Cambridge, UK',
    reviewedBy: 'Admin',
    reviewedDate: '2025-11-15'
  },
  {
    id: 'pub2',
    title: 'Chevening Scholarships',
    organization: 'UK Foreign, Commonwealth & Development Office',
    type: 'Scholarship',
    description: 'UK government\'s global scholarship programme for future leaders, offering full financial support for one-year master\'s degrees in any subject at UK universities.',
    eligibility: 'Citizens of Chevening-eligible countries with at least 2 years work experience and strong academic background.',
    academicLevel: 'Masters',
    discipline: 'All Disciplines',
    deadline: '2026-06-01',
    applicationLink: 'https://www.chevening.org/',
    visibility: 'Mentees Only',
    status: 'Published',
    featured: false,
    aiTags: ['UK', 'Master\'s', 'Leadership', 'International', 'Full Funding'],
    aiSource: 'chevening.org',
    crawlDate: '2025-09-20',
    lastUpdated: '2026-01-10',
    funding: 'Full tuition + living costs',
    location: 'UK universities',
    reviewedBy: 'Admin',
    reviewedDate: '2025-09-25'
  },
  {
    id: 'pub3',
    title: 'Ambedkar International Conference on Social Justice',
    organization: 'Centre for the Study of Social Exclusion',
    type: 'Conference',
    description: 'Annual international conference bringing together scholars, activists, and practitioners working on caste, social exclusion, and justice movements.',
    eligibility: 'Graduate students, faculty, and independent researchers. Paper presentations and panel proposals welcome.',
    academicLevel: 'All Levels',
    discipline: 'Social Sciences',
    deadline: '2026-04-01',
    applicationLink: 'https://example.com/ambedkar-conf',
    visibility: 'Verified Scholars',
    status: 'Published',
    featured: false,
    aiTags: ['Conference', 'Caste Studies', 'Social Justice', 'International', 'Ambedkarite'],
    aiSource: 'socialexclusion.org',
    crawlDate: '2025-12-15',
    lastUpdated: '2026-01-10',
    funding: 'Travel grants available',
    location: 'New Delhi, India (Hybrid)',
    reviewedBy: 'Admin',
    reviewedDate: '2025-12-20'
  },

  // Archived/Rejected (2 items)
  {
    id: 'arch1',
    title: 'Rhodes Scholarship',
    organization: 'Rhodes Trust',
    type: 'Scholarship',
    description: 'Postgraduate awards for international students to study at Oxford.',
    eligibility: 'Outstanding students from eligible countries.',
    academicLevel: 'Masters',
    discipline: 'All Disciplines',
    deadline: '2025-12-01',
    applicationLink: 'https://www.rhodeshouse.ox.ac.uk/',
    status: 'Archived',
    aiTags: ['International', 'Oxford', 'Prestigious'],
    aiSource: 'rhodeshouse.ox.ac.uk',
    crawlDate: '2025-08-10',
    funding: 'Full funding',
    location: 'Oxford, UK',
    reviewedBy: 'Admin',
    reviewedDate: '2025-08-15'
  },
  {
    id: 'rej1',
    title: 'Generic Corporate Fellowship',
    organization: 'Tech Corp',
    type: 'Fellowship',
    description: 'Fellowship for computer science students.',
    eligibility: 'CS majors.',
    academicLevel: 'Masters',
    discipline: 'Computer Science',
    deadline: '2026-05-01',
    applicationLink: 'https://example.com',
    status: 'Rejected',
    aiTags: ['Tech', 'CS'],
    aiSource: 'techcorp.com',
    crawlDate: '2026-01-18',
    rejectionReason: 'Not aligned with social justice mission. No clear diversity or equity focus.',
    reviewedBy: 'Admin',
    reviewedDate: '2026-01-19'
  }
];

export default function CommunityOpportunitiesPage() {
  // STATE
  const [opportunities, setOpportunities] = useState<Opportunity[]>(INITIAL_DATA);
  const [activeTab, setActiveTab] = useState<'suggestions' | 'published' | 'archived'>('suggestions');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal states
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  // Toast
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Filter opportunities by status
  const aiSuggestions = opportunities.filter(o => o.status === 'AI Suggestion');
  const published = opportunities.filter(o => o.status === 'Published');
  const archivedRejected = opportunities.filter(o => o.status === 'Archived' || o.status === 'Rejected');

  // Get current list based on active tab
  const getCurrentList = () => {
    switch (activeTab) {
      case 'suggestions':
        return aiSuggestions;
      case 'published':
        return published;
      case 'archived':
        return archivedRejected;
    }
  };

  // Filter by search
  const filteredList = getCurrentList().filter(opp => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      opp.title.toLowerCase().includes(query) ||
      opp.organization.toLowerCase().includes(query) ||
      opp.description.toLowerCase().includes(query) ||
      opp.aiTags.some(tag => tag.toLowerCase().includes(query))
    );
  });

  // HANDLERS
  const handleApproveClick = (opp: Opportunity) => {
    setSelectedOpportunity(opp);
    setShowApproveModal(true);
  };

  const handleApproveConfirm = () => {
    if (!selectedOpportunity) return;

    console.log('🟢 APPROVING:', selectedOpportunity.title);

    // Update state - move from AI Suggestion to Published
    setOpportunities(prev => prev.map(opp =>
      opp.id === selectedOpportunity.id
        ? {
            ...opp,
            status: 'Published' as OpportunityStatus,
            visibility: 'Mentees Only' as VisibilityType,
            reviewedBy: 'Admin',
            reviewedDate: new Date().toISOString().split('T')[0],
            lastUpdated: new Date().toISOString().split('T')[0]
          }
        : opp
    ));

    showToast('✅ Opportunity published successfully!');
    setShowApproveModal(false);
    setSelectedOpportunity(null);

    // Auto-switch to Published tab
    setTimeout(() => {
      setActiveTab('published');
    }, 500);
  };

  const handleRejectClick = (opp: Opportunity) => {
    setSelectedOpportunity(opp);
    setShowRejectModal(true);
    setRejectionReason('');
  };

  const handleRejectConfirm = () => {
    if (!selectedOpportunity || !rejectionReason.trim()) {
      showToast('⚠️ Please provide a rejection reason');
      return;
    }

    console.log('🔴 REJECTING:', selectedOpportunity.title);

    // Update state - move from AI Suggestion to Rejected
    setOpportunities(prev => prev.map(opp =>
      opp.id === selectedOpportunity.id
        ? {
            ...opp,
            status: 'Rejected' as OpportunityStatus,
            rejectionReason: rejectionReason,
            reviewedBy: 'Admin',
            reviewedDate: new Date().toISOString().split('T')[0]
          }
        : opp
    ));

    showToast('❌ Opportunity rejected and moved to archive');
    setShowRejectModal(false);
    setSelectedOpportunity(null);
    setRejectionReason('');
    // Stay on AI Suggestions tab
  };

  const handleArchiveClick = (opp: Opportunity) => {
    console.log('📦 ARCHIVING:', opp.title);

    setOpportunities(prev => prev.map(o =>
      o.id === opp.id
        ? { ...o, status: 'Archived' as OpportunityStatus }
        : o
    ));

    showToast('📦 Opportunity archived');
  };

  const handleToggleFeature = (opp: Opportunity) => {
    setOpportunities(prev => prev.map(o =>
      o.id === opp.id ? { ...o, featured: !o.featured } : o
    ));

    if (opp.featured) {
      showToast('⭐ Removed from featured');
    } else {
      showToast('⭐ Marked as featured');
    }
  };

  const handleViewDetails = (opp: Opportunity) => {
    setSelectedOpportunity(opp);
    setShowViewModal(true);
  };

  // Helper functions
  const getTypeColor = (type: OpportunityType) => {
    switch (type) {
      case 'Fellowship':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Scholarship':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Job':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Conference':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Research Call':
        return 'bg-pink-100 text-pink-700 border-pink-200';
      case 'Grant':
        return 'bg-indigo-100 text-indigo-700 border-indigo-200';
      case 'Postdoc':
        return 'bg-teal-100 text-teal-700 border-teal-200';
      case 'Summer Program':
        return 'bg-cyan-100 text-cyan-700 border-cyan-200';
    }
  };

  const getVisibilityIcon = (visibility?: VisibilityType) => {
    if (!visibility) return null;
    switch (visibility) {
      case 'Public':
        return <Globe className="w-4 h-4" />;
      case 'Mentees Only':
        return <Users className="w-4 h-4" />;
      case 'Verified Scholars':
        return <UserCheck className="w-4 h-4" />;
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 max-w-[1600px] mx-auto">
        {/* Toast */}
        {toastMessage && (
          <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
            <CheckCircle className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-gray-900">Community & Opportunities</h1>
            <div className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-sm font-semibold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              AI-Powered
            </div>
          </div>
          <p className="text-gray-600">
            Opportunities automatically discovered by AI and curated for Bahujan scholars
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <button
            onClick={() => setActiveTab('suggestions')}
            className={`bg-white rounded-xl border-2 p-6 text-left transition-all hover:shadow-lg ${
              activeTab === 'suggestions' ? 'border-purple-500 shadow-md' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{aiSuggestions.length}</p>
            <p className="text-sm font-semibold text-gray-700">AI Suggestions</p>
            <p className="text-xs text-gray-500 mt-1">Pending your review</p>
          </button>

          <button
            onClick={() => setActiveTab('published')}
            className={`bg-white rounded-xl border-2 p-6 text-left transition-all hover:shadow-lg ${
              activeTab === 'published' ? 'border-green-500 shadow-md' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{published.length}</p>
            <p className="text-sm font-semibold text-gray-700">Published</p>
            <p className="text-xs text-gray-500 mt-1">Live for scholars</p>
          </button>

          <button
            onClick={() => setActiveTab('archived')}
            className={`bg-white rounded-xl border-2 p-6 text-left transition-all hover:shadow-lg ${
              activeTab === 'archived' ? 'border-gray-500 shadow-md' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gray-100 rounded-lg">
                <ArchiveIcon className="w-6 h-6 text-gray-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{archivedRejected.length}</p>
            <p className="text-sm font-semibold text-gray-700">Archived / Rejected</p>
            <p className="text-xs text-gray-500 mt-1">For audit</p>
          </button>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search opportunities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Opportunities List */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              {activeTab === 'suggestions' && 'AI Suggestions (Pending Review)'}
              {activeTab === 'published' && 'Published Opportunities'}
              {activeTab === 'archived' && 'Archived / Rejected Opportunities'}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {filteredList.length} {filteredList.length === 1 ? 'opportunity' : 'opportunities'}
            </p>
          </div>

          {filteredList.length === 0 ? (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No opportunities found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredList.map(opp => (
                <div key={opp.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        {opp.featured && (
                          <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                        )}
                        <h3 className="text-lg font-bold text-gray-900">{opp.title}</h3>
                      </div>

                      <p className="text-gray-700 mb-2">{opp.organization}</p>

                      <div className="flex items-center gap-4 mb-4">
                        <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold border ${getTypeColor(opp.type)}`}>
                          {opp.type}
                        </span>
                        <span className="text-sm text-gray-600 flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Deadline: {new Date(opp.deadline).toLocaleDateString()}
                        </span>
                        {opp.visibility && (
                          <span className="text-sm text-gray-600 flex items-center gap-1">
                            {getVisibilityIcon(opp.visibility)}
                            {opp.visibility}
                          </span>
                        )}
                        {opp.status === 'Rejected' && (
                          <span className="px-2.5 py-1 text-xs font-semibold rounded-full border bg-red-100 text-red-700 border-red-200">
                            Rejected
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {opp.aiTags.slice(0, 4).map((tag, idx) => (
                          <span key={idx} className="px-2 py-1 bg-purple-50 text-purple-700 rounded text-xs font-medium border border-purple-100">
                            {tag}
                          </span>
                        ))}
                        {opp.aiTags.length > 4 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                            +{opp.aiTags.length - 4} more
                          </span>
                        )}
                      </div>

                      {opp.status === 'Rejected' && opp.rejectionReason && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                          <p className="text-sm font-semibold text-red-900">Rejection Reason:</p>
                          <p className="text-sm text-red-800">{opp.rejectionReason}</p>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-2 ml-6">
                      <button
                        onClick={() => handleViewDetails(opp)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-sm flex items-center gap-2 whitespace-nowrap"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>

                      {/* AI Suggestion Buttons */}
                      {opp.status === 'AI Suggestion' && (
                        <>
                          <button
                            onClick={() => handleApproveClick(opp)}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold text-sm flex items-center gap-2"
                          >
                            <ThumbsUp className="w-4 h-4" />
                            Approve
                          </button>
                          <button
                            onClick={() => handleRejectClick(opp)}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold text-sm flex items-center gap-2"
                          >
                            <ThumbsDown className="w-4 h-4" />
                            Reject
                          </button>
                        </>
                      )}

                      {/* Published Buttons */}
                      {opp.status === 'Published' && (
                        <>
                          <button
                            onClick={() => handleToggleFeature(opp)}
                            className="px-4 py-2 border border-amber-300 text-amber-700 rounded-lg hover:bg-amber-50 font-semibold text-sm flex items-center gap-2"
                          >
                            {opp.featured ? <StarOff className="w-4 h-4" /> : <Star className="w-4 h-4" />}
                            {opp.featured ? 'Unfeature' : 'Feature'}
                          </button>
                          <button
                            onClick={() => handleArchiveClick(opp)}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold text-sm flex items-center gap-2"
                          >
                            <ArchiveIcon className="w-4 h-4" />
                            Archive
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Approve Modal */}
        {showApproveModal && selectedOpportunity && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowApproveModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
              <div className="border-b border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900">Publish this opportunity?</h2>
              </div>
              <div className="p-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <p className="text-green-900 font-semibold mb-1">✅ Confirm Publication</p>
                  <p className="text-sm text-green-700">
                    This will publish "{selectedOpportunity.title}" and make it visible to scholars on the platform.
                  </p>
                </div>
                <div className="text-sm text-gray-600">
                  <p className="font-semibold">Organization: {selectedOpportunity.organization}</p>
                  <p>Type: {selectedOpportunity.type}</p>
                  <p>Deadline: {new Date(selectedOpportunity.deadline).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowApproveModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApproveConfirm}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
                >
                  Publish
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Reject Modal */}
        {showRejectModal && selectedOpportunity && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowRejectModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
              <div className="border-b border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900">Reject Opportunity</h2>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">Provide a reason for rejecting "{selectedOpportunity.title}":</p>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="e.g., Not aligned with social justice mission, unclear eligibility, etc."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                />
              </div>
              <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowRejectModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRejectConfirm}
                  className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        )}

        {/* View Details Modal */}
        {showViewModal && selectedOpportunity && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowViewModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedOpportunity.title}</h2>
                    <p className="text-sm text-gray-600 mt-1">{selectedOpportunity.organization}</p>
                  </div>
                  <button onClick={() => setShowViewModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Type</p>
                    <span className={`inline-block px-3 py-1.5 rounded-lg text-sm font-semibold border ${getTypeColor(selectedOpportunity.type)}`}>
                      {selectedOpportunity.type}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Deadline</p>
                    <p className="font-semibold text-gray-900">{new Date(selectedOpportunity.deadline).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Academic Level</p>
                    <p className="font-semibold text-gray-900">{selectedOpportunity.academicLevel}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Discipline</p>
                    <p className="font-semibold text-gray-900">{selectedOpportunity.discipline}</p>
                  </div>
                </div>

                {/* AI Tags */}
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2">AI-Generated Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedOpportunity.aiTags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium border border-purple-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description and Eligibility */}
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-white rounded-xl border border-gray-200 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Description
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{selectedOpportunity.description}</p>

                    {selectedOpportunity.funding && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <p className="text-sm font-semibold text-gray-700 mb-1">Funding</p>
                        <p className="text-gray-900 font-medium">{selectedOpportunity.funding}</p>
                      </div>
                    )}

                    {selectedOpportunity.location && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <p className="text-sm font-semibold text-gray-700 mb-1">Location</p>
                        <p className="text-gray-900">{selectedOpportunity.location}</p>
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-xl border border-gray-200 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" />
                      Eligibility Criteria
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{selectedOpportunity.eligibility}</p>
                  </div>
                </div>

                {/* Application Link */}
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <LinkIcon className="w-5 h-5" />
                    External Application Link
                  </h3>
                  <a
                    href={selectedOpportunity.applicationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit Application Portal
                  </a>
                  <p className="text-sm text-gray-500 mt-3 break-all">{selectedOpportunity.applicationLink}</p>
                </div>

                {/* AI Metadata */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Bot className="w-5 h-5" />
                    AI Discovery Metadata
                  </h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-1">Source Website</p>
                      <p className="text-gray-900 font-mono text-sm">{selectedOpportunity.aiSource}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-1">Crawl Date</p>
                      <p className="text-gray-900">{new Date(selectedOpportunity.crawlDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                    </div>
                    {selectedOpportunity.reviewedBy && (
                      <>
                        <div>
                          <p className="text-sm font-semibold text-gray-700 mb-1">Reviewed By</p>
                          <p className="text-gray-900">{selectedOpportunity.reviewedBy}</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-700 mb-1">Review Date</p>
                          <p className="text-gray-900">{selectedOpportunity.reviewedDate && new Date(selectedOpportunity.reviewedDate).toLocaleDateString()}</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Rejection Reason */}
                {selectedOpportunity.status === 'Rejected' && selectedOpportunity.rejectionReason && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-red-900 mb-2">Rejection Reason</h3>
                    <p className="text-red-800">{selectedOpportunity.rejectionReason}</p>
                  </div>
                )}
              </div>

              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6">
                <button
                  onClick={() => setShowViewModal(false)}
                  className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
