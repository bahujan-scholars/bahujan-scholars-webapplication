import { MenteeLayout } from '@/app/components/MenteeLayout';
import { 
  Search,
  Filter,
  Calendar,
  MapPin,
  DollarSign,
  ExternalLink,
  Bookmark,
  X,
  GraduationCap,
  Briefcase,
  Award,
  Globe,
  Tag,
  ChevronDown,
  CheckCircle,
  AlertCircle,
  Sparkles,
  TrendingUp,
  Users,
  Building,
  Clock,
  Info,
  Eye,
  XCircle
} from 'lucide-react';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';

type OpportunityType = 'phd' | 'masters' | 'postdoc' | 'fellowship' | 'grant' | 'scholarship' | 'conference';
type OpportunityLevel = 'undergraduate' | 'masters' | 'phd' | 'postdoc';
type FundingType = 'fully-funded' | 'partial' | 'unfunded';

interface Opportunity {
  id: string;
  title: string;
  organization: string;
  location: string;
  type: OpportunityType;
  level: OpportunityLevel;
  discipline: string[];
  fundingType: FundingType;
  deadline: string;
  description: string;
  fullDescription: string;
  requirements: string[];
  benefits: string[];
  url: string;
  tags: string[];
  addedDate: string;
  aiRecommendation?: {
    score: number;
    reasons: string[];
    matchedCriteria: string[];
  };
}

