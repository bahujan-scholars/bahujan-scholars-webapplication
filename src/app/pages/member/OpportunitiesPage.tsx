import { MemberLayout } from '@/app/components/MemberLayout';
import { Lightbulb, Bookmark, ExternalLink, Calendar, Clock, CheckCircle, X, Sparkles, Lock } from 'lucide-react';
import { useState } from 'react';

export default function OpportunitiesPage() {
  const [savedOpportunities, setSavedOpportunities] = useState<number[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'recommended'>('all');
  const [selectedOpportunity, setSelectedOpportunity] = useState<any>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const opportunities = [
    {
      id: 1,
      title: 'NSF Graduate Research Fellowship',
      type: 'Fellowship',
      deadline: '2026-02-15',
      amount: '$37,000/year',
      duration: '3 years',
      requiresScholar: false,
      recommended: true,
      organization: 'National Science Foundation',
      description: 'The NSF Graduate Research Fellowship Program recognizes and supports outstanding graduate students in NSF-supported STEM disciplines.',
      eligibility: ['US Citizen or Permanent Resident', 'Enrolled in or applying to graduate program', 'Pursuing research-based degree'],
      benefits: ['Annual stipend of $37,000', 'Cost of education allowance of $16,000', 'Professional development opportunities']
    },
    {
      id: 2,
      title: 'Ford Foundation Fellowship',
      type: 'Fellowship',
      deadline: '2026-03-01',
      amount: '$27,000/year',
      duration: '3 years',
      requiresScholar: false,
      recommended: true,
      organization: 'Ford Foundation',
      description: 'Supporting individuals committed to a career in teaching and research at the college or university level.',
      eligibility: ['Demonstrated commitment to diversity', 'US Citizen or eligible non-citizen', 'Pursuing PhD or ScD degree'],
      benefits: ['Annual stipend', 'Conference attendance support', 'Mentorship opportunities']
    },
    {
      id: 3,
      title: 'Summer Research Internship Program',
      type: 'Program',
      deadline: '2026-02-28',
      amount: '$6,000 stipend',
      duration: '10 weeks',
      requiresScholar: false,
      recommended: true,
      organization: 'Various Universities',
      description: 'Paid summer research opportunities at leading research institutions across the country.',
      eligibility: ['Currently enrolled undergraduate or graduate student', 'Minimum 3.0 GPA', 'Interest in research'],
      benefits: ['Hands-on research experience', 'Networking opportunities', 'Housing support available']
    },
    {
      id: 4,
      title: 'Curated Fellowship Suggestions',
      type: 'Filtered Feed',
      deadline: 'Rolling',
      amount: 'N/A',
      duration: 'Ongoing',
      requiresScholar: true,
      recommended: false,
      organization: 'Bahujan Scholars',
      description: 'Access curated fellowship opportunities filtered based on your academic profile, interests, and goals.',
      eligibility: ['Scholar status required'],
      benefits: ['Curated recommendations', 'Filtered opportunity feed', 'Regular updates']
    },
    {
      id: 5,
      title: 'Fulbright U.S. Student Program',
      type: 'Fellowship',
      deadline: '2026-04-15',
      amount: 'Varies',
      duration: '1 year',
      requiresScholar: false,
      recommended: false,
      organization: 'U.S. Department of State',
      description: 'Provides grants for individually designed study/research projects or for English Teaching Assistant Programs.',
      eligibility: ['U.S. citizenship', "Bachelor's degree", 'Language proficiency for some countries'],
      benefits: ['International experience', 'Funding for travel and living expenses', 'Professional development']
    },
    {
      id: 6,
      title: 'AAUW American Fellowships',
      type: 'Fellowship',
      deadline: '2026-05-01',
      amount: '$18,000 - $30,000',
      duration: '1 year',
      requiresScholar: false,
      recommended: true,
      organization: 'American Association of University Women',
      description: 'Fellowships support women scholars who are completing dissertations, planning research leave, or preparing research for publication.',
      eligibility: ['Women completing dissertations or postdoctoral research', 'U.S. citizen or permanent resident'],
      benefits: ['Financial support', 'Access to AAUW network', 'Professional development resources']
    }
  ];

  const recommendedOpportunities = opportunities.filter(o => o.recommended);
  const displayOpportunities = activeTab === 'all' ? opportunities : recommendedOpportunities;

  const toggleSave = (id: number) => {
    if (savedOpportunities.includes(id)) {
      setSavedOpportunities(savedOpportunities.filter(o => o !== id));
      setToastMessage('Removed from saved opportunities');
    } else {
      setSavedOpportunities([...savedOpportunities, id]);
      setToastMessage('Saved to your profile');
    }
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleViewDetails = (opp: any) => {
    setSelectedOpportunity(opp);
    setShowDetailsModal(true);
  };

  const handleApplyExternally = (opp: any) => {
    setToastMessage(`Opening external application for "${opp.title}"`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const getDeadlineColor = (deadline: string) => {
    if (deadline === 'Rolling') return 'text-gray-600';
    const daysUntil = Math.floor((new Date(deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    if (daysUntil < 14) return 'text-red-600';
    if (daysUntil < 30) return 'text-orange-600';
    return 'text-gray-600';
  };

  return (
    <MemberLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Opportunities</h1>
          <p className="text-gray-600">
            Explore fellowships, internships, and programs curated for your academic journey
          </p>
        </div>

        {/* AI Banner */}
        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-xl p-5 mb-6">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-900 mb-1">Curated Opportunities Feed</h3>
              <p className="text-sm text-yellow-700 leading-relaxed">
                Opportunities are organized based on your academic interests and goals.
                Scholar status unlocks enhanced filtering and personalized recommendations.
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-3 font-medium text-sm transition-all ${
              activeTab === 'all'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            All Opportunities ({opportunities.length})
          </button>
          <button
            onClick={() => setActiveTab('recommended')}
            className={`px-4 py-3 font-medium text-sm transition-all flex items-center gap-2 ${
              activeTab === 'recommended'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Recommended for You ({recommendedOpportunities.length})
          </button>
        </div>

        {/* Opportunities Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {displayOpportunities.map((opp) => (
            <div
              key={opp.id}
              className={`bg-white rounded-xl border p-6 transition-all ${
                opp.requiresScholar
                  ? 'border-gray-200 opacity-75'
                  : opp.recommended
                  ? 'border-yellow-200 shadow-sm'
                  : 'border-gray-200 hover:shadow-md'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{opp.title}</h3>
                    {opp.requiresScholar && <Lock className="w-4 h-4 text-gray-400" />}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{opp.organization}</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${
                        opp.type === 'Fellowship'
                          ? 'bg-blue-100 text-blue-700'
                          : opp.type === 'Program'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-purple-100 text-purple-700'
                      }`}
                    >
                      {opp.type}
                    </span>
                    {opp.recommended && !opp.requiresScholar && (
                      <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded text-xs font-medium flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Recommended
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-700 mb-4 line-clamp-2">{opp.description}</p>

              <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Deadline:</span>
                  <span className={`font-medium ${getDeadlineColor(opp.deadline)}`}>
                    {opp.deadline === 'Rolling'
                      ? 'Rolling'
                      : new Date(opp.deadline).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                  </span>
                </div>
                {opp.amount !== 'N/A' && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Amount:</span>
                    <span className="font-medium text-gray-900">{opp.amount}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium text-gray-900">{opp.duration}</span>
                </div>
              </div>

              {opp.requiresScholar ? (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                  <p className="text-xs text-gray-700 italic flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5" />
                    Requires Scholar status
                  </p>
                </div>
              ) : null}

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleViewDetails(opp)}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  View Details
                </button>
                <button
                  onClick={() => toggleSave(opp.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    savedOpportunities.includes(opp.id)
                      ? 'bg-blue-100 text-blue-700'
                      : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                  title={savedOpportunities.includes(opp.id) ? 'Saved' : 'Save'}
                >
                  <Bookmark className={`w-4 h-4 ${savedOpportunities.includes(opp.id) ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedOpportunity && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5 rounded-t-xl sticky top-0">
              <h2 className="text-xl font-bold text-white mb-1">{selectedOpportunity.title}</h2>
              <p className="text-sm text-blue-100">{selectedOpportunity.organization}</p>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`px-3 py-1 rounded text-sm font-medium ${
                    selectedOpportunity.type === 'Fellowship'
                      ? 'bg-blue-100 text-blue-700'
                      : selectedOpportunity.type === 'Program'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-purple-100 text-purple-700'
                  }`}
                >
                  {selectedOpportunity.type}
                </span>
                {selectedOpportunity.recommended && (
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded text-sm font-medium flex items-center gap-1">
                    <Sparkles className="w-4 h-4" />
                    Recommended for You
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{selectedOpportunity.description}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Deadline</p>
                  <p className={`font-semibold ${getDeadlineColor(selectedOpportunity.deadline)}`}>
                    {selectedOpportunity.deadline === 'Rolling'
                      ? 'Rolling Admissions'
                      : new Date(selectedOpportunity.deadline).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                  </p>
                </div>
                {selectedOpportunity.amount !== 'N/A' && (
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Award Amount</p>
                    <p className="font-semibold text-gray-900">{selectedOpportunity.amount}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-gray-600 mb-1">Duration</p>
                  <p className="font-semibold text-gray-900">{selectedOpportunity.duration}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Eligibility Requirements</h3>
                <ul className="space-y-2">
                  {selectedOpportunity.eligibility.map((req: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Benefits</h3>
                <ul className="space-y-2">
                  {selectedOpportunity.benefits.map((benefit: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-gray-50 px-6 py-4 rounded-b-xl flex items-center justify-between gap-3 sticky bottom-0">
              <button
                onClick={() => {
                  setShowDetailsModal(false);
                  setSelectedOpportunity(null);
                }}
                className="px-4 py-2.5 border border-gray-300 hover:bg-gray-100 text-gray-700 rounded-lg font-medium transition-colors"
              >
                Close
              </button>
              {!selectedOpportunity.requiresScholar && (
                <button
                  onClick={() => handleApplyExternally(selectedOpportunity)}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
                >
                  Apply Externally
                  <ExternalLink className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 z-50 animate-slide-in-right">
          <div className="bg-gray-900 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5" />
            <p className="font-medium">{toastMessage}</p>
            <button
              onClick={() => setShowToast(false)}
              className="ml-2 p-1 hover:bg-gray-800 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </MemberLayout>
  );
}