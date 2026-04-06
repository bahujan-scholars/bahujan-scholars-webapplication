import { DashboardLayout } from '@/app/components/DashboardLayout';
import { 
  Calendar, Clock, Users, Video, ChevronRight, Filter, Search,
  FileText, Download, Play, CheckCircle, BookOpen, Info, Tag,
  Building2, CalendarPlus, UserCheck, MessageCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/app/components/ui/tabs';

type Session = {
  id: number;
  title: string;
  speaker: string;
  speakerTitle: string;
  institution: string;
  date: string;
  time?: string;
  duration: string;
  participants: number;
  maxParticipants?: number;
  discipline: string;
  topic: string;
  description: string;
  topics: string[];
  registered?: boolean;
  recordingUrl?: string;
  materialsUrl?: string;
  attendees?: number;
};

export default function GroupSessionsPage() {
  const [selectedTab, setSelectedTab] = useState('upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');

  const upcomingSessions: Session[] = [
    {
      id: 1,
      title: 'Navigating PhD Applications: A Complete Guide',
      speaker: 'Dr. Amit Patel',
      speakerTitle: 'Associate Professor, Biology',
      institution: 'Stanford University',
      date: '2026-02-15',
      time: '7:00 PM EST',
      duration: '90 min',
      participants: 45,
      maxParticipants: 100,
      discipline: 'Cross-Disciplinary',
      topic: 'Graduate School',
      description: 'Learn the essential steps for crafting a compelling PhD application, from choosing the right programs to writing a strong statement of purpose. This comprehensive session covers program selection, SOP writing, securing strong letters of recommendation, and preparing a competitive CV.',
      topics: ['Program Selection', 'Statement of Purpose', 'Letters of Recommendation', 'CV Preparation'],
      registered: false
    },
    {
      id: 2,
      title: 'Fellowship Funding Strategies for Graduate Students',
      speaker: 'Prof. Sunita Kumar',
      speakerTitle: 'Professor, Economics',
      institution: 'MIT',
      date: '2026-02-22',
      time: '6:30 PM EST',
      duration: '120 min',
      participants: 38,
      maxParticipants: 80,
      discipline: 'Cross-Disciplinary',
      topic: 'Funding',
      description: 'Discover proven strategies for securing fellowship funding, including NSF, Fulbright, Ford Foundation, and other prestigious opportunities. Learn how to identify suitable fellowships, craft compelling applications, and maximize your chances of success.',
      topics: ['Fellowship Types', 'Application Strategy', 'Budget Preparation', 'Personal Statement'],
      registered: true
    },
    {
      id: 3,
      title: 'Research Ethics & Integrity in Academic Work',
      speaker: 'Dr. Rajesh Mehta',
      speakerTitle: 'Director, Research Ethics',
      institution: 'UC Berkeley',
      date: '2026-03-01',
      time: '8:00 PM EST',
      duration: '60 min',
      participants: 52,
      maxParticipants: 150,
      discipline: 'Research Methods',
      topic: 'Research Skills',
      description: 'Understand the fundamental principles of research ethics and integrity in academic work. Topics include IRB processes, data management, authorship guidelines, and navigating conflicts of interest.',
      topics: ['IRB Processes', 'Data Management', 'Authorship', 'Conflict of Interest'],
      registered: false
    },
    {
      id: 4,
      title: 'Building Your Academic Network Strategically',
      speaker: 'Prof. Maya Desai',
      speakerTitle: 'Associate Professor, Sociology',
      institution: 'Harvard University',
      date: '2026-03-08',
      time: '7:30 PM EST',
      duration: '90 min',
      participants: 28,
      maxParticipants: 100,
      discipline: 'Social Sciences',
      topic: 'Career Development',
      description: 'Learn effective networking strategies for building meaningful connections in academia. This session covers conference networking, leveraging social media, finding mentorship, and fostering collaborative relationships.',
      topics: ['Conference Networking', 'Social Media', 'Mentorship', 'Collaboration'],
      registered: false
    },
    {
      id: 5,
      title: 'Managing Academic Stress & Preventing Burnout',
      speaker: 'Dr. Anika Sharma',
      speakerTitle: 'Counseling Psychologist',
      institution: 'Yale University',
      date: '2026-03-15',
      time: '6:00 PM EST',
      duration: '90 min',
      participants: 65,
      maxParticipants: 120,
      discipline: 'Cross-Disciplinary',
      topic: 'Well-being',
      description: 'Practical strategies for maintaining mental health and well-being during your academic journey. Topics include stress management techniques, achieving work-life balance, self-care practices, and building support systems.',
      topics: ['Stress Management', 'Work-Life Balance', 'Self-Care', 'Support Systems'],
      registered: false
    },
    {
      id: 6,
      title: 'Writing for Academic Publication: From Draft to Published',
      speaker: 'Prof. Karan Singh',
      speakerTitle: 'Professor, English & Composition',
      institution: 'Columbia University',
      date: '2026-03-22',
      time: '7:00 PM EST',
      duration: '90 min',
      participants: 42,
      maxParticipants: 100,
      discipline: 'Humanities',
      topic: 'Research Skills',
      description: 'Master the art of academic writing and publication. Learn how to structure papers, respond to peer reviews, choose appropriate journals, and navigate the publication process.',
      topics: ['Paper Structure', 'Peer Review', 'Journal Selection', 'Revision Strategies'],
      registered: true
    },
  ];

  const pastSessions: Session[] = [
    {
      id: 101,
      title: 'Introduction to Graduate Education: What to Expect',
      speaker: 'Dr. Priya Sharma',
      speakerTitle: 'Dean of Graduate Studies',
      institution: 'University of Michigan',
      date: '2025-12-10',
      duration: '75 min',
      participants: 0,
      discipline: 'Cross-Disciplinary',
      topic: 'Graduate School',
      description: 'An introductory session covering what to expect in graduate programs, key differences from undergraduate education, and tips for success in your first year.',
      topics: ['Program Structure', 'Coursework', 'Research Expectations', 'Time Management'],
      recordingUrl: '/recordings/intro-graduate-education',
      materialsUrl: '/materials/intro-graduate-education',
      attendees: 87
    },
    {
      id: 102,
      title: 'Crafting Your Research Proposal',
      speaker: 'Prof. Vikram Deshmukh',
      speakerTitle: 'Professor, Political Science',
      institution: 'Princeton University',
      date: '2025-11-28',
      duration: '90 min',
      participants: 0,
      discipline: 'Social Sciences',
      topic: 'Research Skills',
      description: 'Learn how to develop a strong research proposal including problem formulation, literature review, methodology, and timeline. Includes sample proposals and common pitfalls to avoid.',
      topics: ['Problem Formulation', 'Literature Review', 'Methodology', 'Timeline'],
      recordingUrl: '/recordings/research-proposal',
      materialsUrl: '/materials/research-proposal',
      attendees: 94
    },
    {
      id: 103,
      title: 'Effective Data Visualization for Academic Presentations',
      speaker: 'Dr. Meera Kulkarni',
      speakerTitle: 'Assistant Professor, Statistics',
      institution: 'UC San Diego',
      date: '2025-11-15',
      duration: '60 min',
      participants: 0,
      discipline: 'STEM',
      topic: 'Research Skills',
      description: 'Master the principles of effective data visualization for academic audiences. Learn to create clear, impactful charts and graphs that communicate your findings effectively.',
      topics: ['Chart Types', 'Design Principles', 'Tools & Software', 'Common Mistakes'],
      recordingUrl: '/recordings/data-visualization',
      materialsUrl: '/materials/data-visualization',
      attendees: 76
    },
    {
      id: 104,
      title: 'Diversity Statements: Purpose and Best Practices',
      speaker: 'Prof. Lakshmi Iyer',
      speakerTitle: 'Associate Dean for Diversity',
      institution: 'Northwestern University',
      date: '2025-10-30',
      duration: '75 min',
      participants: 0,
      discipline: 'Cross-Disciplinary',
      topic: 'Career Development',
      description: 'Understand the purpose of diversity statements in academic applications and job searches. Learn how to articulate your commitment to diversity, equity, and inclusion authentically.',
      topics: ['Purpose & Context', 'Structure', 'Examples', 'Common Pitfalls'],
      recordingUrl: '/recordings/diversity-statements',
      materialsUrl: '/materials/diversity-statements',
      attendees: 103
    },
    {
      id: 105,
      title: 'Balancing Teaching and Research Responsibilities',
      speaker: 'Dr. Arjun Rao',
      speakerTitle: 'Professor, Education',
      institution: 'University of Chicago',
      date: '2025-10-12',
      duration: '90 min',
      participants: 0,
      discipline: 'Cross-Disciplinary',
      topic: 'Career Development',
      description: 'Strategies for effectively managing teaching assistantships while maintaining progress on your research. Time management, prioritization, and setting boundaries.',
      topics: ['Time Management', 'Prioritization', 'Boundaries', 'Support Resources'],
      recordingUrl: '/recordings/teaching-research-balance',
      materialsUrl: '/materials/teaching-research-balance',
      attendees: 68
    },
  ];

  const filteredUpcoming = upcomingSessions.filter(session => {
    const matchesSearch = searchQuery === '' || 
      session.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDiscipline = selectedDiscipline === 'all' || session.discipline === selectedDiscipline;
    const matchesTopic = selectedTopic === 'all' || session.topic === selectedTopic;
    
    return matchesSearch && matchesDiscipline && matchesTopic;
  });

  const filteredPast = pastSessions.filter(session => {
    const matchesSearch = searchQuery === '' || 
      session.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDiscipline = selectedDiscipline === 'all' || session.discipline === selectedDiscipline;
    const matchesTopic = selectedTopic === 'all' || session.topic === selectedTopic;
    
    return matchesSearch && matchesDiscipline && matchesTopic;
  });

  const getSpotsRemaining = (participants: number, maxParticipants?: number) => {
    if (!maxParticipants) return null;
    const remaining = maxParticipants - participants;
    if (remaining <= 10) return { count: remaining, urgent: true };
    return { count: remaining, urgent: false };
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Group Mentoring Sessions</h1>
          <p className="text-gray-600">
            Join live webinars and interactive sessions with expert mentors and fellow scholars
          </p>
        </div>

        {/* Participation Context Banner */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg p-6 mb-8">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 text-purple-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-purple-900 mb-2">Group Mentoring Sessions</h3>
              <p className="text-sm text-purple-800">
                Group mentoring sessions are open learning spaces that complement one-to-one mentoring. 
                These monthly live webinars provide academic and professional guidance from expert mentors, 
                foster peer learning, and create a supportive community of scholars working toward similar goals.
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mb-6">
          <TabsList>
            <TabsTrigger value="upcoming" className="gap-2">
              <Calendar className="w-4 h-4" />
              Upcoming Sessions
              <Badge variant="secondary" className="ml-1">{upcomingSessions.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="past" className="gap-2">
              <Play className="w-4 h-4" />
              Past Sessions
              <Badge variant="secondary" className="ml-1">{pastSessions.length}</Badge>
            </TabsTrigger>
          </TabsList>

        {/* Search & Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8 mt-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold">Search & Filter Sessions</h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by topic or speaker..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Discipline Filter */}
            <Select value={selectedDiscipline} onValueChange={setSelectedDiscipline}>
              <SelectTrigger>
                <SelectValue placeholder="Discipline" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Disciplines</SelectItem>
                <SelectItem value="Cross-Disciplinary">Cross-Disciplinary</SelectItem>
                <SelectItem value="STEM">STEM</SelectItem>
                <SelectItem value="Social Sciences">Social Sciences</SelectItem>
                <SelectItem value="Humanities">Humanities</SelectItem>
                <SelectItem value="Research Methods">Research Methods</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Topic Filter */}
            <Select value={selectedTopic} onValueChange={setSelectedTopic}>
              <SelectTrigger>
                <SelectValue placeholder="Topic" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Topics</SelectItem>
                <SelectItem value="Graduate School">Graduate School</SelectItem>
                <SelectItem value="Funding">Funding</SelectItem>
                <SelectItem value="Research Skills">Research Skills</SelectItem>
                <SelectItem value="Career Development">Career Development</SelectItem>
                <SelectItem value="Well-being">Well-being</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Active Filters */}
          {(searchQuery || selectedDiscipline !== 'all' || selectedTopic !== 'all') && (
            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <span className="text-sm text-gray-600">Active filters:</span>
              {searchQuery && (
                <Badge variant="secondary" className="gap-1">
                  Search: {searchQuery}
                  <button onClick={() => setSearchQuery('')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedDiscipline !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  {selectedDiscipline}
                  <button onClick={() => setSelectedDiscipline('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedTopic !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  {selectedTopic}
                  <button onClick={() => setSelectedTopic('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDiscipline('all');
                  setSelectedTopic('all');
                }}
                className="text-sm text-blue-900 hover:text-blue-700 underline"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Upcoming Sessions Content */}
        <TabsContent value="upcoming" className="mt-0">
          <div className="mb-4">
            <h2 className="text-xl font-semibold">Upcoming Sessions</h2>
            <p className="text-sm text-gray-600">{filteredUpcoming.length} sessions available</p>
          </div>

          {filteredUpcoming.length === 0 ? (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <Video className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">No upcoming sessions found</h3>
              <p className="text-gray-600 text-sm">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredUpcoming.map((session) => {
                const spotsInfo = getSpotsRemaining(session.participants, session.maxParticipants);
                
                return (
                  <div
                    key={session.id}
                    className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                      {/* Session Info */}
                      <div className="flex-1">
                        {/* Title and Registration Status */}
                        <div className="flex items-start gap-3 mb-3">
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">{session.title}</h3>
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant="outline" className="bg-blue-50 text-blue-900 border-blue-200">
                                {session.topic}
                              </Badge>
                              <Badge variant="outline" className="bg-purple-50 text-purple-900 border-purple-200">
                                {session.discipline}
                              </Badge>
                              {session.registered && (
                                <Badge className="bg-green-100 text-green-700 border-green-200">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Registered
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Speaker Info */}
                        <div className="mb-4 pb-4 border-b border-gray-200">
                          <div className="flex items-start gap-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <UserCheck className="w-6 h-6 text-blue-900" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{session.speaker}</p>
                              <p className="text-sm text-gray-600">{session.speakerTitle}</p>
                              <p className="text-sm text-gray-600 flex items-center gap-1">
                                <Building2 className="w-3 h-3" />
                                {session.institution}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-gray-700 mb-4">{session.description}</p>

                        {/* Topics Covered */}
                        <div className="mb-4">
                          <p className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <Tag className="w-4 h-4" />
                            Topics Covered
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {session.topics.map((topic, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">
                                {topic}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Session Details */}
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>
                              {new Date(session.date).toLocaleDateString('en-US', {
                                weekday: 'long',
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{session.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Video className="w-4 h-4" />
                            <span>{session.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            <span>
                              {session.participants}/{session.maxParticipants} registered
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="lg:w-56 flex-shrink-0">
                        <div className="space-y-3">
                          {session.registered ? (
                            <>
                              <Button className="w-full bg-blue-900 hover:bg-blue-800">
                                <Video className="w-4 h-4 mr-2" />
                                Join Session
                              </Button>
                              <Button variant="outline" className="w-full" size="sm">
                                <CalendarPlus className="w-4 h-4 mr-2" />
                                Add to Calendar
                              </Button>
                              <Button variant="outline" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50" size="sm">
                                Cancel Registration
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button className="w-full bg-blue-900 hover:bg-blue-800">
                                Register Now
                                <ChevronRight className="w-4 h-4 ml-2" />
                              </Button>
                              <Button variant="outline" className="w-full" size="sm">
                                <CalendarPlus className="w-4 h-4 mr-2" />
                                Add to Calendar
                              </Button>
                            </>
                          )}
                          
                          {spotsInfo && (
                            <p className={`text-xs text-center ${
                              spotsInfo.urgent ? 'text-red-600 font-semibold' : 'text-gray-500'
                            }`}>
                              {spotsInfo.count} {spotsInfo.count === 1 ? 'spot' : 'spots'} remaining
                              {spotsInfo.urgent && ' - Register soon!'}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </TabsContent>

        {/* Past Sessions Content */}
        <TabsContent value="past" className="mt-0">
          <div className="mb-4">
            <h2 className="text-xl font-semibold">Past Sessions</h2>
            <p className="text-sm text-gray-600">{filteredPast.length} recordings available</p>
          </div>

          {filteredPast.length === 0 ? (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <Play className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">No past sessions found</h3>
              <p className="text-gray-600 text-sm">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filteredPast.map((session) => (
                <div
                  key={session.id}
                  className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow"
                >
                  {/* Title and Badges */}
                  <div className="mb-4">
                    <h3 className="font-semibold text-gray-900 mb-2 text-lg">{session.title}</h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className="bg-blue-50 text-blue-900 border-blue-200 text-xs">
                        {session.topic}
                      </Badge>
                      <Badge variant="outline" className="bg-purple-50 text-purple-900 border-purple-200 text-xs">
                        {session.discipline}
                      </Badge>
                    </div>
                  </div>

                  {/* Speaker Info */}
                  <div className="mb-4 pb-4 border-b border-gray-200">
                    <p className="font-medium text-gray-900 text-sm">{session.speaker}</p>
                    <p className="text-xs text-gray-600">{session.speakerTitle}</p>
                    <p className="text-xs text-gray-600">{session.institution}</p>
                  </div>

                  {/* Session Details */}
                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(session.date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{session.duration}</span>
                    </div>
                    {session.attendees && (
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>{session.attendees} attendees</span>
                      </div>
                    )}
                  </div>

                  {/* Topics */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-900 mb-2">Topics Covered</p>
                    <div className="flex flex-wrap gap-1">
                      {session.topics.map((topic, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2">
                    <Link to={session.recordingUrl || '#'}>
                      <Button className="w-full bg-blue-900 hover:bg-blue-800" size="sm">
                        <Play className="w-4 h-4 mr-2" />
                        View Recording
                      </Button>
                    </Link>
                    <Link to={session.materialsUrl || '#'}>
                      <Button variant="outline" className="w-full" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Download Materials
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
        </Tabs>

        {/* How It Works Banner */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <BookOpen className="w-6 h-6 text-blue-900 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-3">How Group Sessions Work</h3>
              <ul className="text-sm text-blue-800 space-y-2">
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span><strong>Register</strong> for sessions that align with your academic goals and interests</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span><strong>Receive reminders</strong> via email 24 hours and 1 hour before each session</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span><strong>Join live</strong> via video link 5 minutes before the scheduled start time</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span><strong>Participate</strong> in live Q&A, discussions, and interactive activities</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span><strong>Access recordings</strong> and presentation materials within 24 hours after the session</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}