export default function OpportunitiesPage() {
  const location = useLocation();
  
  // State management
  const [activeTab, setActiveTab] = useState<'all' | 'recommended' | 'saved'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [filterDiscipline, setFilterDiscipline] = useState<string>('all');
  const [filterFunding, setFilterFunding] = useState<string>('all');
  const [filterDeadline, setFilterDeadline] = useState<string>('all');
  const [savedOpportunities, setSavedOpportunities] = useState<Set<string>>(new Set(['opp-2', 'opp-5', 'opp-12']));
  const [dismissedRecommendations, setDismissedRecommendations] = useState<Set<string>>(new Set());
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Mock data - opportunities
  const allOpportunities: Opportunity[] = [
    {
      id: 'opp-1',
      title: 'PhD in Sociology - Race, Caste, and Inequality',
      organization: 'University of California, Berkeley',
      location: 'Berkeley, CA, USA',
      type: 'phd',
      level: 'phd',
      discipline: ['Sociology', 'Social Sciences'],
      fundingType: 'fully-funded',
      deadline: '2026-12-01',
      description: 'Fully-funded PhD program focused on race, caste, and social inequality with strong mentorship.',
      fullDescription: 'The Department of Sociology at UC Berkeley invites applications for PhD positions with a focus on race, caste, and social inequality. This fully-funded program offers comprehensive support including tuition waiver, health insurance, and competitive stipend. Students work closely with faculty on cutting-edge research examining structural inequality.',
      requirements: [
        "Master's degree in Sociology or related field",
        'Strong research background in social inequality',
        'GRE scores (optional)',
        'Three letters of recommendation',
        'Statement of purpose',
        'Writing sample'
      ],
      benefits: [
        'Full tuition waiver for 5 years',
        'Annual stipend of $35,000',
        'Health insurance coverage',
        'Research and conference funding',
        'Professional development support'
      ],
      url: 'https://sociology.berkeley.edu/graduate-program',
      tags: ['Caste Studies', 'Social Inequality', 'Fully Funded', 'Top Program'],
      addedDate: '2026-01-20',
      aiRecommendation: {
        score: 95,
        reasons: [
          'Your research interests in caste and social inequality align perfectly with this program',
          'Your mentor, Dr. Amit Patel, has collaborations with faculty here',
          'Fully-funded opportunity matches your financial needs'
        ],
        matchedCriteria: ['Research Interest', 'Funding Status', 'Academic Level', 'Mentor Network']
      }
    },
    {
      id: 'opp-2',
      title: 'Ambedkar Fellowship for Graduate Studies',
      organization: 'Dr. Ambedkar Foundation',
      location: 'India (for study abroad)',
      type: 'fellowship',
      level: 'masters',
      discipline: ['All Disciplines'],
      fundingType: 'fully-funded',
      deadline: '2026-03-15',
      description: 'Fellowship supporting Scheduled Caste students pursuing Masters/PhD abroad in any field.',
      fullDescription: 'The Dr. Ambedkar Foundation offers comprehensive fellowships to Scheduled Caste students for pursuing higher education abroad. This fellowship covers tuition fees, living expenses, travel, and book allowances for the entire duration of study.',
      requirements: [
        'Indian citizen belonging to Scheduled Caste',
        'Admission to recognized foreign university',
        'Strong academic record',
        'Clear statement of purpose',
        'Caste certificate'
      ],
      benefits: [
        'Full tuition coverage',
        'Monthly living stipend',
        'One-time book allowance',
        'Round-trip airfare',
        'Health insurance'
      ],
      url: 'https://ambedkarfoundation.nic.in',
      tags: ['SC Students', 'Study Abroad', 'Fully Funded', 'All Disciplines'],
      addedDate: '2026-01-18',
      aiRecommendation: {
        score: 92,
        reasons: [
          'Specifically designed for Bahujan students pursuing graduate education',
          'Covers all disciplines including your field of interest',
          'Deadline aligns with your application timeline'
        ],
        matchedCriteria: ['Community Background', 'Academic Level', 'Financial Need']
      }
    },
    {
      id: 'opp-3',
      title: 'Postdoctoral Fellowship in Critical Race Theory',
      organization: 'Harvard University',
      location: 'Cambridge, MA, USA',
      type: 'postdoc',
      level: 'postdoc',
      discipline: ['Law', 'Sociology', 'Political Science'],
      fundingType: 'fully-funded',
      deadline: '2026-11-15',
      description: 'Two-year postdoctoral fellowship exploring critical race theory and its global applications.',
      fullDescription: 'Harvard Law School and the Department of Sociology invite applications for a postdoctoral fellowship in Critical Race Theory. This interdisciplinary position offers fellows the opportunity to conduct independent research while engaging with a vibrant intellectual community.',
      requirements: [
        'PhD in Law, Sociology, Political Science, or related field',
        'Dissertation focused on race, inequality, or social justice',
        'Strong publication record',
        'Research proposal',
        'Three letters of recommendation'
      ],
      benefits: [
        'Annual salary of $75,000',
        'Health benefits',
        'Research budget of $5,000',
        'Office space and library access',
        'Travel support for conferences'
      ],
      url: 'https://hls.harvard.edu/postdoctoral-fellowship',
      tags: ['Critical Race Theory', 'Postdoc', 'Interdisciplinary', 'Prestigious'],
      addedDate: '2026-01-15'
    },
    {
      id: 'opp-4',
      title: 'NSF Graduate Research Fellowship',
      organization: 'National Science Foundation',
      location: 'USA (any institution)',
      type: 'fellowship',
      level: 'phd',
      discipline: ['STEM', 'Social Sciences'],
      fundingType: 'fully-funded',
      deadline: '2026-10-18',
      description: 'Prestigious fellowship for graduate students in STEM and social sciences.',
      fullDescription: 'The NSF Graduate Research Fellowship Program (GRFP) recognizes and supports outstanding graduate students in NSF-supported science, technology, engineering, and mathematics disciplines, including social sciences.',
      requirements: [
        'US citizen or permanent resident',
        'Enrolled or planning to enroll in graduate program',
        'Strong academic record',
        'Research proposal',
        'Personal statement',
        'Three letters of recommendation'
      ],
      benefits: [
        'Three years of support over five years',
        'Annual stipend of $37,000',
        'Cost of education allowance of $16,000',
        'International research opportunities',
        'Professional development'
      ],
      url: 'https://www.nsfgrfp.org',
      tags: ['STEM', 'Social Sciences', 'Prestigious', 'USA Only'],
      addedDate: '2026-01-12',
      aiRecommendation: {
        score: 88,
        reasons: [
          'Your strong academic record makes you competitive',
          'Social sciences focus matches your discipline',
          'Portable funding allows you to choose any institution'
        ],
        matchedCriteria: ['Academic Excellence', 'Discipline Match', 'Funding Flexibility']
      }
    },
    {
      id: 'opp-5',
      title: 'Fulbright Foreign Student Program',
      organization: 'Fulbright Commission',
      location: 'USA (various universities)',
      type: 'scholarship',
      level: 'masters',
      discipline: ['All Disciplines'],
      fundingType: 'fully-funded',
      deadline: '2026-05-31',
      description: 'Fully-funded scholarships for international students to study in the United States.',
      fullDescription: 'The Fulbright Foreign Student Program enables graduate students, young professionals, and artists from abroad to study and conduct research in the United States. The program covers tuition, airfare, living stipend, and health insurance.',
      requirements: [
        'International student (non-US citizen)',
        'Bachelor\'s degree or equivalent',
        "Admission to US master's program",
        'Proficiency in English',
        'Leadership potential',
        'Return commitment to home country'
      ],
      benefits: [
        'Full tuition coverage',
        'Monthly living stipend',
        'Round-trip airfare',
        'Health insurance',
        'Fulbright network access',
        'Professional development programming'
      ],
      url: 'https://foreign.fulbrightonline.org',
      tags: ['International Students', 'Masters', 'Fully Funded', 'Global Network'],
      addedDate: '2026-01-10',
      aiRecommendation: {
        score: 85,
        reasons: [
          "Aligns with your interest in Master's programs in the USA",
          'Comprehensive funding covers all expenses',
          'Strong network opportunities for international scholars'
        ],
        matchedCriteria: ['International Status', 'Academic Level', 'Full Funding']
      }
    },
    {
      id: 'opp-6',
      title: 'Rhodes Scholarship',
      organization: 'Rhodes Trust',
      location: 'Oxford, UK',
      type: 'scholarship',
      level: 'masters',
      discipline: ['All Disciplines'],
      fundingType: 'fully-funded',
      deadline: '2026-09-30',
      description: 'Prestigious scholarship for postgraduate study at the University of Oxford.',
      fullDescription: 'The Rhodes Scholarship is the oldest and perhaps most prestigious international scholarship program, enabling outstanding students from around the world to study at the University of Oxford.',
      requirements: [
        'Academic excellence',
        'Leadership and service',
        'Energy to use talents to the fullest',
        'Between 18-27 years old',
        'Bachelor\'s degree or equivalent',
        'Strong commitment to community'
      ],
      benefits: [
        'Full tuition and fees',
        'Annual stipend for living expenses',
        'One economy class airfare to Oxford',
        'Health insurance',
        'Funding for research and conferences'
      ],
      url: 'https://www.rhodeshouse.ox.ac.uk',
      tags: ['Prestigious', 'Oxford', 'Leadership', 'All Disciplines'],
      addedDate: '2026-01-08'
    },
    {
      id: 'opp-7',
      title: 'Ford Foundation Predoctoral Fellowship',
      organization: 'Ford Foundation',
      location: 'USA (any institution)',
      type: 'fellowship',
      level: 'phd',
      discipline: ['Social Sciences', 'Humanities'],
      fundingType: 'fully-funded',
      deadline: '2026-12-10',
      description: 'Fellowship supporting students from underrepresented backgrounds in PhD programs.',
      fullDescription: 'Ford Foundation Fellowships support individuals from backgrounds underrepresented in the professoriate who are committed to diversity and academic excellence.',
      requirements: [
        'US citizen or national',
        'Enrolled or planning to enroll in PhD program',
        'From underrepresented background',
        'Commitment to diversity in academia',
        'Strong academic record',
        'Research addressing social inequality'
      ],
      benefits: [
        'Annual stipend of $27,000 for three years',
        'Participation in annual conferences',
        'Mentoring support',
        'Professional development',
        'Networking opportunities'
      ],
      url: 'https://sites.nationalacademies.org/pga/fordfellowships',
      tags: ['Underrepresented', 'PhD', 'Social Sciences', 'Diversity'],
      addedDate: '2026-01-05',
      aiRecommendation: {
        score: 94,
        reasons: [
          'Designed for students from underrepresented backgrounds like you',
          'Your research on social inequality perfectly aligns',
          'Offers mentoring and professional development support'
        ],
        matchedCriteria: ['Background', 'Research Focus', 'Career Goals', 'Mentorship']
      }
    },
    {
      id: 'opp-8',
      title: 'European Research Council Starting Grant',
      organization: 'European Research Council',
      location: 'Europe (any institution)',
      type: 'grant',
      level: 'postdoc',
      discipline: ['All Disciplines'],
      fundingType: 'fully-funded',
      deadline: '2026-10-20',
      description: 'Research grant for early-career researchers to establish independent research groups.',
      fullDescription: 'The ERC Starting Grant supports excellent principal investigators at the career stage where they are building their own independent research team or program.',
      requirements: [
        'PhD degree 2-7 years ago',
        'Groundbreaking research proposal',
        'Host institution in Europe',
        'Track record of research independence',
        'Leadership potential'
      ],
      benefits: [
        'Up to €1.5 million for 5 years',
        'Support for research team',
        'Equipment and materials',
        'Travel and networking',
        'Complete research independence'
      ],
      url: 'https://erc.europa.eu/funding/starting-grants',
      tags: ['Research Grant', 'Europe', 'Early Career', 'All Disciplines'],
      addedDate: '2026-01-03'
    },
    {
      id: 'opp-9',
      title: 'Gates Cambridge Scholarship',
      organization: 'Bill & Melinda Gates Foundation',
      location: 'Cambridge, UK',
      type: 'scholarship',
      level: 'masters',
      discipline: ['All Disciplines'],
      fundingType: 'fully-funded',
      deadline: '2026-12-05',
      description: 'Full-cost scholarship for outstanding students to study at Cambridge University.',
      fullDescription: 'Gates Cambridge Scholarships are awarded to outstanding applicants from countries outside the UK to pursue full-time postgraduate degrees in any subject available at the University of Cambridge.',
      requirements: [
        'International student (non-UK)',
        'Admission to Cambridge postgraduate program',
        'Outstanding intellectual ability',
        'Leadership potential',
        'Commitment to improving lives of others',
        'Good fit with Cambridge'
      ],
      benefits: [
        'Full cost of studying at Cambridge',
        'Maintenance allowance',
        'One economy airfare',
        'Visa costs and UKVI health surcharge',
        'Family allowance if applicable',
        'Academic development funding'
      ],
      url: 'https://www.gatescambridge.org',
      tags: ['Cambridge', 'International', 'Fully Funded', 'Leadership'],
      addedDate: '2026-01-01',
      aiRecommendation: {
        score: 87,
        reasons: [
          'Your leadership in community service aligns with scholarship values',
          'Interest in pursuing positive social change matches perfectly',
          'Cambridge offers strong programs in your field'
        ],
        matchedCriteria: ['Leadership', 'Social Impact', 'Academic Excellence']
      }
    },
    {
      id: 'opp-10',
      title: 'ASA Minority Fellowship Program',
      organization: 'American Sociological Association',
      location: 'USA (any institution)',
      type: 'fellowship',
      level: 'phd',
      discipline: ['Sociology'],
      fundingType: 'partial',
      deadline: '2026-01-31',
      description: 'Fellowship supporting minority students pursuing PhD in sociology.',
      fullDescription: 'The ASA Minority Fellowship Program (MFP) provides funding and mentorship to underrepresented minority students in sociology PhD programs.',
      requirements: [
        'US citizen or permanent resident',
        'From underrepresented minority group',
        'Enrolled in sociology PhD program',
        'Full-time student',
        'Strong academic record',
        'Commitment to sociology career'
      ],
      benefits: [
        'Annual fellowship of $20,000',
        'Travel support to ASA conferences',
        'Mentorship from senior sociologists',
        'Professional development workshops',
        'Networking opportunities'
      ],
      url: 'https://www.asanet.org/career-center/fellowships/minority-fellowship-program',
      tags: ['Sociology', 'Minority Students', 'PhD', 'Mentorship'],
      addedDate: '2025-12-28',
      aiRecommendation: {
        score: 91,
        reasons: [
          'Sociology focus matches your discipline perfectly',
          'Offers valuable mentorship in your field',
          'Short deadline - apply soon!'
        ],
        matchedCriteria: ['Discipline Match', 'Background', 'Mentorship Focus']
      }
    },
    {
      id: 'opp-11',
      title: 'Knight-Hennessy Scholars Program',
      organization: 'Stanford University',
      location: 'Stanford, CA, USA',
      type: 'scholarship',
      level: 'masters',
      discipline: ['All Disciplines'],
      fundingType: 'fully-funded',
      deadline: '2026-10-05',
      description: 'Multi-year funding for graduate study at Stanford across all disciplines.',
      fullDescription: 'Knight-Hennessy Scholars develop deep disciplinary knowledge and collaborate across differences to solve complex global problems. The program provides full funding plus community programming.',
      requirements: [
        'Admission to Stanford graduate program',
        'Independence of thought',
        'Purposeful leadership',
        'Civic mindedness',
        'Bachelor\'s degree or international equivalent',
        'English proficiency'
      ],
      benefits: [
        'Full tuition and fees',
        'Living stipend',
        'Travel and relocation allowance',
        'Leadership development programming',
        'Global community access',
        'Career support'
      ],
      url: 'https://knight-hennessy.stanford.edu',
      tags: ['Stanford', 'Leadership', 'Fully Funded', 'All Disciplines'],
      addedDate: '2025-12-25'
    },
    {
      id: 'opp-12',
      title: 'Conference on Caste and Race in the 21st Century',
      organization: 'International Caste Studies Consortium',
      location: 'New Delhi, India',
      type: 'conference',
      level: 'phd',
      discipline: ['Sociology', 'Anthropology', 'Political Science'],
      fundingType: 'partial',
      deadline: '2026-02-28',
      description: 'International conference with travel grants for emerging scholars studying caste and race.',
      fullDescription: 'This interdisciplinary conference brings together scholars, activists, and policymakers to discuss contemporary issues of caste and race. Travel grants available for graduate students and early career researchers.',
      requirements: [
        'Graduate student or early career researcher',
        'Research focus on caste, race, or social inequality',
        'Abstract submission',
        'Enrollment in graduate program',
        'Proof of student status'
      ],
      benefits: [
        'Partial travel grant (up to $1,000)',
        'Conference registration waived',
        'Networking with global scholars',
        'Publication opportunities',
        'Mentorship sessions'
      ],
      url: 'https://casteandrace2026.org',
      tags: ['Conference', 'Caste Studies', 'Networking', 'Travel Grant'],
      addedDate: '2025-12-20',
      aiRecommendation: {
        score: 89,
        reasons: [
          'Your research on caste directly aligns with conference theme',
          'Excellent networking opportunity in your specific field',
          'Travel grant available to reduce financial burden'
        ],
        matchedCriteria: ['Research Focus', 'Career Stage', 'Networking Needs']
      }
    }
  ];

  // Get opportunities based on view
  const getOpportunities = () => {
    let opportunities: Opportunity[] = [];

    if (activeTab === 'recommended') {
      opportunities = allOpportunities.filter(opp => opp.aiRecommendation && !dismissedRecommendations.has(opp.id));
    } else if (activeTab === 'saved') {
      opportunities = allOpportunities.filter(opp => savedOpportunities.has(opp.id));
    } else {
      opportunities = allOpportunities;
    }

    // Apply filters
    opportunities = opportunities.filter(opp => {
      const matchesSearch = searchQuery === '' || 
        opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesType = filterType === 'all' || opp.type === filterType;
      const matchesLevel = filterLevel === 'all' || opp.level === filterLevel;
      const matchesDiscipline = filterDiscipline === 'all' || 
        opp.discipline.some(d => d.toLowerCase().includes(filterDiscipline.toLowerCase()));
      const matchesFunding = filterFunding === 'all' || opp.fundingType === filterFunding;
      
      let matchesDeadline = true;
      if (filterDeadline !== 'all') {
        const deadlineDate = new Date(opp.deadline);
        const now = new Date();
        const monthsUntilDeadline = (deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24 * 30);
        
        if (filterDeadline === '1month' && monthsUntilDeadline > 1) matchesDeadline = false;
        if (filterDeadline === '3months' && monthsUntilDeadline > 3) matchesDeadline = false;
        if (filterDeadline === '6months' && monthsUntilDeadline > 6) matchesDeadline = false;
      }
      
      return matchesSearch && matchesType && matchesLevel && matchesDiscipline && matchesFunding && matchesDeadline;
    });

    // Sort recommended by AI score
    if (activeTab === 'recommended') {
      opportunities.sort((a, b) => 
        (b.aiRecommendation?.score || 0) - (a.aiRecommendation?.score || 0)
      );
    } else {
      // Sort by deadline (soonest first)
      opportunities.sort((a, b) => 
        new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
      );
    }

    return opportunities;
  };

  const filteredOpportunities = getOpportunities();

  // Get unique disciplines
  const allDisciplines = Array.from(new Set(allOpportunities.flatMap(o => o.discipline)));

  // Toggle save
  const handleToggleSave = (oppId: string, oppTitle: string) => {
    setSavedOpportunities(prev => {
      const newSet = new Set(prev);
      const isSaving = !newSet.has(oppId);
      
      if (isSaving) {
        newSet.add(oppId);
        showToastMessage(`Saved "${oppTitle}"`);
      } else {
        newSet.delete(oppId);
        showToastMessage(`Removed "${oppTitle}"`);
      }
      
      return newSet;
    });
  };

  // Dismiss recommendation
  const handleDismissRecommendation = (oppId: string, oppTitle: string) => {
    setDismissedRecommendations(prev => {
      const newSet = new Set(prev);
      newSet.add(oppId);
      showToastMessage(`Dismissed "${oppTitle}"`);
      return newSet;
    });
  };

  // Show toast
  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // View details
  const handleViewDetails = (opp: Opportunity) => {
    setSelectedOpportunity(opp);
    setShowDetailsModal(true);
  };

  // External apply
  const handleExternalApply = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
    showToastMessage('Opening external application...');
  };

  // Clear filters
  const clearFilters = () => {
    setSearchQuery('');
    setFilterType('all');
    setFilterLevel('all');
    setFilterDiscipline('all');
    setFilterFunding('all');
    setFilterDeadline('all');
  };

  const hasActiveFilters = searchQuery !== '' || filterType !== 'all' || 
    filterLevel !== 'all' || filterDiscipline !== 'all' || 
    filterFunding !== 'all' || filterDeadline !== 'all';

  // Get type badge info
  const getTypeBadge = (type: OpportunityType) => {
    const styles = {
      'phd': { bg: 'bg-purple-100', text: 'text-purple-800', label: 'PhD' },
      'masters': { bg: 'bg-blue-100', text: 'text-blue-800', label: "Master's" },
      'postdoc': { bg: 'bg-green-100', text: 'text-green-800', label: 'Postdoc' },
      'fellowship': { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Fellowship' },
      'grant': { bg: 'bg-pink-100', text: 'text-pink-800', label: 'Grant' },
      'scholarship': { bg: 'bg-indigo-100', text: 'text-indigo-800', label: 'Scholarship' },
      'conference': { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Conference' }
    };
    return styles[type];
  };

  // Get funding badge
  const getFundingBadge = (funding: FundingType) => {
    const styles = {
      'fully-funded': { bg: 'bg-green-100', text: 'text-green-800', label: 'Fully Funded', icon: CheckCircle },
      'partial': { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Partial Funding', icon: AlertCircle },
      'unfunded': { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Unfunded', icon: X }
    };
    return styles[funding];
  };

  // Days until deadline
  const daysUntilDeadline = (deadline: string) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const days = Math.ceil((deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  // Get deadline color
  const getDeadlineColor = (days: number) => {
    if (days < 0) return 'text-red-600';
    if (days <= 30) return 'text-orange-600';
    if (days <= 90) return 'text-yellow-700';
    return 'text-gray-600';
  };

  return (
    <MenteeLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Opportunities
          </h1>
          <p className="text-gray-600 mb-4">
            Discover academic and research opportunities to support your educational journey
          </p>
          
          {/* Tab Navigation */}
          <div className="flex items-center gap-2 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'all'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              All Opportunities
            </button>
            <button
              onClick={() => setActiveTab('recommended')}
              className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors flex items-center gap-1.5 ${
                activeTab === 'recommended'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Recommended
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors flex items-center gap-1.5 ${
                activeTab === 'saved'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              Saved ({savedOpportunities.size})
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          {/* Search Bar */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search opportunities by title, organization, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filters - Only show in All Opportunities */}
          {activeTab === 'all' && (
            <>
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-gray-600" />
                <h3 className="font-semibold text-gray-900">Filters</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {/* Type Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type
                  </label>
                  <select
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <option value="all">All Types</option>
                    <option value="phd">PhD</option>
                    <option value="masters">Master's</option>
                    <option value="postdoc">Postdoc</option>
                    <option value="fellowship">Fellowship</option>
                    <option value="grant">Grant</option>
                    <option value="scholarship">Scholarship</option>
                    <option value="conference">Conference</option>
                  </select>
                </div>

                {/* Level Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Level
                  </label>
                  <select
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                    value={filterLevel}
                    onChange={(e) => setFilterLevel(e.target.value)}
                  >
                    <option value="all">All Levels</option>
                    <option value="undergraduate">Undergraduate</option>
                    <option value="masters">Master's</option>
                    <option value="phd">PhD</option>
                    <option value="postdoc">Postdoc</option>
                  </select>
                </div>

                {/* Discipline Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Discipline
                  </label>
                  <select
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                    value={filterDiscipline}
                    onChange={(e) => setFilterDiscipline(e.target.value)}
                  >
                    <option value="all">All Disciplines</option>
                    {allDisciplines.map(disc => (
                      <option key={disc} value={disc}>{disc}</option>
                    ))}
                  </select>
                </div>

                {/* Funding Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Funding
                  </label>
                  <select
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                    value={filterFunding}
                    onChange={(e) => setFilterFunding(e.target.value)}
                  >
                    <option value="all">All Funding</option>
                    <option value="fully-funded">Fully Funded</option>
                    <option value="partial">Partial Funding</option>
                    <option value="unfunded">Unfunded</option>
                  </select>
                </div>

                {/* Deadline Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Deadline
                  </label>
                  <select
                    className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                    value={filterDeadline}
                    onChange={(e) => setFilterDeadline(e.target.value)}
                  >
                    <option value="all">All Deadlines</option>
                    <option value="1month">Within 1 Month</option>
                    <option value="3months">Within 3 Months</option>
                    <option value="6months">Within 6 Months</option>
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
            </>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {activeTab === 'recommended' 
              ? `${filteredOpportunities.length} personalized recommendation${filteredOpportunities.length !== 1 ? 's' : ''}`
              : `Showing ${filteredOpportunities.length} of ${allOpportunities.length} opportunities`}
          </p>
        </div>

        {/* Opportunities Grid/List */}
        {filteredOpportunities.length > 0 ? (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 lg:grid-cols-2 gap-5' : 'space-y-4'}>
            {filteredOpportunities.map((opp) => {
              const typeBadge = getTypeBadge(opp.type);
              const fundingBadge = getFundingBadge(opp.fundingType);
              const FundingIcon = fundingBadge.icon;
              const isSaved = savedOpportunities.has(opp.id);
              const daysLeft = daysUntilDeadline(opp.deadline);
              const deadlineColor = getDeadlineColor(daysLeft);

              return (
                <div
                  key={opp.id}
                  className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg hover:border-purple-200 transition-all"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0 pr-3">
                      <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2">
                        {opp.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                        <Building className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{opp.organization}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{opp.location}</span>
                      </div>
                    </div>

                    {/* Save Button */}
                    <button
                      onClick={() => handleToggleSave(opp.id, opp.title)}
                      className={`p-2 rounded-lg transition-colors flex-shrink-0 ${
                        isSaved 
                          ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' 
                          : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600'
                      }`}
                      title={isSaved ? 'Remove from saved' : 'Save opportunity'}
                    >
                      <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-700 mb-4 line-clamp-2">
                    {opp.description}
                  </p>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className={`px-2.5 py-1 ${typeBadge.bg} ${typeBadge.text} rounded-md text-xs font-semibold`}>
                      {typeBadge.label}
                    </span>
                    <span className={`px-2.5 py-1 ${fundingBadge.bg} ${fundingBadge.text} rounded-md text-xs font-semibold flex items-center gap-1`}>
                      <FundingIcon className="w-3 h-3" />
                      {fundingBadge.label}
                    </span>
                    <span className={`px-2.5 py-1 bg-gray-100 ${deadlineColor} rounded-md text-xs font-semibold flex items-center gap-1`}>
                      <Clock className="w-3 h-3" />
                      {daysLeft >= 0 ? `${daysLeft} days left` : 'Deadline passed'}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {opp.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-50 text-gray-700 rounded-md text-xs font-medium flex items-center gap-1"
                      >
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                    {opp.tags.length > 3 && (
                      <span className="px-2 py-1 bg-gray-50 text-gray-500 rounded-md text-xs font-medium">
                        +{opp.tags.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* AI Recommendation - Only in Recommended View */}
                  {activeTab === 'recommended' && opp.aiRecommendation && (
                    <div className="mb-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="flex items-start gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-purple-900 mb-1">
                            {opp.aiRecommendation.score}% Match
                          </p>
                          <p className="text-xs text-purple-700 font-medium mb-2">
                            Why this is recommended:
                          </p>
                          <ul className="space-y-1">
                            {opp.aiRecommendation.reasons.slice(0, 2).map((reason, idx) => (
                              <li key={idx} className="text-xs text-purple-800 flex items-start gap-1.5">
                                <CheckCircle className="w-3 h-3 flex-shrink-0 mt-0.5" />
                                <span>{reason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Deadline Info */}
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-4 pb-4 border-b border-gray-200">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>
                      Deadline: {new Date(opp.deadline).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleViewDetails(opp)}
                      className="px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium text-sm flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      View Details
                    </button>
                    <button
                      onClick={() => handleExternalApply(opp.url)}
                      className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Apply
                    </button>
                  </div>

                  {/* Dismiss Button - Only in Recommended View */}
                  {activeTab === 'recommended' && (
                    <button
                      onClick={() => handleDismissRecommendation(opp.id, opp.title)}
                      className="mt-3 w-full px-4 py-2 text-gray-600 hover:text-gray-900 text-xs font-medium flex items-center justify-center gap-1.5"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Dismiss Recommendation
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {activeTab === 'recommended' 
                  ? 'No recommendations available'
                  : hasActiveFilters 
                    ? 'No opportunities found'
                    : 'No opportunities available'}
              </h3>
              <p className="text-gray-600 mb-6">
                {activeTab === 'recommended' 
                  ? 'Check back soon for personalized recommendations based on your profile and goals.'
                  : hasActiveFilters
                    ? 'Try adjusting your search or filters to find more opportunities.'
                    : 'New opportunities are added regularly. Check back soon!'}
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

      {/* Details Modal */}
      {showDetailsModal && selectedOpportunity && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-3xl w-full my-8">
            {/* Modal Header */}
            <div className="bg-purple-900 text-white px-6 py-5 rounded-t-xl">
              <div className="flex items-start justify-between">
                <div className="flex-1 pr-4">
                  <h2 className="text-2xl font-bold mb-2">{selectedOpportunity.title}</h2>
                  <div className="flex items-center gap-3 text-purple-100">
                    <div className="flex items-center gap-1.5">
                      <Building className="w-4 h-4" />
                      <span className="text-sm">{selectedOpportunity.organization}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{selectedOpportunity.location}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="text-purple-100 hover:text-white p-2"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {(() => {
                  const typeBadge = getTypeBadge(selectedOpportunity.type);
                  const fundingBadge = getFundingBadge(selectedOpportunity.fundingType);
                  const FundingIcon = fundingBadge.icon;
                  const daysLeft = daysUntilDeadline(selectedOpportunity.deadline);
                  const deadlineColor = getDeadlineColor(daysLeft);

                  return (
                    <>
                      <span className={`px-3 py-1.5 ${typeBadge.bg} ${typeBadge.text} rounded-lg text-sm font-semibold`}>
                        {typeBadge.label}
                      </span>
                      <span className={`px-3 py-1.5 ${fundingBadge.bg} ${fundingBadge.text} rounded-lg text-sm font-semibold flex items-center gap-1.5`}>
                        <FundingIcon className="w-4 h-4" />
                        {fundingBadge.label}
                      </span>
                      <span className={`px-3 py-1.5 bg-gray-100 ${deadlineColor} rounded-lg text-sm font-semibold flex items-center gap-1.5`}>
                        <Calendar className="w-4 h-4" />
                        Deadline: {new Date(selectedOpportunity.deadline).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </>
                  );
                })()}
              </div>

              {/* AI Recommendation */}
              {selectedOpportunity.aiRecommendation && (
                <div className="mb-6 p-4 bg-purple-50 border-2 border-purple-200 rounded-xl">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-lg font-bold text-purple-900 mb-2">
                        {selectedOpportunity.aiRecommendation.score}% Match
                      </p>
                      <p className="text-sm font-semibold text-purple-800 mb-3">
                        Why this is recommended for you:
                      </p>
                      <ul className="space-y-2 mb-3">
                        {selectedOpportunity.aiRecommendation.reasons.map((reason, idx) => (
                          <li key={idx} className="text-sm text-purple-900 flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-purple-600" />
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {selectedOpportunity.aiRecommendation.matchedCriteria.map((criteria, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 bg-purple-100 text-purple-800 rounded-md text-xs font-semibold"
                          >
                            {criteria}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Info className="w-5 h-5 text-purple-600" />
                  About This Opportunity
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {selectedOpportunity.fullDescription}
                </p>
              </div>

              {/* Requirements */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Requirements
                </h3>
                <ul className="space-y-2">
                  {selectedOpportunity.requirements.map((req, idx) => (
                    <li key={idx} className="text-gray-700 flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-green-600" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Benefits
                </h3>
                <ul className="space-y-2">
                  {selectedOpportunity.benefits.map((benefit, idx) => (
                    <li key={idx} className="text-gray-700 flex items-start gap-2">
                      <Award className="w-4 h-4 flex-shrink-0 mt-0.5 text-purple-600" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Disciplines & Tags */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">
                  Disciplines
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedOpportunity.discipline.map((disc, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-50 text-blue-800 rounded-lg text-sm font-medium"
                    >
                      {disc}
                    </span>
                  ))}
                </div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedOpportunity.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium flex items-center gap-1"
                    >
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 px-6 py-4 rounded-b-xl border-t border-gray-200 flex gap-3">
              <button
                onClick={() => handleExternalApply(selectedOpportunity.url)}
                className="flex-1 px-6 py-3 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-5 h-5" />
                Apply on External Site
              </button>
              <button
                onClick={() => handleToggleSave(selectedOpportunity.id, selectedOpportunity.title)}
                className={`px-6 py-3 rounded-lg transition-colors font-medium flex items-center gap-2 ${
                  savedOpportunities.has(selectedOpportunity.id)
                    ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Bookmark className={`w-5 h-5 ${savedOpportunities.has(selectedOpportunity.id) ? 'fill-current' : ''}`} />
                {savedOpportunities.has(selectedOpportunity.id) ? 'Saved' : 'Save'}
              </button>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
          <div className="bg-gray-900 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
            <p className="font-medium">{toastMessage}</p>
          </div>
        </div>
      )}
    </MenteeLayout>
  );
}