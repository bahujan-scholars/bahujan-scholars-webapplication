import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import { 
  Sparkles, GitBranch, CheckCircle, RefreshCw, Search, Filter, 
  X, TrendingUp, ArrowRight, Clock, Target, Users, MapPin, 
  GraduationCap, BookOpen, ChevronDown, ChevronUp, AlertCircle, 
  Info, Eye, ExternalLink, AlertTriangle
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface Match {
  id: string;
  mentor: {
    name: string;
    academicTrack: string;
    researchThemes: string[];
    location: string;
    currentLoad: number;
    maxCapacity: number;
    availability: string;
  };
  mentee: {
    name: string;
    academicTrack: string;
    researchThemes: string[];
    academicGoal: string;
    location: string;
    isMatched: boolean;
  };
  matchScore: number;
  matchReasons: string[];
  missionAlignment: string;
  status: 'available' | 'unavailable' | 'approved';
  matchType?: 'ai' | 'manual';
}

interface ProfileOption {
  name: string;
  track: string;
  themes: string[];
  capacity?: string;
  currentLoad?: number;
  maxCapacity?: number;
  goal?: string;
  location: string;
}

export default function MatchingSystemPage() {
  const navigate = useNavigate();
  
  // Filter states
  const [filterTrack, setFilterTrack] = useState('all');
  const [filterGoal, setFilterGoal] = useState('all');
  const [viewMode, setViewMode] = useState<'top' | 'all'>('top');
  
  // UI states
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showReassignModal, setShowReassignModal] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  // Match states
  const [matchToConfirm, setMatchToConfirm] = useState<Match | null>(null);
  const [matchToReassign, setMatchToReassign] = useState<Match | null>(null);
  const [reassignType, setReassignType] = useState<'mentor' | 'mentee'>('mentor');
  const [reassignStep, setReassignStep] = useState<1 | 2>(1);
  const [selectedReplacement, setSelectedReplacement] = useState<string>('');
  
  // Manual override states
  const [selectedMentor, setSelectedMentor] = useState('');
  const [selectedMentee, setSelectedMentee] = useState('');
  const [showCompatibilityPreview, setShowCompatibilityPreview] = useState(false);
  const [compatibilityScore, setCompatibilityScore] = useState(0);
  const [compatibilityStrengths, setCompatibilityStrengths] = useState<string[]>([]);
  const [compatibilityWarnings, setCompatibilityWarnings] = useState<string[]>([]);
  const [mentorSearch, setMentorSearch] = useState('');
  const [menteeSearch, setMenteeSearch] = useState('');
  const [showMentorDropdown, setShowMentorDropdown] = useState(false);
  const [showMenteeDropdown, setShowMenteeDropdown] = useState(false);
  
  const academicTracks = [
    'Social Sciences',
    'Humanities',
    'STEM',
    'Law & Policy',
    'Education',
    'Interdisciplinary'
  ];

  const academicGoals = [
    'PhD Applications',
    'Masters Applications',
    'Research Proposal Development',
    'Academic Publications',
    'Fellowship Applications',
    'International Applications'
  ];

  const [suggestedMatches, setSuggestedMatches] = useState<Match[]>([
    {
      id: '1',
      mentor: {
        name: 'Dr. Aisha Patel',
        academicTrack: 'Social Sciences',
        researchThemes: ['Caste & Inequality', 'Social Justice', 'Gender Studies'],
        location: 'Stanford, USA',
        currentLoad: 2,
        maxCapacity: 4,
        availability: 'Weekends'
      },
      mentee: {
        name: 'Amit Singh',
        academicTrack: 'Social Sciences',
        researchThemes: ['Caste & Inequality', 'Dalit Studies'],
        academicGoal: 'PhD Applications',
        location: 'Delhi, India',
        isMatched: false
      },
      matchScore: 95,
      matchReasons: [
        'Perfect research theme alignment on caste studies',
        'Mentor published extensively in mentee\'s area',
        'Compatible time zones for regular meetings'
      ],
      missionAlignment: 'Strong: Both focus on caste studies and social justice',
      status: 'available',
      matchType: 'ai'
    },
    {
      id: '2',
      mentor: {
        name: 'Prof. Rajesh Kumar',
        academicTrack: 'Law & Policy',
        researchThemes: ['Public Policy', 'Education Equity', 'Social Justice'],
        location: 'Harvard, USA',
        currentLoad: 1,
        maxCapacity: 3,
        availability: 'Evenings'
      },
      mentee: {
        name: 'Neha Desai',
        academicTrack: 'Law & Policy',
        researchThemes: ['Education Equity', 'Public Policy'],
        academicGoal: 'Research Proposal Development',
        location: 'Mumbai, India',
        isMatched: false
      },
      matchScore: 92,
      matchReasons: [
        'Exact track and theme alignment',
        'Mentor\'s policy expertise matches mentee\'s goals',
        'Strong time zone compatibility'
      ],
      missionAlignment: 'Direct: Educational equity for marginalized communities',
      status: 'available',
      matchType: 'ai'
    },
    {
      id: '3',
      mentor: {
        name: 'Dr. Priya Sharma',
        academicTrack: 'Humanities',
        researchThemes: ['Dalit Studies', 'Gender Studies'],
        location: 'Oxford, UK',
        currentLoad: 2,
        maxCapacity: 4,
        availability: 'Flexible'
      },
      mentee: {
        name: 'Rohan Verma',
        academicTrack: 'Interdisciplinary',
        researchThemes: ['Gender Studies', 'Dalit Studies'],
        academicGoal: 'Academic Publications',
        location: 'Bangalore, India',
        isMatched: false
      },
      matchScore: 88,
      matchReasons: [
        'Strong intersectional research alignment',
        'Mentor has extensive publication experience',
        'Both use qualitative methods'
      ],
      missionAlignment: 'Core: Intersectional approach centering marginalized voices',
      status: 'available',
      matchType: 'ai'
    },
    {
      id: '4',
      mentor: {
        name: 'Dr. Aisha Patel',
        academicTrack: 'Social Sciences',
        researchThemes: ['Caste & Inequality', 'Social Justice', 'Gender Studies'],
        location: 'Stanford, USA',
        currentLoad: 2,
        maxCapacity: 4,
        availability: 'Weekends'
      },
      mentee: {
        name: 'Neha Desai',
        academicTrack: 'Law & Policy',
        researchThemes: ['Education Equity', 'Public Policy'],
        academicGoal: 'Research Proposal Development',
        location: 'Mumbai, India',
        isMatched: false
      },
      matchScore: 82,
      matchReasons: [
        'Interdisciplinary alignment beneficial',
        'Mentor\'s social justice work complements policy focus',
        'Good availability compatibility'
      ],
      missionAlignment: 'Aligned: Bridging social research and policy',
      status: 'available',
      matchType: 'ai'
    },
    {
      id: '5',
      mentor: {
        name: 'Prof. Arjun Reddy',
        academicTrack: 'Interdisciplinary',
        researchThemes: ['Technology & Society', 'Social Justice'],
        location: 'UC Berkeley, USA',
        currentLoad: 3,
        maxCapacity: 3,
        availability: 'Monthly'
      },
      mentee: {
        name: 'Lakshmi Iyer',
        academicTrack: 'STEM',
        researchThemes: ['Technology & Society', 'Health Disparities'],
        academicGoal: 'Fellowship Applications',
        location: 'Chennai, India',
        isMatched: false
      },
      matchScore: 78,
      matchReasons: [
        'Technology and social justice overlap',
        'Mentor can bridge STEM and social impact',
        'Fellowship application expertise'
      ],
      missionAlignment: 'Supportive: Using technology for social equity',
      status: 'available',
      matchType: 'ai'
    },
    {
      id: '6',
      mentor: {
        name: 'Dr. Maya Joshi',
        academicTrack: 'Law & Policy',
        researchThemes: ['Public Policy', 'Social Justice'],
        location: 'Yale, USA',
        currentLoad: 1,
        maxCapacity: 3,
        availability: 'Weekly'
      },
      mentee: {
        name: 'Prakash Ambedkar',
        academicTrack: 'Law & Policy',
        researchThemes: ['Social Justice', 'Caste & Inequality'],
        academicGoal: 'International Applications',
        location: 'Nagpur, India',
        isMatched: false
      },
      matchScore: 72,
      matchReasons: [
        'Exact track match',
        'Social justice focus alignment',
        'International admissions experience'
      ],
      missionAlignment: 'Aligned: Legal frameworks for social justice',
      status: 'available',
      matchType: 'ai'
    }
  ]);

  const mentorProfiles: ProfileOption[] = [
    {
      name: 'Dr. Aisha Patel',
      track: 'Social Sciences',
      themes: ['Caste & Inequality', 'Social Justice'],
      currentLoad: 2,
      maxCapacity: 4,
      capacity: '2/4',
      location: 'Stanford, USA'
    },
    {
      name: 'Prof. Rajesh Kumar',
      track: 'Law & Policy',
      themes: ['Public Policy', 'Education Equity'],
      currentLoad: 1,
      maxCapacity: 3,
      capacity: '1/3',
      location: 'Harvard, USA'
    },
    {
      name: 'Dr. Priya Sharma',
      track: 'Humanities',
      themes: ['Dalit Studies', 'Gender Studies'],
      currentLoad: 2,
      maxCapacity: 4,
      capacity: '2/4',
      location: 'Oxford, UK'
    },
    {
      name: 'Prof. Arjun Reddy',
      track: 'Interdisciplinary',
      themes: ['Technology & Society', 'Social Justice'],
      currentLoad: 3,
      maxCapacity: 3,
      capacity: '3/3',
      location: 'UC Berkeley, USA'
    }
  ];

  const menteeProfiles: ProfileOption[] = [
    {
      name: 'Amit Singh',
      track: 'Social Sciences',
      themes: ['Caste & Inequality', 'Dalit Studies'],
      goal: 'PhD Applications',
      location: 'Delhi, India'
    },
    {
      name: 'Neha Desai',
      track: 'Law & Policy',
      themes: ['Education Equity', 'Public Policy'],
      goal: 'Research Proposal Development',
      location: 'Mumbai, India'
    },
    {
      name: 'Rohan Verma',
      track: 'Interdisciplinary',
      themes: ['Gender Studies', 'Dalit Studies'],
      goal: 'Academic Publications',
      location: 'Bangalore, India'
    },
    {
      name: 'Lakshmi Iyer',
      track: 'STEM',
      themes: ['Technology & Society', 'Health Disparities'],
      goal: 'Fellowship Applications',
      location: 'Chennai, India'
    }
  ];

  // Alternative mentors for reassignment
  const alternativeMentors = [
    {
      name: 'Dr. Sunita Reddy',
      track: 'Social Sciences',
      themes: ['Caste & Inequality', 'Gender Studies'],
      currentLoad: 1,
      maxCapacity: 3,
      score: 88,
      location: 'Princeton, USA'
    },
    {
      name: 'Prof. Dinesh Nair',
      track: 'Law & Policy',
      themes: ['Public Policy', 'Social Justice'],
      currentLoad: 0,
      maxCapacity: 2,
      score: 85,
      location: 'Columbia, USA'
    },
    {
      name: 'Dr. Kavita Mehta',
      track: 'Humanities',
      themes: ['Dalit Studies', 'Education Equity'],
      currentLoad: 2,
      maxCapacity: 4,
      score: 80,
      location: 'Cambridge, UK'
    }
  ];

  // Alternative mentees for reassignment
  const alternativeMentees = [
    {
      name: 'Sanjay Patil',
      track: 'Social Sciences',
      themes: ['Caste & Inequality', 'Social Movements'],
      goal: 'PhD Applications',
      score: 87,
      location: 'Pune, India'
    },
    {
      name: 'Priya Kumari',
      track: 'Law & Policy',
      themes: ['Public Policy', 'Legal Advocacy'],
      goal: 'Masters Applications',
      score: 83,
      location: 'Delhi, India'
    },
    {
      name: 'Deepak Singh',
      track: 'Education',
      themes: ['Education Equity', 'Social Justice'],
      goal: 'Research Proposal Development',
      score: 79,
      location: 'Mumbai, India'
    }
  ];

  // Separate matches by score
  // Filter to show ONLY eligible matches: mentors with capacity AND unmatched mentees
  const eligibleMatches = suggestedMatches.filter(m => {
    // Must be available status
    if (m.status !== 'available') return false;
    
    // Mentor must have available capacity
    const mentorHasCapacity = m.mentor.currentLoad < m.mentor.maxCapacity;
    if (!mentorHasCapacity) return false;
    
    // Mentee must be unmatched
    if (m.mentee.isMatched) return false;
    
    return true;
  });

  const topMatches = eligibleMatches.filter(m => m.matchScore >= 85);
  const additionalMatches = eligibleMatches.filter(m => m.matchScore >= 65 && m.matchScore < 85);
  
  const matchesToShow = viewMode === 'top' ? topMatches : eligibleMatches;
  const itemsPerPage = 10;
  const totalPages = Math.ceil(additionalMatches.length / itemsPerPage);
  const paginatedAdditionalMatches = additionalMatches.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getScoreBadge = (score: number) => {
    if (score >= 85) return { label: 'Excellent', color: 'bg-green-100 text-green-700 border-green-300' };
    if (score >= 65) return { label: 'Good', color: 'bg-blue-100 text-blue-700 border-blue-300' };
    return { label: 'Fair', color: 'bg-amber-100 text-amber-700 border-amber-300' };
  };

  const toggleCardExpansion = (id: string) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedCards(newExpanded);
  };

  const isMentorAtCapacity = (match: Match) => {
    return match.mentor.currentLoad >= match.mentor.maxCapacity;
  };

  const approveMatch = (match: Match) => {
    setMatchToConfirm(match);
    setShowConfirmModal(true);
  };

  const confirmApproval = () => {
    if (!matchToConfirm) return;
    
    const menteeName = matchToConfirm.mentee.name;
    const mentorName = matchToConfirm.mentor.name;
    
    // Update all matches
    setSuggestedMatches(prev => prev.map(m => {
      // Remove the approved match
      if (m.id === matchToConfirm.id) {
        return { ...m, status: 'approved' as const };
      }
      // Mark other matches with same mentee as unavailable
      if (m.mentee.name === menteeName && m.id !== matchToConfirm.id) {
        return { 
          ...m, 
          status: 'unavailable' as const,
          mentee: { ...m.mentee, isMatched: true }
        };
      }
      // Increment mentor load for matches with same mentor
      if (m.mentor.name === mentorName && m.id !== matchToConfirm.id) {
        return {
          ...m,
          mentor: { ...m.mentor, currentLoad: m.mentor.currentLoad + 1 }
        };
      }
      return m;
    }));
    
    setShowConfirmModal(false);
    setToastMessage('Mentorship successfully created!');
    setShowSuccessToast(true);
    setMatchToConfirm(null);
    setTimeout(() => setShowSuccessToast(false), 5000);
  };

  const openReassignModal = (match: Match) => {
    setMatchToReassign(match);
    setReassignType('mentor');
    setReassignStep(1);
    setSelectedReplacement('');
    setShowReassignModal(true);
  };

  const proceedToAlternatives = () => {
    setReassignStep(2);
  };

  const confirmReassignment = () => {
    if (!matchToReassign || !selectedReplacement) return;
    
    setShowReassignModal(false);
    setIsLoading(true);
    
    setTimeout(() => {
      // Mark original match as unavailable
      setSuggestedMatches(prev => prev.map(m => 
        m.id === matchToReassign.id 
          ? { ...m, status: 'unavailable' as const }
          : m
      ));
      
      // Create new match with replacement
      const newMatch: Match = {
        id: 'reassigned-' + Date.now(),
        mentor: reassignType === 'mentor' 
          ? {
              name: selectedReplacement,
              academicTrack: alternativeMentors.find(m => m.name === selectedReplacement)?.track || '',
              researchThemes: alternativeMentors.find(m => m.name === selectedReplacement)?.themes || [],
              location: alternativeMentors.find(m => m.name === selectedReplacement)?.location || '',
              currentLoad: alternativeMentors.find(m => m.name === selectedReplacement)?.currentLoad || 0,
              maxCapacity: alternativeMentors.find(m => m.name === selectedReplacement)?.maxCapacity || 3,
              availability: 'TBD'
            }
          : matchToReassign.mentor,
        mentee: reassignType === 'mentee'
          ? {
              name: selectedReplacement,
              academicTrack: alternativeMentees.find(m => m.name === selectedReplacement)?.track || '',
              researchThemes: alternativeMentees.find(m => m.name === selectedReplacement)?.themes || [],
              academicGoal: alternativeMentees.find(m => m.name === selectedReplacement)?.goal || '',
              location: alternativeMentees.find(m => m.name === selectedReplacement)?.location || '',
              isMatched: false
            }
          : matchToReassign.mentee,
        matchScore: reassignType === 'mentor'
          ? (alternativeMentors.find(m => m.name === selectedReplacement)?.score || 75)
          : (alternativeMentees.find(m => m.name === selectedReplacement)?.score || 75),
        matchReasons: ['Reassigned by admin'],
        missionAlignment: 'Reassigned match',
        status: 'available',
        matchType: 'manual'
      };
      
      setSuggestedMatches(prev => [...prev, newMatch]);
      setIsLoading(false);
      setToastMessage('Match reassigned successfully!');
      setShowSuccessToast(true);
      setMatchToReassign(null);
      setSelectedReplacement('');
      setReassignStep(1);
      setTimeout(() => setShowSuccessToast(false), 5000);
    }, 1000);
  };

  const calculateCompatibility = () => {
    if (!selectedMentor || !selectedMentee) return;
    
    const mentor = mentorProfiles.find(m => m.name === selectedMentor);
    const mentee = menteeProfiles.find(m => m.name === selectedMentee);
    
    if (!mentor || !mentee) return;
    
    let score = 50;
    const strengths: string[] = [];
    const warnings: string[] = [];
    
    // Track match
    if (mentor.track === mentee.track) {
      score += 20;
      strengths.push('Same academic track');
    } else {
      warnings.push('Different academic tracks - verify complementary research');
    }
    
    // Theme overlap
    const overlap = mentor.themes.filter(t => mentee.themes.includes(t));
    if (overlap.length > 0) {
      score += overlap.length * 10;
      strengths.push(`${overlap.length} shared research theme${overlap.length > 1 ? 's' : ''}: ${overlap.join(', ')}`);
    } else {
      warnings.push('No overlapping research themes - manual alignment verification needed');
    }
    
    // Capacity check
    if (mentor.currentLoad !== undefined && mentor.maxCapacity !== undefined) {
      if (mentor.currentLoad >= mentor.maxCapacity) {
        warnings.push('⚠️ Mentor is at full capacity');
        score -= 20;
      } else {
        strengths.push('Mentor has available capacity');
      }
    }
    
    // Location timezone consideration
    const mentorInUSA = mentor.location.includes('USA');
    const menteeInIndia = mentee.location.includes('India');
    if (mentorInUSA && menteeInIndia) {
      warnings.push('12-hour time zone difference - verify availability compatibility');
    }
    
    setCompatibilityScore(Math.max(Math.min(score, 100), 0));
    setCompatibilityStrengths(strengths);
    setCompatibilityWarnings(warnings);
    setShowCompatibilityPreview(true);
  };

  const createManualMatch = () => {
    const mentor = mentorProfiles.find(m => m.name === selectedMentor);
    const mentee = menteeProfiles.find(m => m.name === selectedMentee);
    
    if (!mentor || !mentee) return;
    
    const manualMatch: Match = {
      id: 'manual-' + Date.now(),
      mentor: {
        name: mentor.name,
        academicTrack: mentor.track,
        researchThemes: mentor.themes,
        location: mentor.location,
        currentLoad: mentor.currentLoad || 0,
        maxCapacity: mentor.maxCapacity || 3,
        availability: 'TBD'
      },
      mentee: {
        name: mentee.name,
        academicTrack: mentee.track,
        researchThemes: mentee.themes,
        academicGoal: mentee.goal || 'General mentorship',
        location: mentee.location,
        isMatched: false
      },
      matchScore: compatibilityScore,
      matchReasons: compatibilityStrengths.length > 0 ? compatibilityStrengths : ['Manually created by admin'],
      missionAlignment: 'Manual match created by admin',
      status: 'available',
      matchType: 'manual'
    };
    
    setMatchToConfirm(manualMatch);
    setShowConfirmModal(true);
    setShowCompatibilityPreview(false);
    setSelectedMentor('');
    setSelectedMentee('');
    setMentorSearch('');
    setMenteeSearch('');
  };

  const filteredMentors = mentorProfiles.filter(m => 
    m.name.toLowerCase().includes(mentorSearch.toLowerCase()) ||
    m.track.toLowerCase().includes(mentorSearch.toLowerCase())
  );

  const filteredMentees = menteeProfiles.filter(m => 
    m.name.toLowerCase().includes(menteeSearch.toLowerCase()) ||
    m.track.toLowerCase().includes(menteeSearch.toLowerCase())
  );

  const CompactMatchCard = ({ match, isTop = false }: { match: Match; isTop?: boolean }) => {
    const badge = getScoreBadge(match.matchScore);
    const isExpanded = expandedCards.has(match.id);
    
    return (
      <div className={`bg-white rounded-lg border transition-all ${
        isTop 
          ? 'border-green-300 shadow-md' 
          : 'border-gray-200 hover:border-blue-300'
      }`}>
        {/* Card Header */}
        <div className="p-4">
          
          <div className="flex items-start justify-between gap-4">
            {/* Left: Match Info */}
            <div className="flex items-start gap-3 flex-1">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white flex-shrink-0 ${
                match.matchScore >= 85 ? 'bg-green-600' : 'bg-blue-600'
              }`}>
                {match.matchScore}%
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${badge.color}`}>
                    {badge.label}
                  </span>
                  {isTop && (
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded font-medium flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Top Match
                    </span>
                  )}
                  {match.matchType === 'manual' && (
                    <span className="text-xs bg-gray-700 text-white px-2 py-0.5 rounded">Manual</span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {/* Mentor */}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-gray-900 truncate">{match.mentor.name}</p>
                      <span className="text-xs px-1.5 py-0.5 rounded bg-green-100 text-green-700 border border-green-300">
                        {match.mentor.currentLoad}/{match.mentor.maxCapacity}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-1">{match.mentor.academicTrack}</p>
                    <div className="flex flex-wrap gap-1 mb-1">
                      {match.mentor.researchThemes.slice(0, 2).map((theme, i) => (
                        <span key={i} className="text-xs bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded border border-blue-200">
                          {theme}
                        </span>
                      ))}
                      {match.mentor.researchThemes.length > 2 && (
                        <span className="text-xs text-gray-500">+{match.mentor.researchThemes.length - 2}</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{match.mentor.location}</p>
                  </div>
                  
                  {/* Mentee */}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-gray-900 truncate">{match.mentee.name}</p>
                      <span className="text-xs px-1.5 py-0.5 rounded bg-green-100 text-green-700 border border-green-300">
                        Unmatched
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-1">{match.mentee.academicTrack}</p>
                    <div className="flex flex-wrap gap-1 mb-1">
                      {match.mentee.researchThemes.slice(0, 2).map((theme, i) => (
                        <span key={i} className="text-xs bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded border border-purple-200">
                          {theme}
                        </span>
                      ))}
                      {match.mentee.researchThemes.length > 2 && (
                        <span className="text-xs text-gray-500">+{match.mentee.researchThemes.length - 2}</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{match.mentee.academicGoal}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right: Actions */}
            <div className="flex flex-col gap-2 flex-shrink-0">
              <button
                onClick={() => approveMatch(match)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 text-white rounded text-xs font-semibold hover:bg-green-700 transition-colors whitespace-nowrap"
              >
                <CheckCircle className="w-3.5 h-3.5" />
                Approve
              </button>
              <button
                onClick={() => openReassignModal(match)}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 text-gray-700 rounded text-xs font-semibold hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reassign
              </button>
              <button
                onClick={() => toggleCardExpansion(match.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 text-gray-700 rounded text-xs font-semibold hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <Eye className="w-3.5 h-3.5" />
                {isExpanded ? 'Hide' : 'Details'}
              </button>
            </div>
          </div>
          
          {/* Expandable Details */}
          {isExpanded && (
            <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
              <div className="bg-green-50 border border-green-200 rounded p-3">
                <p className="text-xs font-semibold text-gray-900 mb-2 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  Why This Match:
                </p>
                <ul className="space-y-1">
                  {match.matchReasons.map((reason, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                      <span className="text-green-600 mt-0.5">•</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded p-3">
                <p className="text-xs font-semibold text-blue-900 mb-1 flex items-center gap-1">
                  <Info className="w-4 h-4" />
                  Mission Alignment:
                </p>
                <p className="text-xs text-blue-800">{match.missionAlignment}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <Link to="/admin" className="hover:text-blue-600">Dashboard</Link>
            <span>/</span>
            <Link to="/admin/mentor-mentee-management" className="hover:text-blue-600">Mentor-Mentee Management</Link>
            <span>/</span>
            <span className="text-gray-900">AI Matching</span>
          </div>
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                AI-Powered Matching
              </h1>
              <p className="text-gray-600 text-sm mb-2">
                AI analyzes research themes, academic goals, and mission fit to suggest optimal pairings
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg px-3 py-2 inline-flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-blue-900">
                  <strong>Eligibility:</strong> This page shows only mentors with available capacity and currently unmatched mentees. A final mentorship is created only after admin approval.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg p-1">
              <button
                onClick={() => setViewMode('top')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  viewMode === 'top' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Top Matches
              </button>
              <button
                onClick={() => setViewMode('all')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  viewMode === 'all' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                All Matches
              </button>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <div className="grid grid-cols-3 gap-3 mb-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Academic Track</label>
              <select 
                value={filterTrack}
                onChange={(e) => setFilterTrack(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="all">All Tracks</option>
                {academicTracks.map(track => (
                  <option key={track} value={track}>{track}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Academic Goal</label>
              <select 
                value={filterGoal}
                onChange={(e) => setFilterGoal(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="all">All Goals</option>
                {academicGoals.map(goal => (
                  <option key={goal} value={goal}>{goal}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <div className="flex gap-2 w-full">
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded text-sm font-medium hover:bg-blue-700 flex-1">
                  <Search className="w-4 h-4" />
                  Search
                </button>
                {(filterTrack !== 'all' || filterGoal !== 'all') && (
                  <button 
                    onClick={() => {
                      setFilterTrack('all');
                      setFilterGoal('all');
                    }}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded text-sm font-medium hover:bg-gray-50"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Top Matches Section */}
        {viewMode === 'top' && topMatches.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900">Top Recommended Matches (85%+)</h2>
                <span className="text-sm text-gray-600">• {topMatches.length} excellent matches</span>
              </div>
            </div>
            <div className="space-y-3">
              {topMatches.map(match => (
                <CompactMatchCard key={match.id} match={match} isTop={true} />
              ))}
            </div>
          </div>
        )}

        {/* Additional Matches Section */}
        {viewMode === 'top' && additionalMatches.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900">Additional Compatible Matches (65-84%)</h2>
                <span className="text-sm text-gray-600">• {additionalMatches.length} good matches available</span>
              </div>
            </div>
            <div className="space-y-3">
              {paginatedAdditionalMatches.map(match => (
                <CompactMatchCard key={match.id} match={match} />
              ))}
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-4">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50"
                >
                  Previous
                </button>
                <span className="text-sm text-gray-600">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}

        {/* All Matches View */}
        {viewMode === 'all' && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">All Matches ({matchesToShow.length})</h2>
            </div>
            <div className="space-y-3">
              {matchesToShow.map(match => (
                <CompactMatchCard key={match.id} match={match} isTop={match.matchScore >= 85} />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {eligibleMatches.length === 0 && (
          <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Eligible Matches</h3>
            <p className="text-gray-600 mb-6">
              No matches available with mentors who have capacity and mentees who are unmatched.
            </p>
            <div className="flex gap-3 justify-center">
              <Link to="/admin/pending-mentors" className="px-4 py-2 bg-blue-600 text-white rounded text-sm font-medium">
                Review Pending Mentors
              </Link>
              <Link to="/admin/pending-mentees" className="px-4 py-2 border border-gray-300 text-gray-700 rounded text-sm font-medium">
                Review Pending Mentees
              </Link>
            </div>
          </div>
        )}

        {/* Manual Override */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-300 p-6">
          <div className="flex items-center gap-2 mb-4">
            <GitBranch className="w-5 h-5 text-gray-700" />
            <h2 className="text-lg font-semibold text-gray-900">Manual Override</h2>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Create a custom match with compatibility preview and warnings
          </p>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            {/* Mentor Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Mentor</label>
              <input
                type="text"
                placeholder="Search mentors..."
                value={mentorSearch}
                onChange={(e) => setMentorSearch(e.target.value)}
                onFocus={() => setShowMentorDropdown(true)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded mb-2"
              />
              {showMentorDropdown && filteredMentors.length > 0 && (
                <div className="bg-white border border-gray-300 rounded shadow-lg mb-2 max-h-64 overflow-y-auto">
                  {filteredMentors.map(mentor => (
                    <button
                      key={mentor.name}
                      onClick={() => {
                        setSelectedMentor(mentor.name);
                        setMentorSearch(mentor.name);
                        setShowMentorDropdown(false);
                        if (selectedMentee) calculateCompatibility();
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-blue-50 border-b border-gray-200 last:border-b-0"
                    >
                      <p className="font-semibold text-sm text-gray-900">{mentor.name}</p>
                      <p className="text-xs text-gray-600 mb-1">{mentor.track}</p>
                      <div className="flex flex-wrap gap-1 mb-1">
                        {mentor.themes.slice(0, 3).map((theme, i) => (
                          <span key={i} className="text-xs bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded">
                            {theme}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className={`px-1.5 py-0.5 rounded ${
                          (mentor.currentLoad || 0) >= (mentor.maxCapacity || 3)
                            ? 'bg-red-100 text-red-700'
                            : 'bg-green-100 text-green-700'
                        }`}>
                          Capacity: {mentor.capacity}
                        </span>
                        <span className="text-gray-500">{mentor.location}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {selectedMentor && !showMentorDropdown && (
                <div className="bg-blue-50 border border-blue-200 rounded p-3 text-xs">
                  {mentorProfiles.find(m => m.name === selectedMentor) && (
                    <>
                      <p className="font-semibold text-blue-900 mb-1">
                        {mentorProfiles.find(m => m.name === selectedMentor)?.track}
                      </p>
                      <div className="flex flex-wrap gap-1 mb-1">
                        {mentorProfiles.find(m => m.name === selectedMentor)?.themes.map((t, i) => (
                          <span key={i} className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded">{t}</span>
                        ))}
                      </div>
                      <p className="text-blue-700">
                        Capacity: {mentorProfiles.find(m => m.name === selectedMentor)?.capacity}
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Mentee Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Mentee</label>
              <input
                type="text"
                placeholder="Search mentees..."
                value={menteeSearch}
                onChange={(e) => setMenteeSearch(e.target.value)}
                onFocus={() => setShowMenteeDropdown(true)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded mb-2"
              />
              {showMenteeDropdown && filteredMentees.length > 0 && (
                <div className="bg-white border border-gray-300 rounded shadow-lg mb-2 max-h-64 overflow-y-auto">
                  {filteredMentees.map(mentee => (
                    <button
                      key={mentee.name}
                      onClick={() => {
                        setSelectedMentee(mentee.name);
                        setMenteeSearch(mentee.name);
                        setShowMenteeDropdown(false);
                        if (selectedMentor) calculateCompatibility();
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-purple-50 border-b border-gray-200 last:border-b-0"
                    >
                      <p className="font-semibold text-sm text-gray-900">{mentee.name}</p>
                      <p className="text-xs text-gray-600 mb-1">{mentee.track}</p>
                      <div className="flex flex-wrap gap-1 mb-1">
                        {mentee.themes.slice(0, 3).map((theme, i) => (
                          <span key={i} className="text-xs bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded">
                            {theme}
                          </span>
                        ))}
                      </div>
                      <div className="text-xs text-gray-500">
                        Goal: {mentee.goal}
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {selectedMentee && !showMenteeDropdown && (
                <div className="bg-purple-50 border border-purple-200 rounded p-3 text-xs">
                  {menteeProfiles.find(m => m.name === selectedMentee) && (
                    <>
                      <p className="font-semibold text-purple-900 mb-1">
                        {menteeProfiles.find(m => m.name === selectedMentee)?.track}
                      </p>
                      <div className="flex flex-wrap gap-1 mb-1">
                        {menteeProfiles.find(m => m.name === selectedMentee)?.themes.map((t, i) => (
                          <span key={i} className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded">{t}</span>
                        ))}
                      </div>
                      <p className="text-purple-700">
                        Goal: {menteeProfiles.find(m => m.name === selectedMentee)?.goal}
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Compatibility Preview */}
          {showCompatibilityPreview && (
            <div className="bg-white border-2 border-blue-400 rounded-lg p-4 mb-4">
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-20 h-20 rounded-lg flex flex-col items-center justify-center font-bold text-white ${
                  compatibilityScore >= 80 ? 'bg-green-600' : compatibilityScore >= 65 ? 'bg-blue-600' : 'bg-amber-600'
                }`}>
                  <span className="text-2xl">{compatibilityScore}%</span>
                  <span className="text-xs">{compatibilityScore >= 80 ? 'Strong' : compatibilityScore >= 65 ? 'Good' : 'Fair'}</span>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 mb-2">Compatibility Preview</p>
                  {compatibilityStrengths.length > 0 && (
                    <div className="mb-3">
                      <p className="text-xs font-semibold text-green-900 mb-1 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Strengths:
                      </p>
                      <ul className="space-y-0.5">
                        {compatibilityStrengths.map((strength, i) => (
                          <li key={i} className="text-xs text-green-800 flex items-start gap-1">
                            <span>•</span>
                            <span>{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {compatibilityWarnings.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-amber-900 mb-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        Warnings:
                      </p>
                      <ul className="space-y-0.5">
                        {compatibilityWarnings.map((warning, i) => (
                          <li key={i} className="text-xs text-amber-800 flex items-start gap-1">
                            <span>•</span>
                            <span>{warning}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <button
            onClick={createManualMatch}
            disabled={!showCompatibilityPreview}
            className="px-6 py-2 bg-gray-900 text-white rounded text-sm font-semibold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Create Manual Match
          </button>
        </div>

        {/* Confirmation Modal */}
        {showConfirmModal && matchToConfirm && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full">
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Confirm Match</h2>
                  <p className="text-gray-600">Create active mentorship between these scholars</p>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200 p-4 mb-6">
                  <div className="flex items-center gap-4 justify-between">
                    <div className="flex items-center gap-2 flex-1">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        {matchToConfirm.mentor.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{matchToConfirm.mentor.name}</p>
                        <p className="text-xs text-gray-600">{matchToConfirm.mentor.academicTrack}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-6 h-6 text-gray-400" />
                    <div className="flex items-center gap-2 flex-1">
                      <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        {matchToConfirm.mentee.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{matchToConfirm.mentee.name}</p>
                        <p className="text-xs text-gray-600">{matchToConfirm.mentee.academicTrack}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <p className="text-sm font-semibold text-blue-900 mb-2">What happens next:</p>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-blue-800">
                      <CheckCircle className="w-4 h-4" />
                      <span>Both parties notified via email</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-blue-800">
                      <CheckCircle className="w-4 h-4" />
                      <span>Added to Active Mentorships</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-blue-800">
                      <CheckCircle className="w-4 h-4" />
                      <span>Other matches with same mentee marked unavailable</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={confirmApproval}
                    className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
                  >
                    Confirm & Create Mentorship
                  </button>
                  <button
                    onClick={() => {
                      setShowConfirmModal(false);
                      setMatchToConfirm(null);
                    }}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reassign Modal */}
        {showReassignModal && matchToReassign && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Reassign Match</h2>
                    <p className="text-sm text-gray-600">Find an alternative pairing</p>
                  </div>
                  <button onClick={() => setShowReassignModal(false)} className="p-2 hover:bg-gray-100 rounded">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                  <p className="text-sm font-semibold text-gray-900 mb-2">Current Match:</p>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-xs">
                        {matchToReassign.mentor.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium">{matchToReassign.mentor.name}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-xs">
                        {matchToReassign.mentee.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium">{matchToReassign.mentee.name}</span>
                    </div>
                  </div>
                </div>

                {/* Step 1: Select what to reassign */}
                {reassignStep === 1 && (
                  <>
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Reassign:</label>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setReassignType('mentor')}
                          className={`flex-1 px-4 py-2 rounded text-sm font-medium ${
                            reassignType === 'mentor'
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          Find Different Mentor
                        </button>
                        <button
                          onClick={() => setReassignType('mentee')}
                          className={`flex-1 px-4 py-2 rounded text-sm font-medium ${
                            reassignType === 'mentee'
                              ? 'bg-purple-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          Find Different Mentee
                        </button>
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                      <p className="text-sm text-blue-900">
                        Click "Next" to see alternative {reassignType === 'mentor' ? 'mentors' : 'mentees'} ranked by compatibility.
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={proceedToAlternatives}
                        className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
                      >
                        Next: View Alternatives
                      </button>
                      <button
                        onClick={() => setShowReassignModal(false)}
                        className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                )}

                {/* Step 2: Select alternative */}
                {reassignStep === 2 && (
                  <>
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-gray-900 mb-3">
                        Select Alternative {reassignType === 'mentor' ? 'Mentor' : 'Mentee'}:
                      </p>
                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        {(reassignType === 'mentor' ? alternativeMentors : alternativeMentees).map((alternative) => (
                          <button
                            key={alternative.name}
                            onClick={() => setSelectedReplacement(alternative.name)}
                            className={`w-full text-left p-4 border-2 rounded-lg transition-all ${
                              selectedReplacement === alternative.name
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-blue-300 bg-white'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-3 flex-1">
                                <div className={`w-10 h-10 ${reassignType === 'mentor' ? 'bg-blue-600' : 'bg-purple-600'} rounded-full flex items-center justify-center text-white font-semibold text-sm`}>
                                  {alternative.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="flex-1">
                                  <p className="font-semibold text-gray-900">{alternative.name}</p>
                                  <p className="text-xs text-gray-600 mb-1">{alternative.track}</p>
                                  <div className="flex flex-wrap gap-1">
                                    {alternative.themes.slice(0, 3).map((theme, i) => (
                                      <span key={i} className={`text-xs px-2 py-0.5 rounded ${reassignType === 'mentor' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                                        {theme}
                                      </span>
                                    ))}
                                  </div>
                                  {reassignType === 'mentor' && 'currentLoad' in alternative && 'maxCapacity' in alternative && (
                                    <p className="text-xs text-gray-600 mt-1">Capacity: {alternative.currentLoad}/{alternative.maxCapacity}</p>
                                  )}
                                  {reassignType === 'mentee' && 'goal' in alternative && (
                                    <p className="text-xs text-gray-600 mt-1">Goal: {alternative.goal}</p>
                                  )}
                                </div>
                              </div>
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                                alternative.score >= 85 ? 'bg-green-600' : 'bg-blue-600'
                              }`}>
                                {alternative.score}%
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Preview of new match */}
                    {selectedReplacement && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                        <p className="text-sm font-semibold text-green-900 mb-2">New Match Preview:</p>
                        <div className="flex items-center gap-3 text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-xs">
                              {(reassignType === 'mentor' ? selectedReplacement : matchToReassign.mentor.name).split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className="font-medium">{reassignType === 'mentor' ? selectedReplacement : matchToReassign.mentor.name}</span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-green-600" />
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-xs">
                              {(reassignType === 'mentee' ? selectedReplacement : matchToReassign.mentee.name).split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className="font-medium">{reassignType === 'mentee' ? selectedReplacement : matchToReassign.mentee.name}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-3">
                      <button
                        onClick={() => setReassignStep(1)}
                        className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50"
                      >
                        Back
                      </button>
                      <button
                        onClick={confirmReassignment}
                        disabled={!selectedReplacement}
                        className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Confirm Reassignment
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Success Toast */}
        {showSuccessToast && (
          <div className="fixed bottom-6 right-6 z-50 bg-white rounded-lg shadow-2xl border-2 border-green-500 p-4 max-w-md animate-slide-up">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 mb-1">{toastMessage}</p>
                <Link
                  to="/admin/active-mentorships"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
                >
                  View Active Mentorships
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
              <button onClick={() => setShowSuccessToast(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
        )}

        {/* Loading Overlay */}
        {isLoading && (
          <div className="fixed inset-0 bg-black/20 z-50 flex items-center justify-center">
            <div className="bg-white rounded-lg p-6 shadow-xl">
              <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-3" />
              <p className="text-gray-700">Processing...</p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </AdminLayout>
  );
}