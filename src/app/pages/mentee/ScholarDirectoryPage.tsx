import { MenteeLayout } from '@/app/components/MenteeLayout';
import { 
  Search,
  Filter,
  GraduationCap,
  MapPin,
  BookOpen,
  X,
  Lightbulb,
  Award,
  Target,
  TrendingUp,
  Users,
  CheckCircle,
  MessageSquare,
  Eye,
  Info
} from 'lucide-react';
import { useState } from 'react';

type AcademicLevel = 'undergraduate' | 'masters' | 'phd' | 'postdoc' | 'alumni';
type ApplicationStage = 'exploring' | 'preparing' | 'applying' | 'admitted' | 'enrolled';
type Track = 'humanities' | 'social-sciences' | 'stem' | 'interdisciplinary';

interface Scholar {
  id: string;
  displayName: string; // Privacy-respecting format
  academicLevel: AcademicLevel;
  discipline: string;
  currentFocus: string;
  applicationStage?: ApplicationStage;
  track: Track;
  isAlumni?: boolean;
  hasSharedAdvice: boolean;
  // Profile details
  academicJourney: string;
  researchInterests: string[];
  programGoals: string[];
  sharedAdvice?: string;
  institution?: string;
  yearInProgram?: string;
  previousBackground?: string;
}

