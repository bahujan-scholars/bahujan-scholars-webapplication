import { DashboardLayout } from '@/app/components/DashboardLayout';
import { 
  Video, Sparkles, BookOpen, Users, Clock, TrendingUp, Play, 
  CheckCircle, Languages, Subtitles, MessageCircle, Award, 
  Calendar, ChevronRight, Info, Search, Filter, PlusCircle
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Progress } from '@/app/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/app/components/ui/dialog';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/app/components/ui/tabs';

type Course = {
  id: number;
  title: string;
  instructor: string;
  discipline: string;
  duration: string;
  format: 'Live' | 'Recorded' | 'Hybrid';
  level: 'Introductory' | 'Intermediate' | 'Advanced';
  description: string;
  enrolled?: boolean;
  progress?: number;
  nextSession?: string;
  hasTranscript: boolean;
  hasTranslation: boolean;
  hasCaptions: boolean;
  students: number;
  thumbnail?: string;
};

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedFormat, setSelectedFormat] = useState<string>('all');
  const [activeTab, setActiveTab] = useState('browse');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [offerDialogOpen, setOfferDialogOpen] = useState(false);

  const courses: Course[] = [
    {
      id: 1,
      title: 'Introduction to Research Methodology',
      instructor: 'Dr. Priya Sharma',
      discipline: 'Research Methods',
      duration: '6 weeks',
      format: 'Hybrid',
      level: 'Introductory',
      description: 'Learn fundamental research methods including qualitative and quantitative approaches, data collection techniques, and ethical considerations in academic research.',
      enrolled: true,
      progress: 65,
      nextSession: '2026-01-25',
      hasTranscript: true,
      hasTranslation: true,
      hasCaptions: true,
      students: 145,
    },
    {
      id: 2,
      title: 'Advanced Statistical Analysis with R',
      instructor: 'Prof. Rajesh Kumar',
      discipline: 'Statistics',
      duration: '8 weeks',
      format: 'Live',
      level: 'Advanced',
      description: 'Master statistical analysis techniques using R programming. Topics include regression analysis, ANOVA, multivariate analysis, and data visualization.',
      enrolled: false,
      hasTranscript: true,
      hasTranslation: true,
      hasCaptions: true,
      students: 89,
    },
    {
      id: 3,
      title: 'Writing for Academic Publication',
      instructor: 'Dr. Anita Desai',
      discipline: 'Academic Writing',
      duration: '4 weeks',
      format: 'Recorded',
      level: 'Intermediate',
      description: 'Develop skills for writing research papers, crafting compelling arguments, structuring manuscripts, and navigating the peer review process.',
      enrolled: true,
      progress: 30,
      nextSession: '2026-01-28',
      hasTranscript: true,
      hasTranslation: false,
      hasCaptions: true,
      students: 203,
    },
    {
      id: 4,
      title: 'Social Justice and Education Policy',
      instructor: 'Dr. Suresh Ambedkar',
      discipline: 'Education Policy',
      duration: '6 weeks',
      format: 'Live',
      level: 'Intermediate',
      description: 'Explore the intersection of social justice and education policy, examining equity frameworks, inclusive pedagogy, and transformative educational practices.',
      enrolled: false,
      hasTranscript: true,
      hasTranslation: true,
      hasCaptions: true,
      students: 167,
    },
    {
      id: 5,
      title: 'Introduction to Data Science',
      instructor: 'Prof. Maya Patel',
      discipline: 'Computer Science',
      duration: '10 weeks',
      format: 'Hybrid',
      level: 'Introductory',
      description: 'Comprehensive introduction to data science covering Python programming, data manipulation, machine learning basics, and real-world applications.',
      enrolled: false,
      hasTranscript: true,
      hasTranslation: true,
      hasCaptions: true,
      students: 312,
    },
    {
      id: 6,
      title: 'Decolonizing Knowledge Systems',
      instructor: 'Dr. Kiran Nagarkar',
      discipline: 'Philosophy',
      duration: '5 weeks',
      format: 'Live',
      level: 'Advanced',
      description: 'Critical examination of knowledge production, colonial epistemologies, and indigenous knowledge systems. Includes case studies from Global South perspectives.',
      enrolled: true,
      progress: 80,
      nextSession: '2026-01-23',
      hasTranscript: true,
      hasTranslation: true,
      hasCaptions: true,
      students: 98,
    },
    {
      id: 7,
      title: 'Grant Writing for Researchers',
      instructor: 'Dr. Meera Nair',
      discipline: 'Professional Development',
      duration: '3 weeks',
      format: 'Recorded',
      level: 'Intermediate',
      description: 'Learn to craft compelling grant proposals, identify funding opportunities, and navigate application processes for research funding.',
      enrolled: false,
      hasTranscript: true,
      hasTranslation: false,
      hasCaptions: true,
      students: 176,
    },
    {
      id: 8,
      title: 'Qualitative Research Methods',
      instructor: 'Prof. Arjun Rao',
      discipline: 'Research Methods',
      duration: '7 weeks',
      format: 'Hybrid',
      level: 'Intermediate',
      description: 'In-depth exploration of qualitative methodologies including ethnography, grounded theory, narrative analysis, and interpretive phenomenological analysis.',
      enrolled: false,
      hasTranscript: true,
      hasTranslation: true,
      hasCaptions: true,
      students: 134,
    },
  ];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = searchQuery === '' || 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.discipline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDiscipline = selectedDiscipline === 'all' || course.discipline === selectedDiscipline;
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    const matchesFormat = selectedFormat === 'all' || course.format === selectedFormat;
    
    return matchesSearch && matchesDiscipline && matchesLevel && matchesFormat;
  });

  const browseCourses = filteredCourses.filter(c => !c.enrolled);
  const enrolledCourses = courses.filter(c => c.enrolled);

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'Live': return Video;
      case 'Recorded': return Play;
      case 'Hybrid': return BookOpen;
      default: return Video;
    }
  };

  const getFormatColor = (format: string) => {
    switch (format) {
      case 'Live': return 'bg-green-100 text-green-700 border-green-200';
      case 'Recorded': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Hybrid': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Introductory': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Intermediate': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Advanced': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Learning Platform</h1>
          <p className="text-gray-600">Access courses, lectures, and learning materials</p>
        </div>

        {/* AI-Powered Learning Features Banner */}
        <div className="bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50 border-2 border-purple-200 rounded-lg p-6 mb-8">
          <div className="flex items-start gap-3 mb-4">
            <Sparkles className="w-6 h-6 text-purple-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-purple-900 mb-2">AI-Powered Learning Features</h3>
              <p className="text-sm text-purple-800 mb-4">
                Enhance your learning experience with advanced AI capabilities designed to support your academic journey.
              </p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white/60 rounded-lg p-4 border border-purple-200">
              <Subtitles className="w-5 h-5 text-purple-600 mb-2" />
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Automatic Transcripts</h4>
              <p className="text-xs text-gray-600">AI-generated transcripts for all video content</p>
            </div>
            
            <div className="bg-white/60 rounded-lg p-4 border border-purple-200">
              <Languages className="w-5 h-5 text-purple-600 mb-2" />
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Translation Support</h4>
              <p className="text-xs text-gray-600">Multi-language translations available</p>
            </div>
            
            <div className="bg-white/60 rounded-lg p-4 border border-purple-200">
              <MessageCircle className="w-5 h-5 text-purple-600 mb-2" />
              <h4 className="font-semibold text-sm text-gray-900 mb-1">AI Learning Assistant</h4>
              <p className="text-xs text-gray-600">Interactive chatbot for course questions</p>
            </div>
            
            <div className="bg-white/60 rounded-lg p-4 border border-purple-200">
              <TrendingUp className="w-5 h-5 text-purple-600 mb-2" />
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Personalized Recommendations</h4>
              <p className="text-xs text-gray-600">Course suggestions based on your profile</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <button
            onClick={() => setActiveTab('browse')}
            className={`bg-white rounded-lg border-2 p-6 text-left transition-all hover:shadow-md ${
              activeTab === 'browse' ? 'border-blue-900 bg-blue-50' : 'border-gray-200'
            }`}
          >
            <BookOpen className="w-8 h-8 text-blue-900 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-1">Browse Courses</h3>
            <p className="text-sm text-gray-600">Discover new courses and learning opportunities</p>
            <div className="mt-3">
              <Badge variant="secondary">{browseCourses.length} available</Badge>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('enrolled')}
            className={`bg-white rounded-lg border-2 p-6 text-left transition-all hover:shadow-md ${
              activeTab === 'enrolled' ? 'border-blue-900 bg-blue-50' : 'border-gray-200'
            }`}
          >
            <Award className="w-8 h-8 text-blue-900 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-1">My Enrollments</h3>
            <p className="text-sm text-gray-600">Continue your active courses and track progress</p>
            <div className="mt-3">
              <Badge variant="secondary">{enrolledCourses.length} enrolled</Badge>
            </div>
          </button>

          <Dialog open={offerDialogOpen} onOpenChange={setOfferDialogOpen}>
            <DialogTrigger asChild>
              <button className="bg-white rounded-lg border-2 border-gray-200 p-6 text-left transition-all hover:shadow-md hover:border-blue-300">
                <PlusCircle className="w-8 h-8 text-blue-900 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-1">Offer a Course</h3>
                <p className="text-sm text-gray-600">Share your expertise with the community</p>
                <div className="mt-3 text-xs text-gray-500">Subject to approval</div>
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Request to Teach a Course</DialogTitle>
                <DialogDescription>
                  Share your expertise with the Bahujan Scholars community. All course proposals are reviewed for quality and relevance.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <label className="text-sm font-semibold mb-2 block">Course Title</label>
                  <Input placeholder="e.g., Advanced Econometric Methods" />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold mb-2 block">Discipline</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select discipline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="research">Research Methods</SelectItem>
                        <SelectItem value="stats">Statistics</SelectItem>
                        <SelectItem value="writing">Academic Writing</SelectItem>
                        <SelectItem value="policy">Education Policy</SelectItem>
                        <SelectItem value="cs">Computer Science</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block">Duration</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3">3 weeks</SelectItem>
                        <SelectItem value="4">4 weeks</SelectItem>
                        <SelectItem value="6">6 weeks</SelectItem>
                        <SelectItem value="8">8 weeks</SelectItem>
                        <SelectItem value="10">10 weeks</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold mb-2 block">Format</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="live">Live Sessions</SelectItem>
                        <SelectItem value="recorded">Pre-recorded</SelectItem>
                        <SelectItem value="hybrid">Hybrid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block">Level</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="intro">Introductory</SelectItem>
                        <SelectItem value="inter">Intermediate</SelectItem>
                        <SelectItem value="adv">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold mb-2 block">Course Description</label>
                  <textarea
                    className="w-full min-h-[100px] px-3 py-2 border border-gray-300 rounded-md text-sm"
                    placeholder="Provide a detailed description of the course content, learning objectives, and prerequisites..."
                  />
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2 text-sm">
                    <Info className="w-4 h-4" />
                    Review Process
                  </h4>
                  <p className="text-sm text-blue-800">
                    Your course proposal will be reviewed by our academic committee within 5-7 business days. 
                    You'll receive feedback and next steps via email.
                  </p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOfferDialogOpen(false)}>Cancel</Button>
                <Button className="bg-blue-900 hover:bg-blue-800" onClick={() => setOfferDialogOpen(false)}>
                  Submit Proposal
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList>
            <TabsTrigger value="browse">Browse Courses</TabsTrigger>
            <TabsTrigger value="enrolled">My Enrollments ({enrolledCourses.length})</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Search & Filters (for Browse tab) */}
        {activeTab === 'browse' && (
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-gray-600" />
              <h2 className="text-lg font-semibold">Search & Filter Courses</h2>
            </div>
            
            <div className="grid md:grid-cols-5 gap-4">
              <div className="md:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search courses, instructors, topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={selectedDiscipline} onValueChange={setSelectedDiscipline}>
                <SelectTrigger>
                  <SelectValue placeholder="Discipline" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Disciplines</SelectItem>
                  <SelectItem value="Research Methods">Research Methods</SelectItem>
                  <SelectItem value="Statistics">Statistics</SelectItem>
                  <SelectItem value="Academic Writing">Academic Writing</SelectItem>
                  <SelectItem value="Education Policy">Education Policy</SelectItem>
                  <SelectItem value="Computer Science">Computer Science</SelectItem>
                  <SelectItem value="Philosophy">Philosophy</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="Introductory">Introductory</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedFormat} onValueChange={setSelectedFormat}>
                <SelectTrigger>
                  <SelectValue placeholder="Format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Formats</SelectItem>
                  <SelectItem value="Live">Live</SelectItem>
                  <SelectItem value="Recorded">Recorded</SelectItem>
                  <SelectItem value="Hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {(searchQuery || selectedDiscipline !== 'all' || selectedLevel !== 'all' || selectedFormat !== 'all') && (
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
                {selectedLevel !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    {selectedLevel}
                    <button onClick={() => setSelectedLevel('all')} className="ml-1 hover:text-gray-900">×</button>
                  </Badge>
                )}
                {selectedFormat !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    {selectedFormat}
                    <button onClick={() => setSelectedFormat('all')} className="ml-1 hover:text-gray-900">×</button>
                  </Badge>
                )}
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedDiscipline('all');
                    setSelectedLevel('all');
                    setSelectedFormat('all');
                  }}
                  className="text-sm text-blue-900 hover:text-blue-700 underline"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        )}

        {/* Browse Courses Content */}
        {activeTab === 'browse' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Featured Courses</h2>
              <p className="text-sm text-gray-600">{browseCourses.length} courses available</p>
            </div>

            {browseCourses.length === 0 ? (
              <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">No courses found</h3>
                <p className="text-gray-600 text-sm">Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {browseCourses.map((course) => {
                  const FormatIcon = getFormatIcon(course.format);
                  
                  return (
                    <div key={course.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                      {/* Course Header */}
                      <div className="bg-gradient-to-br from-blue-900 to-indigo-900 h-32 flex items-center justify-center">
                        <FormatIcon className="w-12 h-12 text-white opacity-80" />
                      </div>
                      
                      <div className="p-5">
                        {/* Title */}
                        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{course.title}</h3>
                        
                        {/* Instructor */}
                        <p className="text-sm text-gray-600 mb-3 flex items-center gap-2">
                          <Users className="w-3.5 h-3.5" />
                          {course.instructor}
                        </p>
                        
                        {/* Badges */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant="outline" className={getFormatColor(course.format)}>
                            {course.format}
                          </Badge>
                          <Badge variant="outline" className={getLevelColor(course.level)}>
                            {course.level}
                          </Badge>
                        </div>
                        
                        {/* Meta Info */}
                        <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {course.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" />
                            {course.students} students
                          </span>
                        </div>
                        
                        {/* Discipline Tag */}
                        <Badge variant="secondary" className="mb-3 text-xs">
                          {course.discipline}
                        </Badge>
                        
                        {/* Accessibility Icons */}
                        <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-200">
                          {course.hasTranscript && (
                            <div className="group relative">
                              <Subtitles className="w-4 h-4 text-gray-400" />
                              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs bg-gray-900 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                Transcript available
                              </span>
                            </div>
                          )}
                          {course.hasTranslation && (
                            <div className="group relative">
                              <Languages className="w-4 h-4 text-gray-400" />
                              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs bg-gray-900 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                Multi-language support
                              </span>
                            </div>
                          )}
                          {course.hasCaptions && (
                            <div className="group relative">
                              <MessageCircle className="w-4 h-4 text-gray-400" />
                              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs bg-gray-900 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                Captions available
                              </span>
                            </div>
                          )}
                        </div>
                        
                        {/* Actions */}
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex-1"
                                onClick={() => setSelectedCourse(course)}
                              >
                                View Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>{course.title}</DialogTitle>
                                <DialogDescription>
                                  {course.instructor} • {course.discipline}
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4 mt-4">
                                <div>
                                  <h4 className="font-semibold mb-2">Description</h4>
                                  <p className="text-sm text-gray-700">{course.description}</p>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <h4 className="font-semibold mb-2 text-sm">Duration</h4>
                                    <p className="text-sm text-gray-700">{course.duration}</p>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold mb-2 text-sm">Format</h4>
                                    <Badge className={getFormatColor(course.format)}>{course.format}</Badge>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold mb-2 text-sm">Level</h4>
                                    <Badge className={getLevelColor(course.level)}>{course.level}</Badge>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold mb-2 text-sm">Enrolled Students</h4>
                                    <p className="text-sm text-gray-700">{course.students}</p>
                                  </div>
                                </div>
                                
                                <div>
                                  <h4 className="font-semibold mb-2 text-sm">Accessibility Features</h4>
                                  <div className="flex gap-2 flex-wrap">
                                    {course.hasTranscript && <Badge variant="secondary">Transcripts</Badge>}
                                    {course.hasTranslation && <Badge variant="secondary">Multi-language</Badge>}
                                    {course.hasCaptions && <Badge variant="secondary">Captions</Badge>}
                                  </div>
                                </div>
                              </div>
                              <DialogFooter>
                                <Button className="bg-blue-900 hover:bg-blue-800 w-full">
                                  Enroll in Course
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                          
                          <Button size="sm" className="flex-1 bg-blue-900 hover:bg-blue-800">
                            Enroll
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* My Enrollments Content */}
        {activeTab === 'enrolled' && (
          <div>
            <div className="mb-4">
              <h2 className="text-xl font-semibold">My Enrolled Courses</h2>
              <p className="text-sm text-gray-600">Continue your learning journey</p>
            </div>

            {enrolledCourses.length === 0 ? (
              <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">No enrolled courses yet</h3>
                <p className="text-gray-600 text-sm mb-4">Start learning by enrolling in a course</p>
                <Button onClick={() => setActiveTab('browse')} className="bg-blue-900 hover:bg-blue-800">
                  Browse Courses
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {enrolledCourses.map((course) => (
                  <div key={course.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        {/* Title and Instructor */}
                        <h3 className="font-semibold text-gray-900 text-lg mb-2">{course.title}</h3>
                        <p className="text-sm text-gray-600 mb-3">{course.instructor}</p>
                        
                        {/* Badges */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          <Badge variant="outline" className={getFormatColor(course.format)}>
                            {course.format}
                          </Badge>
                          <Badge variant="outline" className={getLevelColor(course.level)}>
                            {course.level}
                          </Badge>
                          <Badge variant="secondary">{course.discipline}</Badge>
                        </div>
                        
                        {/* Progress */}
                        <div className="mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-700">Progress</span>
                            <span className="text-sm font-semibold text-blue-900">{course.progress}%</span>
                          </div>
                          <Progress value={course.progress} className="h-2" />
                        </div>
                        
                        {/* Next Session */}
                        {course.nextSession && (
                          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                            <Calendar className="w-4 h-4" />
                            <span>
                              Next session:{' '}
                              {new Date(course.nextSession).toLocaleDateString('en-US', {
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                        )}
                        
                        {/* Accessibility Icons */}
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          {course.hasTranscript && (
                            <span className="flex items-center gap-1">
                              <Subtitles className="w-3.5 h-3.5" />
                              Transcripts
                            </span>
                          )}
                          {course.hasTranslation && (
                            <span className="flex items-center gap-1">
                              <Languages className="w-3.5 h-3.5" />
                              Translation
                            </span>
                          )}
                          {course.hasCaptions && (
                            <span className="flex items-center gap-1">
                              <MessageCircle className="w-3.5 h-3.5" />
                              Captions
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {/* Action Button */}
                      <div className="flex-shrink-0">
                        <Button className="bg-blue-900 hover:bg-blue-800">
                          <Play className="w-4 h-4 mr-2" />
                          Continue Learning
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Ethics & Participation Note */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mt-8">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Ethics & Participation</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Courses are offered by members of the Bahujan Scholars community and partners. 
                All instructors are verified and course content is reviewed for academic rigor and inclusivity. 
                Please engage respectfully and contribute to a supportive learning environment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}