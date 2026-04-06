import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import { Search, Filter, X, ExternalLink, Calendar, MapPin, DollarSign, Award, Users, Briefcase } from 'lucide-react';

interface Opportunity {
  id: string;
  title: string;
  type: 'Fellowship' | 'Grant' | 'Conference' | 'Postdoc';
  organization: string;
  location: string;
  deadline: string;
  amount?: string;
  description: string;
  eligibility: string[];
  externalUrl: string;
  postedDate: string;
}

export default function OpportunitiesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Mock opportunities data
  const allOpportunities: Opportunity[] = [
    {
      id: '1',
      title: 'Fulbright-Nehru Doctoral Research Fellowship',
      type: 'Fellowship',
      organization: 'United States-India Educational Foundation',
      location: 'USA',
      deadline: '2026-03-15',
      amount: '$25,000',
      description: 'Supports Indian doctoral students to conduct research in the United States for up to 9 months.',
      eligibility: ['Enrolled in PhD program in India', 'Strong academic record', 'Research proposal required'],
      externalUrl: 'https://www.usief.org.in/Fellowships/Fulbright-Nehru-Doctoral-Research-Fellowships.aspx',
      postedDate: '2026-01-10'
    },
    {
      id: '2',
      title: 'DAAD Research Grants for Doctoral Candidates',
      type: 'Grant',
      organization: 'DAAD (German Academic Exchange Service)',
      location: 'Germany',
      deadline: '2026-04-01',
      amount: '€1,200/month',
      description: 'Research grants for doctoral candidates and young academics to carry out research at German higher education institutions.',
      eligibility: ['Masters degree', 'Research proposal', 'German language proficiency helpful but not required'],
      externalUrl: 'https://www.daad.de/en/study-and-research-in-germany/scholarships/',
      postedDate: '2026-01-15'
    },
    {
      id: '3',
      title: 'International Conference on Social Justice',
      type: 'Conference',
      organization: 'Global Justice Network',
      location: 'London, UK',
      deadline: '2026-02-28',
      description: 'Annual conference bringing together scholars working on social justice, inequality, and human rights.',
      eligibility: ['Open to all researchers', 'Abstract submission required', 'Travel grants available'],
      externalUrl: 'https://www.globaljusticenetwork.org/conference',
      postedDate: '2026-01-20'
    },
    {
      id: '4',
      title: 'Postdoctoral Fellowship in Climate Science',
      type: 'Postdoc',
      organization: 'Max Planck Institute',
      location: 'Hamburg, Germany',
      deadline: '2026-03-30',
      amount: '€55,000/year',
      description: 'Two-year postdoctoral position focusing on climate modeling and environmental policy.',
      eligibility: ['PhD in related field', 'Strong publication record', 'Experience with climate models'],
      externalUrl: 'https://www.mpimet.mpg.de/en/career',
      postedDate: '2026-01-25'
    },
    {
      id: '5',
      title: 'Commonwealth Scholarship and Fellowship Plan',
      type: 'Fellowship',
      organization: 'Commonwealth Scholarship Commission',
      location: 'UK',
      deadline: '2026-03-10',
      amount: 'Full funding',
      description: 'Full scholarships for students from Commonwealth countries to pursue Masters and PhD in the UK.',
      eligibility: ['Citizen of Commonwealth country', 'First class degree', 'Development impact focus'],
      externalUrl: 'https://cscuk.fcdo.gov.uk/',
      postedDate: '2026-02-01'
    },
    {
      id: '6',
      title: 'NSF Graduate Research Fellowship',
      type: 'Fellowship',
      organization: 'National Science Foundation',
      location: 'USA',
      deadline: '2026-04-15',
      amount: '$37,000/year',
      description: 'Three-year fellowship for graduate students in STEM fields pursuing research-based degrees.',
      eligibility: ['US citizen or permanent resident', 'Outstanding academic record', 'Research potential'],
      externalUrl: 'https://www.nsfgrfp.org/',
      postedDate: '2026-02-05'
    }
  ];

  const opportunityTypes = ['Fellowship', 'Grant', 'Conference', 'Postdoc'];

  // Filter opportunities
  const filteredOpportunities = allOpportunities.filter(opp => {
    const matchesSearch = 
      opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = filterType === 'all' || opp.type === filterType;

    return matchesSearch && matchesType;
  });

  const clearFilters = () => {
    setFilterType('all');
    setSearchQuery('');
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'Fellowship':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Grant':
        return 'bg-teal-100 text-teal-700 border-teal-200';
      case 'Conference':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Postdoc':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Fellowship':
        return Award;
      case 'Grant':
        return DollarSign;
      case 'Conference':
        return Users;
      case 'Postdoc':
        return Briefcase;
      default:
        return Award;
    }
  };

  const isDeadlineSoon = (deadline: string) => {
    const daysUntilDeadline = Math.ceil((new Date(deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilDeadline <= 30 && daysUntilDeadline > 0;
  };

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Academic Opportunities</h1>
          <p className="text-gray-600">
            Browse fellowships, grants, conferences, and postdoc positions. Curated by admin and future AI systems.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          {/* Search Bar */}
          <div className="mb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search opportunities by title, organization, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filter Toggle */}
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors"
            >
              <Filter className="w-4 h-4" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
            
            {(filterType !== 'all' || searchQuery) && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-red-600 hover:text-red-700 transition-colors"
              >
                <X className="w-4 h-4" />
                Clear All
              </button>
            )}
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="pt-3 border-t border-gray-200">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Opportunity Type</label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setFilterType('all')}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                    filterType === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Types
                </button>
                {opportunityTypes.map(type => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                      filterType === type
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredOpportunities.length}</span> of <span className="font-semibold text-gray-900">{allOpportunities.length}</span> opportunities
          </p>
        </div>

        {/* Opportunities List */}
        {filteredOpportunities.length > 0 ? (
          <div className="space-y-4">
            {filteredOpportunities.map((opp) => {
              const TypeIcon = getTypeIcon(opp.type);
              const deadlineSoon = isDeadlineSoon(opp.deadline);

              return (
                <div
                  key={opp.id}
                  className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-lg transition-all"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`w-12 h-12 bg-gradient-to-br ${
                        opp.type === 'Fellowship' ? 'from-blue-600 to-blue-700' :
                        opp.type === 'Grant' ? 'from-teal-600 to-teal-700' :
                        opp.type === 'Conference' ? 'from-purple-600 to-purple-700' :
                        'from-amber-600 to-amber-700'
                      } rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <TypeIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start gap-3 mb-2">
                          <h3 className="text-xl font-bold text-gray-900 flex-1">{opp.title}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getTypeBadgeColor(opp.type)}`}>
                            {opp.type}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-gray-700">{opp.organization}</p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-700 mb-4">{opp.description}</p>

                  {/* Details Grid */}
                  <div className="grid md:grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <span>{opp.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className={`w-4 h-4 flex-shrink-0 ${deadlineSoon ? 'text-red-600' : 'text-blue-600'}`} />
                      <span className={deadlineSoon ? 'text-red-600 font-semibold' : ''}>
                        Deadline: {new Date(opp.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      {deadlineSoon && (
                        <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-bold rounded">
                          SOON
                        </span>
                      )}
                    </div>
                    {opp.amount && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <DollarSign className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span className="font-semibold">{opp.amount}</span>
                      </div>
                    )}
                  </div>

                  {/* Eligibility */}
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-900 mb-2">Eligibility:</p>
                    <ul className="space-y-1">
                      {opp.eligibility.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="text-blue-600 mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <a
                    href={opp.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
                  >
                    View Details & Apply
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">No Opportunities Found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search or filter criteria
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Info Banner */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-gray-700">
            <span className="font-semibold text-gray-900">Note:</span> Opportunities are curated by admin and will be powered by AI in the future. 
            Mentors can view and share these opportunities with scholars but cannot publish or approve new ones.
          </p>
        </div>
      </div>
    </MentorLayout>
  );
}