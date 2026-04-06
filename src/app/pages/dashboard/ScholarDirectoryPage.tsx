import { DashboardLayout } from '@/app/components/DashboardLayout';
import { Search, Filter, Sparkles, MapPin, Award, X, ChevronDown, UserCheck, MessageSquare, Users, CheckCircle, Clock, Globe, Send } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ScholarDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<'all' | 'mentor' | 'mentee'>('all');
  const [selectedDisciplines, setSelectedDisciplines] = useState<string[]>([]);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [mentorStatus, setMentorStatus] = useState<string[]>([]);
  const [hasInternationalExp, setHasInternationalExp] = useState<boolean | null>(null);
  const [availabilityFilter, setAvailabilityFilter] = useState<string | null>(null);

  const disciplines = [
    'Computer Science',
    'Biology',
    'Chemistry',
    'Physics',
    'Mathematics',
    'History',
    'Sociology',
    'Economics',
    'Political Science',
    'Psychology',
    'Engineering',
    'Literature',
  ];

  const scholars = [
    {
      id: 1,
      name: 'Dr. Priya Sharma',
      role: 'mentor' as const,
      discipline: 'Computer Science',
      institution: 'Massachusetts Institute of Technology',
      country: 'USA',
      researchInterests: ['Machine Learning', 'AI Ethics', 'Computer Vision', 'Neural Networks'],
      availability: 'accepting',
      mentorStatus: 'Faculty',
      internationalExperience: true,
      bio: 'Assistant Professor specializing in ethical AI development and machine learning applications.',
      currentMentees: 2,
      maxMentees: 4,
      yearsExperience: 8
    },
    {
      id: 2,
      name: 'Raj Kumar Singh',
      role: 'mentee' as const,
      discipline: 'Biology',
      institution: 'Indian Institute of Science',
      country: 'India',
      researchInterests: ['Genetics', 'Bioinformatics', 'Molecular Biology', 'Computational Biology'],
      availability: 'available',
      mentorStatus: 'Graduate Student',
      internationalExperience: false,
      bio: 'PhD candidate researching genetic markers for disease susceptibility.',
      academicLevel: 'PhD Year 3'
    },
    {
      id: 3,
      name: 'Dr. Anita Desai',
      role: 'mentor' as const,
      discipline: 'History',
      institution: 'Oxford University',
      country: 'UK',
      researchInterests: ['Colonial History', 'South Asian Studies', 'Postcolonial Theory', 'Cultural Heritage'],
      availability: 'limited',
      mentorStatus: 'Faculty',
      internationalExperience: true,
      bio: 'Associate Professor with expertise in colonial and postcolonial South Asian history.',
      currentMentees: 3,
      maxMentees: 3,
      yearsExperience: 12
    },
    {
      id: 4,
      name: 'Prof. Amit Patel',
      role: 'mentor' as const,
      discipline: 'Economics',
      institution: 'London School of Economics',
      country: 'UK',
      researchInterests: ['Development Economics', 'Labor Economics', 'Economic Policy', 'Inequality'],
      availability: 'accepting',
      mentorStatus: 'Faculty',
      internationalExperience: true,
      bio: 'Professor specializing in development economics and labor market analysis.',
      currentMentees: 1,
      maxMentees: 4,
      yearsExperience: 15
    },
    {
      id: 5,
      name: 'Sunita Malhotra',
      role: 'mentee' as const,
      discipline: 'Sociology',
      institution: 'University of California, Berkeley',
      country: 'USA',
      researchInterests: ['Urban Sociology', 'Migration Studies', 'Social Movements', 'Community Organizing'],
      availability: 'available',
      mentorStatus: 'Graduate Student',
      internationalExperience: true,
      bio: 'PhD student studying migration patterns and urban community development.',
      academicLevel: 'PhD Year 2'
    },
    {
      id: 6,
      name: 'Dr. Vikram Mehta',
      role: 'mentor' as const,
      discipline: 'Physics',
      institution: 'CERN',
      country: 'Switzerland',
      researchInterests: ['Particle Physics', 'Quantum Mechanics', 'High-Energy Physics', 'Experimental Physics'],
      availability: 'not-available',
      mentorStatus: 'Professional',
      internationalExperience: true,
      bio: 'Research scientist at CERN working on particle physics experiments.',
      currentMentees: 4,
      maxMentees: 4,
      yearsExperience: 10
    },
    {
      id: 7,
      name: 'Maya Krishnan',
      role: 'mentee' as const,
      discipline: 'Psychology',
      institution: 'University of Toronto',
      country: 'Canada',
      researchInterests: ['Clinical Psychology', 'Mental Health', 'Trauma Studies', 'Community Psychology'],
      availability: 'available',
      mentorStatus: 'Graduate Student',
      internationalExperience: true,
      bio: 'Masters student focusing on trauma-informed mental health interventions.',
      academicLevel: 'Masters Year 2'
    },
    {
      id: 8,
      name: 'Dr. Rajesh Gupta',
      role: 'mentor' as const,
      discipline: 'Engineering',
      institution: 'Stanford University',
      country: 'USA',
      researchInterests: ['Renewable Energy', 'Sustainable Design', 'Green Technology', 'Energy Systems'],
      availability: 'accepting',
      mentorStatus: 'Faculty',
      internationalExperience: true,
      bio: 'Professor of Mechanical Engineering specializing in renewable energy systems.',
      currentMentees: 2,
      maxMentees: 5,
      yearsExperience: 14
    },
  ];

  const toggleDiscipline = (discipline: string) => {
    setSelectedDisciplines(prev =>
      prev.includes(discipline)
        ? prev.filter(d => d !== discipline)
        : [...prev, discipline]
    );
  };

  const toggleMentorStatus = (status: string) => {
    setMentorStatus(prev =>
      prev.includes(status)
        ? prev.filter(s => s !== status)
        : [...prev, status]
    );
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedRole('all');
    setSelectedDisciplines([]);
    setMentorStatus([]);
    setHasInternationalExp(null);
    setAvailabilityFilter(null);
  };

  const filteredScholars = scholars.filter(scholar => {
    // Text search
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = !searchQuery ||
      scholar.name.toLowerCase().includes(searchLower) ||
      scholar.discipline.toLowerCase().includes(searchLower) ||
      scholar.institution.toLowerCase().includes(searchLower) ||
      scholar.researchInterests.some(interest => interest.toLowerCase().includes(searchLower)) ||
      scholar.bio.toLowerCase().includes(searchLower);

    // Role filter
    const matchesRole = selectedRole === 'all' || scholar.role === selectedRole;

    // Discipline filter
    const matchesDiscipline = selectedDisciplines.length === 0 ||
      selectedDisciplines.includes(scholar.discipline);

    // Mentor status filter
    const matchesMentorStatus = mentorStatus.length === 0 ||
      mentorStatus.includes(scholar.mentorStatus);

    // International experience filter
    const matchesInternational = hasInternationalExp === null ||
      scholar.internationalExperience === hasInternationalExp;

    // Availability filter
    const matchesAvailability = !availabilityFilter ||
      scholar.availability === availabilityFilter;

    return matchesSearch && matchesRole && matchesDiscipline &&
           matchesMentorStatus && matchesInternational && matchesAvailability;
  });

  const getAvailabilityBadge = (scholar: typeof scholars[0]) => {
    if (scholar.role === 'mentee') {
      return null;
    }

    switch (scholar.availability) {
      case 'accepting':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
            <CheckCircle className="w-3 h-3" />
            Accepting Mentees
          </span>
        );
      case 'limited':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium">
            <Clock className="w-3 h-3" />
            Limited Availability
          </span>
        );
      case 'not-available':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
            <X className="w-3 h-3" />
            Not Available
          </span>
        );
    }
  };

  const activeFilterCount = selectedDisciplines.length + mentorStatus.length +
    (hasInternationalExp !== null ? 1 : 0) + (availabilityFilter ? 1 : 0);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Scholar Directory</h1>
          <p className="text-gray-600">Connect with mentors and fellow scholars worldwide</p>
        </div>

        {/* AI Search Explanation Banner */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-purple-500 p-5 mb-8 rounded-lg">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-purple-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-purple-900 mb-1">AI-Powered Semantic Search</p>
              <p className="text-sm text-purple-800">
                Our intelligent search understands research themes and context, not just exact keywords. 
                Try searching by concepts like "climate change policy" or "machine learning ethics" to find scholars 
                with related interests.
              </p>
            </div>
          </div>
        </div>

        {/* Helper Text */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-8">
          <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
            <Users className="w-5 h-5" />
            How to Use the Scholar Directory
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
            <div>
              <p className="font-medium mb-1">🎓 Request Mentorship from Mentors</p>
              <p className="text-blue-700">Connect with experienced mentors for long-term one-to-one guidance and support on your academic journey</p>
            </div>
            <div>
              <p className="font-medium mb-1">🤝 Collaborate with Peer Scholars</p>
              <p className="text-blue-700">Connect with fellow mentees for peer support, study groups, and research collaboration opportunities</p>
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8 shadow-sm">
          {/* Global Search Bar */}
          <div className="mb-5">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, discipline, research interests, or themes..."
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Role Filters */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Role</label>
            <div className="flex gap-2">
              {[
                { value: 'all', label: 'All Scholars' },
                { value: 'mentor', label: 'Mentors' },
                { value: 'mentee', label: 'Peer Scholars' }
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSelectedRole(option.value as any)}
                  className={`px-4 py-2 rounded-lg border-2 transition-colors font-medium ${
                    selectedRole === option.value
                      ? 'border-blue-900 bg-blue-50 text-blue-900'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Discipline Chips */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Discipline</label>
            <div className="flex flex-wrap gap-2">
              {disciplines.map((discipline) => (
                <button
                  key={discipline}
                  onClick={() => toggleDiscipline(discipline)}
                  className={`px-4 py-2 rounded-full border-2 transition-colors text-sm font-medium ${
                    selectedDisciplines.includes(discipline)
                      ? 'border-maroon-700 bg-maroon-50 text-maroon-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  {discipline}
                  {selectedDisciplines.includes(discipline) && (
                    <X className="inline-block w-3 h-3 ml-1" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Advanced Filters Toggle */}
          <button
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className="flex items-center gap-2 text-blue-900 font-medium hover:underline mb-4"
          >
            <Filter className="w-4 h-4" />
            Advanced Filters
            {activeFilterCount > 0 && (
              <span className="px-2 py-0.5 bg-blue-900 text-white rounded-full text-xs">
                {activeFilterCount}
              </span>
            )}
            <ChevronDown className={`w-4 h-4 transition-transform ${showAdvancedFilters ? 'rotate-180' : ''}`} />
          </button>

          {/* Advanced Filters */}
          {showAdvancedFilters && (
            <div className="border-t border-gray-200 pt-5 space-y-5">
              {/* Mentor Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mentor Status</label>
                <div className="flex flex-wrap gap-2">
                  {['Faculty', 'Professional', 'Graduate Student'].map((status) => (
                    <button
                      key={status}
                      onClick={() => toggleMentorStatus(status)}
                      className={`px-4 py-2 rounded-lg border-2 transition-colors text-sm ${
                        mentorStatus.includes(status)
                          ? 'border-blue-900 bg-blue-50 text-blue-900'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* International Experience */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">International Experience</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setHasInternationalExp(true)}
                    className={`px-4 py-2 rounded-lg border-2 transition-colors text-sm ${
                      hasInternationalExp === true
                        ? 'border-blue-900 bg-blue-50 text-blue-900'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => setHasInternationalExp(false)}
                    className={`px-4 py-2 rounded-lg border-2 transition-colors text-sm ${
                      hasInternationalExp === false
                        ? 'border-blue-900 bg-blue-50 text-blue-900'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    No
                  </button>
                  <button
                    onClick={() => setHasInternationalExp(null)}
                    className={`px-4 py-2 rounded-lg border-2 transition-colors text-sm ${
                      hasInternationalExp === null
                        ? 'border-blue-900 bg-blue-50 text-blue-900'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    Any
                  </button>
                </div>
              </div>

              {/* Availability for Mentoring */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Availability for Mentoring</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { value: null, label: 'Any' },
                    { value: 'accepting', label: 'Accepting Mentees' },
                    { value: 'limited', label: 'Limited Availability' },
                  ].map((option) => (
                    <button
                      key={option.label}
                      onClick={() => setAvailabilityFilter(option.value)}
                      className={`px-4 py-2 rounded-lg border-2 transition-colors text-sm ${
                        availabilityFilter === option.value
                          ? 'border-blue-900 bg-blue-50 text-blue-900'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={clearAllFilters}
                className="text-sm text-gray-600 hover:text-gray-900 underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-700">
            <span className="font-semibold">{filteredScholars.length}</span> scholar{filteredScholars.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Scholar Cards Grid */}
        {filteredScholars.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No scholars found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search or filters to find scholars
            </p>
            <button
              onClick={clearAllFilters}
              className="px-6 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredScholars.map((scholar) => (
              <div
                key={scholar.id}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-xl transition-all duration-200 flex flex-col"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-900 to-blue-700 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {scholar.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      scholar.role === 'mentor'
                        ? 'bg-maroon-100 text-maroon-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {scholar.role === 'mentor' ? 'Mentor' : 'Peer Scholar'}
                    </span>
                    {getAvailabilityBadge(scholar)}
                  </div>
                </div>

                {/* Scholar Info */}
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{scholar.name}</h3>
                  <p className="text-sm font-medium text-blue-900 mb-2">{scholar.discipline}</p>
                </div>

                {/* Institution & Location */}
                <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-start gap-2 text-sm text-gray-700">
                    <Award className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-500" />
                    <span>{scholar.institution}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Globe className="w-4 h-4 flex-shrink-0 text-gray-500" />
                    <span>{scholar.country}</span>
                  </div>
                  {scholar.role === 'mentee' && scholar.academicLevel && (
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <UserCheck className="w-4 h-4 flex-shrink-0 text-gray-500" />
                      <span>{scholar.academicLevel}</span>
                    </div>
                  )}
                  {scholar.role === 'mentor' && scholar.currentMentees !== undefined && (
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Users className="w-4 h-4 flex-shrink-0 text-gray-500" />
                      <span>{scholar.currentMentees}/{scholar.maxMentees} current mentees</span>
                    </div>
                  )}
                </div>

                {/* Bio */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {scholar.bio}
                </p>

                {/* Research Interest Tags */}
                <div className="mb-5 flex-1">
                  <p className="text-xs font-medium text-gray-700 mb-2">Research Interests:</p>
                  <div className="flex flex-wrap gap-1">
                    {scholar.researchInterests.slice(0, 4).map((interest, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                      >
                        {interest}
                      </span>
                    ))}
                    {scholar.researchInterests.length > 4 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                        +{scholar.researchInterests.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <Link
                    to={`/directory/${scholar.id}`}
                    className="block w-full px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors text-center font-medium text-sm"
                  >
                    View Profile
                  </Link>
                  {scholar.role === 'mentor' ? (
                    <button
                      className={`w-full px-4 py-2 rounded-lg transition-colors text-center font-medium text-sm flex items-center justify-center gap-2 ${
                        scholar.availability === 'accepting'
                          ? 'border-2 border-maroon-700 text-maroon-700 hover:bg-maroon-50'
                          : 'border-2 border-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      disabled={scholar.availability !== 'accepting'}
                    >
                      <UserCheck className="w-4 h-4" />
                      Request Mentorship
                    </button>
                  ) : (
                    <button className="w-full px-4 py-2 border-2 border-blue-900 text-blue-900 rounded-lg hover:bg-blue-50 transition-colors text-center font-medium text-sm flex items-center justify-center gap-2">
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}