export default function ScholarDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [filterDiscipline, setFilterDiscipline] = useState<string>('all');
  const [filterTrack, setFilterTrack] = useState<string>('all');
  const [filterStage, setFilterStage] = useState<string>('all');
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedScholar, setSelectedScholar] = useState<Scholar | null>(null);
  const [showMentorCTA, setShowMentorCTA] = useState(false);

  // Mock data - scholars
  const allScholars: Scholar[] = [
    {
      id: 'sch-1',
      displayName: 'Priya M.',
      academicLevel: 'phd',
      discipline: 'Sociology',
      currentFocus: 'Caste and labor markets in urban India',
      applicationStage: 'enrolled',
      track: 'social-sciences',
      hasSharedAdvice: true,
      academicJourney: "I started my journey in a small town in Maharashtra, where educational opportunities were limited. After completing my undergraduate degree in sociology, I worked in community development for two years before deciding to pursue graduate studies. The transition to a PhD program abroad was challenging, but the support from the Bahujan Scholars community made all the difference.",
      researchInterests: [
        'Caste and social inequality',
        'Urban labor markets',
        'Migration and mobility',
        'Social networks'
      ],
      programGoals: [
        'Complete dissertation on caste-based discrimination in hiring',
        'Publish research in top sociology journals',
        'Build skills in quantitative methods',
        'Return to India to contribute to policy change'
      ],
      sharedAdvice: "Don't underestimate the importance of finding mentors who understand your lived experience. It's okay to take time before graduate school to gain clarity on your research interests. The journey is not linear, and that's perfectly fine.",
      institution: 'University of California, Berkeley',
      yearInProgram: 'PhD Year 3'
    },
    {
      id: 'sch-2',
      displayName: 'Amit K.',
      academicLevel: 'masters',
      discipline: 'Computer Science',
      currentFocus: 'Preparing applications for PhD programs in AI',
      applicationStage: 'preparing',
      track: 'stem',
      hasSharedAdvice: true,
      academicJourney: "Growing up in a Dalit household, I never imagined I'd be applying to PhD programs in computer science. My bachelor's degree was from a tier-2 college, but I worked hard to build research experience through open-source contributions and online courses. Currently pursuing my master's while preparing PhD applications.",
      researchInterests: [
        'Artificial Intelligence',
        'Machine Learning fairness',
        'Bias in algorithms',
        'Social computing'
      ],
      programGoals: [
        'Gain admission to top AI research programs',
        'Build strong research portfolio',
        'Develop technical skills in ML',
        'Use AI for social good'
      ],
      sharedAdvice: "Your undergraduate institution doesn't define your potential. Focus on building a strong research record through projects, publications, and open-source work. Reach out to professors whose work aligns with your interests.",
      institution: 'Indian Institute of Technology',
      yearInProgram: "Master's Year 2"
    },
    {
      id: 'sch-3',
      displayName: 'Sunita R.',
      academicLevel: 'phd',
      discipline: 'History',
      currentFocus: 'Anti-caste movements in modern India',
      applicationStage: 'enrolled',
      track: 'humanities',
      isAlumni: false,
      hasSharedAdvice: true,
      academicJourney: "My research journey began with questions about my own community's history that weren't addressed in mainstream academia. After completing my master's in India, I spent time working in archives and grassroots organizations before pursuing a PhD. This real-world experience deeply enriched my academic perspective.",
      researchInterests: [
        'Anti-caste movements',
        'Social justice history',
        'Archives and memory',
        'Dalit intellectual traditions'
      ],
      programGoals: [
        'Complete archival research dissertation',
        'Publish book on anti-caste activism',
        'Create accessible knowledge for communities',
        'Teach courses on caste and social justice'
      ],
      sharedAdvice: "Academic work can be a powerful tool for social change, but remember to stay connected to the communities you're researching. Balance academic rigor with social responsibility.",
      institution: 'Columbia University',
      yearInProgram: 'PhD Year 4'
    },
    {
      id: 'sch-4',
      displayName: 'Rahul D.',
      academicLevel: 'undergraduate',
      discipline: 'Political Science',
      currentFocus: 'Exploring graduate programs in public policy',
      applicationStage: 'exploring',
      track: 'social-sciences',
      hasSharedAdvice: false,
      academicJourney: "As a first-generation college student from an SC background, I'm exploring paths to graduate education. Currently in my final year of undergraduate studies, I'm learning about different graduate programs and building my academic profile through internships and research assistantships.",
      researchInterests: [
        'Public policy',
        'Affirmative action',
        'Electoral politics',
        'Social welfare programs'
      ],
      programGoals: [
        'Identify suitable graduate programs',
        'Build strong application profile',
        'Gain research experience',
        'Explore funding opportunities'
      ],
      institution: 'Delhi University',
      yearInProgram: 'Senior Year',
      previousBackground: 'First-generation college student'
    },
    {
      id: 'sch-5',
      displayName: 'Meera S.',
      academicLevel: 'alumni',
      discipline: 'Anthropology',
      currentFocus: 'Assistant Professor, researching indigenous knowledge',
      applicationStage: 'enrolled',
      track: 'social-sciences',
      isAlumni: true,
      hasSharedAdvice: true,
      academicJourney: "I completed my PhD through the Bahujan Scholars program and now work as an assistant professor. My journey from a small village in Tamil Nadu to academia was made possible by scholarships, mentorship, and community support. I'm committed to mentoring the next generation of Bahujan scholars.",
      researchInterests: [
        'Indigenous knowledge systems',
        'Environmental anthropology',
        'Community-based research',
        'Decolonial methodologies'
      ],
      programGoals: [
        'Secure tenure at current institution',
        'Publish research monograph',
        'Build research partnerships in India',
        'Mentor Bahujan graduate students'
      ],
      sharedAdvice: "The journey gets easier after the PhD, but new challenges emerge. Remember why you started this journey. Your lived experience is an asset, not a deficit. Stay connected to your community and use your position to create opportunities for others.",
      institution: 'University of Michigan',
      previousBackground: 'PhD through Bahujan Scholars program'
    },
    {
      id: 'sch-6',
      displayName: 'Vikram P.',
      academicLevel: 'postdoc',
      discipline: 'Biology',
      currentFocus: 'Cancer genomics research',
      applicationStage: 'enrolled',
      track: 'stem',
      hasSharedAdvice: true,
      academicJourney: "From a marginalized community in rural Karnataka, I overcame significant barriers to pursue STEM education. After completing my PhD in molecular biology, I'm now a postdoctoral researcher studying cancer genomics. The path was difficult, but the support from programs like Bahujan Scholars was invaluable.",
      researchInterests: [
        'Cancer genomics',
        'Precision medicine',
        'Molecular biology',
        'Bioinformatics'
      ],
      programGoals: [
        'Complete postdoctoral research',
        'Publish in high-impact journals',
        'Secure faculty position',
        'Increase representation in STEM'
      ],
      sharedAdvice: "STEM fields can feel isolating for people from marginalized backgrounds. Find your support community, whether within your institution or outside. Don't be afraid to ask for help, and remember that diversity strengthens science.",
      institution: 'Stanford University',
      yearInProgram: 'Postdoc Year 2'
    },
    {
      id: 'sch-7',
      displayName: 'Anjali T.',
      academicLevel: 'masters',
      discipline: 'Economics',
      currentFocus: 'Inequality and development economics',
      applicationStage: 'applying',
      track: 'social-sciences',
      hasSharedAdvice: true,
      academicJourney: "After working in rural development NGOs for three years, I decided to pursue graduate education to better understand the structural causes of inequality. Currently completing my master's and applying to PhD programs that focus on development economics.",
      researchInterests: [
        'Development economics',
        'Inequality and poverty',
        'Labor markets',
        'Caste and economic mobility'
      ],
      programGoals: [
        'Gain admission to PhD program in economics',
        'Build quantitative research skills',
        'Study caste-based economic disparities',
        'Contribute to evidence-based policy'
      ],
      sharedAdvice: "Work experience before graduate school can be incredibly valuable. It helps you understand real-world problems and brings practical perspective to academic research. Don't rush into grad school - take time to clarify your interests.",
      institution: 'London School of Economics',
      yearInProgram: "Master's Year 2"
    },
    {
      id: 'sch-8',
      displayName: 'Deepak N.',
      academicLevel: 'phd',
      discipline: 'Physics',
      currentFocus: 'Quantum computing applications',
      applicationStage: 'enrolled',
      track: 'stem',
      hasSharedAdvice: false,
      academicJourney: "I'm a physics PhD student working on quantum computing, coming from a background where higher education wasn't common. The technical challenges of my field are matched by the challenge of navigating academic spaces as someone from a marginalized community. Finding supportive mentors has been key.",
      researchInterests: [
        'Quantum computing',
        'Quantum algorithms',
        'Computational physics',
        'Theory and applications'
      ],
      programGoals: [
        'Complete PhD in theoretical physics',
        'Publish quantum computing research',
        'Develop new quantum algorithms',
        'Pursue postdoc in quantum information'
      ],
      institution: 'MIT',
      yearInProgram: 'PhD Year 3'
    },
    {
      id: 'sch-9',
      displayName: 'Kavita L.',
      academicLevel: 'undergraduate',
      discipline: 'Literature',
      currentFocus: 'Exploring MFA programs in creative writing',
      applicationStage: 'exploring',
      track: 'humanities',
      hasSharedAdvice: true,
      academicJourney: "As an aspiring writer from a Bahujan background, I'm exploring paths to graduate education in creative writing. I write about caste, identity, and social justice, and I'm looking for programs that will support this work while helping me develop my craft.",
      researchInterests: [
        'Creative writing',
        'Dalit literature',
        'Memoir and autobiography',
        'Social justice narratives'
      ],
      programGoals: [
        'Apply to MFA programs',
        'Develop writing portfolio',
        'Find supportive writing community',
        'Publish creative work'
      ],
      sharedAdvice: "Creative writing programs can be transformative, but look for ones that value diverse voices and perspectives. Your stories matter, and there are programs that will celebrate rather than tokenize your experience.",
      institution: 'Jawaharlal Nehru University',
      yearInProgram: 'Senior Year',
      previousBackground: 'First-generation college student'
    },
    {
      id: 'sch-10',
      displayName: 'Rajesh M.',
      academicLevel: 'alumni',
      discipline: 'Law',
      currentFocus: 'Civil rights attorney and adjunct professor',
      applicationStage: 'enrolled',
      track: 'interdisciplinary',
      isAlumni: true,
      hasSharedAdvice: true,
      academicJourney: "I completed my law degree with support from Bahujan Scholars and now work as a civil rights attorney while teaching law courses. My journey from a working-class Dalit family to the legal profession taught me that representation in law is crucial for justice.",
      researchInterests: [
        'Constitutional law',
        'Civil rights litigation',
        'Anti-discrimination law',
        'Social justice advocacy'
      ],
      programGoals: [
        'Litigate civil rights cases',
        'Teach constitutional law',
        'Mentor law students from marginalized backgrounds',
        'Contribute to legal scholarship on equality'
      ],
      sharedAdvice: "Legal education can be a powerful tool for social justice. Use your law degree to fight for the rights of marginalized communities. Remember that your presence in the legal profession itself is an act of resistance and creates space for others.",
      institution: 'Yale Law School',
      previousBackground: 'JD, now practicing attorney'
    }
  ];

  // Get disciplines
  const allDisciplines = Array.from(new Set(allScholars.map(s => s.discipline)));

  // Filter scholars
  const getFilteredScholars = () => {
    return allScholars.filter(scholar => {
      const matchesSearch = searchQuery === '' || 
        scholar.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scholar.discipline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scholar.currentFocus.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesLevel = filterLevel === 'all' || scholar.academicLevel === filterLevel;
      const matchesDiscipline = filterDiscipline === 'all' || scholar.discipline === filterDiscipline;
      const matchesTrack = filterTrack === 'all' || scholar.track === filterTrack;
      const matchesStage = filterStage === 'all' || scholar.applicationStage === filterStage;
      
      return matchesSearch && matchesLevel && matchesDiscipline && matchesTrack && matchesStage;
    });
  };

  const filteredScholars = getFilteredScholars();

  // Clear filters
  const clearFilters = () => {
    setSearchQuery('');
    setFilterLevel('all');
    setFilterDiscipline('all');
    setFilterTrack('all');
    setFilterStage('all');
  };

  const hasActiveFilters = searchQuery !== '' || filterLevel !== 'all' || 
    filterDiscipline !== 'all' || filterTrack !== 'all' || filterStage !== 'all';

  // View profile
  const handleViewProfile = (scholar: Scholar) => {
    setSelectedScholar(scholar);
    setShowProfileModal(true);
  };

  // Get level badge
  const getLevelBadge = (level: AcademicLevel) => {
    const styles = {
      'undergraduate': { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Undergraduate' },
      'masters': { bg: 'bg-green-100', text: 'text-green-800', label: "Master's" },
      'phd': { bg: 'bg-purple-100', text: 'text-purple-800', label: 'PhD' },
      'postdoc': { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Postdoc' },
      'alumni': { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Alumni' }
    };
    return styles[level];
  };

  // Get track badge
  const getTrackBadge = (track: Track) => {
    const styles = {
      'humanities': { label: 'Humanities', icon: BookOpen },
      'social-sciences': { label: 'Social Sciences', icon: Users },
      'stem': { label: 'STEM', icon: TrendingUp },
      'interdisciplinary': { label: 'Interdisciplinary', icon: Target }
    };
    return styles[track];
  };

  // Get stage label
  const getStageLabel = (stage?: ApplicationStage) => {
    const labels = {
      'exploring': 'Exploring options',
      'preparing': 'Preparing applications',
      'applying': 'Currently applying',
      'admitted': 'Admitted',
      'enrolled': 'Currently enrolled'
    };
    return stage ? labels[stage] : '';
  };

  return (
    <MenteeLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Scholar Directory
          </h1>
          <p className="text-gray-600">
            Explore journeys of fellow Bahujan scholars for inspiration and community connection
          </p>
        </div>

        {/* Privacy Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-blue-900 font-medium mb-1">
              Privacy-First Community
            </p>
            <p className="text-sm text-blue-800">
              Scholar profiles are opt-in and privacy-respecting. For questions about similar paths, please discuss with your mentor who can facilitate connections if appropriate.
            </p>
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
                placeholder="Search by name, discipline, or focus area..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Filters</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Level Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Academic Level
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
                <option value="alumni">Alumni</option>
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

            {/* Track Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Track
              </label>
              <select
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                value={filterTrack}
                onChange={(e) => setFilterTrack(e.target.value)}
              >
                <option value="all">All Tracks</option>
                <option value="humanities">Humanities</option>
                <option value="social-sciences">Social Sciences</option>
                <option value="stem">STEM</option>
                <option value="interdisciplinary">Interdisciplinary</option>
              </select>
            </div>

            {/* Stage Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Application Stage
              </label>
              <select
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
                value={filterStage}
                onChange={(e) => setFilterStage(e.target.value)}
              >
                <option value="all">All Stages</option>
                <option value="exploring">Exploring</option>
                <option value="preparing">Preparing</option>
                <option value="applying">Applying</option>
                <option value="admitted">Admitted</option>
                <option value="enrolled">Enrolled</option>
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
        </div>

        {/* Results Count */}
        <div className="mb-4 text-sm text-gray-600">
          Showing {filteredScholars.length} of {allScholars.length} scholars
        </div>

        {/* Scholars Grid */}
        {filteredScholars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredScholars.map((scholar) => {
              const levelBadge = getLevelBadge(scholar.academicLevel);
              const trackInfo = getTrackBadge(scholar.track);
              const TrackIcon = trackInfo.icon;

              return (
                <div
                  key={scholar.id}
                  className="bg-white rounded-xl border-2 border-gray-200 p-5 hover:shadow-lg hover:border-purple-200 transition-all"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {scholar.displayName}
                        </h3>
                        <p className="text-sm text-gray-600">{scholar.discipline}</p>
                      </div>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className={`px-2.5 py-1 ${levelBadge.bg} ${levelBadge.text} rounded-md text-xs font-semibold`}>
                      {levelBadge.label}
                    </span>
                    <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-semibold flex items-center gap-1">
                      <TrackIcon className="w-3 h-3" />
                      {trackInfo.label}
                    </span>
                    {scholar.isAlumni && (
                      <span className="px-2.5 py-1 bg-yellow-100 text-yellow-800 rounded-md text-xs font-semibold flex items-center gap-1">
                        <Award className="w-3 h-3" />
                        Alumni
                      </span>
                    )}
                  </div>

                  {/* Current Focus */}
                  <div className="mb-3">
                    <p className="text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-purple-600" />
                      Current Focus
                    </p>
                    <p className="text-sm text-gray-800 line-clamp-2">
                      {scholar.currentFocus}
                    </p>
                  </div>

                  {/* Application Stage */}
                  {scholar.applicationStage && (
                    <div className="mb-4 pb-4 border-b border-gray-200">
                      <p className="text-xs text-gray-600 flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {getStageLabel(scholar.applicationStage)}
                      </p>
                    </div>
                  )}

                  {/* Indicators */}
                  <div className="flex items-center gap-4 mb-4 text-xs text-gray-600">
                    {scholar.hasSharedAdvice && (
                      <div className="flex items-center gap-1">
                        <Lightbulb className="w-3.5 h-3.5 text-yellow-600" />
                        <span>Has shared advice</span>
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => handleViewProfile(scholar)}
                    className="w-full px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium text-sm flex items-center justify-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    View Journey
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {hasActiveFilters ? 'No scholars found' : 'No scholars available'}
              </h3>
              <p className="text-gray-600 mb-6">
                {hasActiveFilters
                  ? 'Try adjusting your search or filters to find more scholars.'
                  : 'Check back soon as more scholars join our community.'}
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

      {/* Profile Modal */}
      {showProfileModal && selectedScholar && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-3xl w-full my-8">
            {/* Modal Header */}
            <div className="bg-purple-900 text-white px-6 py-5 rounded-t-xl">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-8 h-8 text-purple-900" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-1">{selectedScholar.displayName}</h2>
                    <p className="text-purple-100 text-sm">
                      {selectedScholar.discipline}
                      {selectedScholar.institution && ` • ${selectedScholar.institution}`}
                    </p>
                    {selectedScholar.yearInProgram && (
                      <p className="text-purple-200 text-xs mt-1">{selectedScholar.yearInProgram}</p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setShowProfileModal(false)}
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
                  const levelBadge = getLevelBadge(selectedScholar.academicLevel);
                  const trackInfo = getTrackBadge(selectedScholar.track);
                  const TrackIcon = trackInfo.icon;

                  return (
                    <>
                      <span className={`px-3 py-1.5 ${levelBadge.bg} ${levelBadge.text} rounded-lg text-sm font-semibold`}>
                        {levelBadge.label}
                      </span>
                      <span className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-semibold flex items-center gap-1.5">
                        <TrackIcon className="w-4 h-4" />
                        {trackInfo.label}
                      </span>
                      {selectedScholar.isAlumni && (
                        <span className="px-3 py-1.5 bg-yellow-100 text-yellow-800 rounded-lg text-sm font-semibold flex items-center gap-1.5">
                          <Award className="w-4 h-4" />
                          Alumni
                        </span>
                      )}
                      {selectedScholar.applicationStage && (
                        <span className="px-3 py-1.5 bg-blue-100 text-blue-800 rounded-lg text-sm font-semibold">
                          {getStageLabel(selectedScholar.applicationStage)}
                        </span>
                      )}
                    </>
                  );
                })()}
              </div>

              {/* Academic Journey */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                  Academic Journey
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {selectedScholar.academicJourney}
                </p>
                {selectedScholar.previousBackground && (
                  <p className="mt-3 text-sm text-gray-600 italic">
                    {selectedScholar.previousBackground}
                  </p>
                )}
              </div>

              {/* Current Focus */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-600" />
                  Current Focus
                </h3>
                <p className="text-gray-700">
                  {selectedScholar.currentFocus}
                </p>
              </div>

              {/* Research Interests */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                  Research Interests
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedScholar.researchInterests.map((interest, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-purple-50 text-purple-800 rounded-lg text-sm font-medium"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {/* Program Goals */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                  Program Goals
                </h3>
                <ul className="space-y-2">
                  {selectedScholar.programGoals.map((goal, idx) => (
                    <li key={idx} className="text-gray-700 flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-green-600" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Shared Advice */}
              {selectedScholar.sharedAdvice && (
                <div className="mb-6 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-xl">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-600" />
                    Shared Advice
                  </h3>
                  <p className="text-gray-800 italic leading-relaxed">
                    "{selectedScholar.sharedAdvice}"
                  </p>
                </div>
              )}

              {/* Mentor CTA */}
              <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-5">
                <div className="flex items-start gap-3 mb-3">
                  <MessageSquare className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-purple-900 mb-1">
                      Interested in a similar path?
                    </h4>
                    <p className="text-sm text-purple-800">
                      Your mentor can help you explore this journey and may facilitate connections if appropriate.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowMentorCTA(true)}
                  className="w-full px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium text-sm flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Discuss with My Mentor
                </button>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 px-6 py-4 rounded-b-xl border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setShowProfileModal(false)}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mentor Discussion CTA Modal */}
      {showMentorCTA && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                Connect with Your Mentor
              </h3>
              <p className="text-gray-600 text-center mb-6">
                We're redirecting you to your mentor chat where you can discuss this scholar's journey and explore similar paths.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowMentorCTA(false)}
                  className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowMentorCTA(false);
                    setShowProfileModal(false);
                    window.location.href = '/mentee/messages/mentor';
                  }}
                  className="flex-1 px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
                >
                  Go to Chat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </MenteeLayout>
  );
}
