import { MemberLayout } from '@/app/components/MemberLayout';
import { useAuth } from '@/app/contexts/AuthContext';
import { 
  Users, 
  Calendar, 
  BookOpen, 
  ChevronRight, 
  Info, 
  Award, 
  Lightbulb, 
  Video, 
  Play, 
  Sparkles, 
  UserPlus, 
  GraduationCap, 
  User,
  Bookmark,
  Clock,
  Eye,
  CheckCircle,
  MapPin,
  FileText,
  AlertCircle,
  Lock
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function MemberHomePage() {
  const { user } = useAuth();
  const [savedResources, setSavedResources] = useState<number[]>([]);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [registeredEvents, setRegisteredEvents] = useState<number[]>([]);
  const [applicationStatus, setApplicationStatus] = useState<'none' | 'draft' | 'submitted' | 'approved'>('none');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Application form state
  const [applicationForm, setApplicationForm] = useState({
    educationLevel: '',
    academicGoals: '',
    fieldOfInterest: '',
    whyMentorship: '',
    availability: ''
  });

  // Mock upcoming events
  const upcomingEvents = [
    {
      id: 1,
      title: 'PhD Application Workshop',
      date: '2026-01-28',
      time: '6:00 PM EST',
      type: 'Workshop',
      spotsLeft: 15,
      totalSpots: 30,
      location: 'Zoom',
      duration: '90 min'
    },
    {
      id: 2,
      title: 'Research Statement Writing',
      date: '2026-01-30',
      time: '5:00 PM EST',
      type: 'Group Session',
      spotsLeft: 8,
      totalSpots: 20,
      location: 'Zoom',
      duration: '60 min'
    },
    {
      id: 3,
      title: 'Navigating Graduate Admissions',
      date: '2026-02-02',
      time: '4:00 PM EST',
      type: 'Workshop',
      spotsLeft: 25,
      totalSpots: 30,
      location: 'Zoom',
      duration: '75 min'
    }
  ];

  // Mock featured resources
  const featuredResources = [
    {
      id: 1,
      title: 'Complete Guide to PhD Applications',
      type: 'Article',
      views: 1240,
      duration: '15 min read',
      category: 'Application Strategy'
    },
    {
      id: 2,
      title: 'Navigating Graduate School as a First-Gen Student',
      type: 'Video',
      views: 856,
      duration: '28 min',
      category: 'Graduate Life'
    },
    {
      id: 3,
      title: 'Fellowship Application Strategies',
      type: 'Guide',
      views: 623,
      duration: '12 min read',
      category: 'Funding'
    },
    {
      id: 4,
      title: 'Writing a Strong Statement of Purpose',
      type: 'Video',
      views: 1450,
      duration: '22 min',
      category: 'Application Strategy'
    }
  ];

  // Mock group sessions
  const groupSessions = [
    {
      id: 1,
      title: 'Career Pathways in Academia',
      date: '2026-01-29',
      time: '7:00 PM EST',
      mentor: 'Dr. Priya Sharma',
      participants: 18
    },
    {
      id: 2,
      title: 'GRE Preparation Tips',
      date: '2026-02-01',
      time: '6:30 PM EST',
      mentor: 'Dr. Rajesh Kumar',
      participants: 22
    }
  ];

  // Mock opportunities
  const recentOpportunities = [
    {
      id: 1,
      title: 'NSF Graduate Research Fellowship',
      deadline: '2026-02-15',
      type: 'Fellowship',
      requiresScholar: false
    },
    {
      id: 2,
      title: 'Summer Research Internship Program',
      deadline: '2026-02-28',
      type: 'Program',
      requiresScholar: false
    },
    {
      id: 3,
      title: 'Curated Fellowship Suggestions',
      deadline: 'Rolling',
      type: 'Filtered Feed',
      requiresScholar: true
    }
  ];

  const toggleSaveResource = (id: number) => {
    setSavedResources(prev => 
      prev.includes(id) ? prev.filter(resId => resId !== id) : [...prev, id]
    );
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'Video':
        return <Video className="w-4 h-4 text-red-600" />;
      case 'Article':
        return <FileText className="w-4 h-4 text-blue-600" />;
      case 'Guide':
        return <BookOpen className="w-4 h-4 text-green-600" />;
      default:
        return <BookOpen className="w-4 h-4 text-gray-600" />;
    }
  };

  const handleOpenApplication = () => {
    setShowApplicationModal(true);
  };

  const handleSaveAsDraft = () => {
    setApplicationStatus('draft');
    console.log('Saving as draft:', applicationForm);
    setShowApplicationModal(false);
  };

  const handleSubmitApplication = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Submitting application:', applicationForm);
    setApplicationStatus('submitted');
    setIsSubmitting(false);
    setShowApplicationModal(false);
  };

  const handleRegisterEvent = (event: any) => {
    if (event.spotsLeft === 0) return;
    if (registeredEvents.includes(event.id)) return;
    
    setSelectedEvent(event);
    setShowEventModal(true);
  };

  const confirmEventRegistration = () => {
    if (selectedEvent) {
      setRegisteredEvents([...registeredEvents, selectedEvent.id]);
      setShowEventModal(false);
      setSelectedEvent(null);
    }
  };

  return (
    <MemberLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back!
          </h1>
          <p className="text-gray-600">
            Explore resources, events, and group mentoring at your own pace
          </p>
        </div>

        {/* Access Banner */}
        <div className="bg-gradient-to-r from-blue-50 via-blue-100 to-purple-50 border border-blue-200 rounded-xl p-6 mb-8 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white rounded-lg shadow-sm">
              <Info className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              {applicationStatus === 'submitted' ? (
                <>
                  <h2 className="text-lg font-bold text-gray-900 mb-2">Application Under Review</h2>
                  <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                    Your Scholar application has been submitted successfully. Our team will review it and get back to you soon.
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg text-sm font-medium">
                      <Clock className="w-4 h-4" />
                      Pending Review
                    </span>
                    <span className="text-xs text-gray-600">Scholar access is granted after review and approval.</span>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-lg font-bold text-gray-900 mb-2">Community Member Access</h2>
                  <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                    You currently have access to events, resources, group mentoring sessions, and opportunities. 
                    To unlock personalized one-on-one mentoring, progress tracking, and customized guidance, apply for Scholar status.
                  </p>
                  <p className="text-xs text-gray-500 mb-4 italic">
                    Scholar access is granted after review and approval.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={handleOpenApplication}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-semibold transition-colors shadow-sm"
                    >
                      <UserPlus className="w-4 h-4" />
                      Apply for One-on-One Mentoring
                    </button>
                    <button
                      onClick={handleOpenApplication}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold transition-colors shadow-sm"
                    >
                      <GraduationCap className="w-4 h-4" />
                      Become a Scholar
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* LEFT COLUMN - Discovery */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Upcoming Events */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900">Upcoming Events</h2>
                </div>
                <Link
                  to="/member/events"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 hover:gap-2 transition-all"
                >
                  View All
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              {upcomingEvents.length > 0 ? (
                <div className="space-y-3">
                  {upcomingEvents.map((event) => (
                    <div
                      key={event.id}
                      className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-sm transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-gray-900">{event.title}</h3>
                            <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                              {event.type}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {new Date(event.date).toLocaleDateString('en-US', { 
                                weekday: 'short',
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {event.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              {event.location}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span className="font-medium">{event.spotsLeft} of {event.totalSpots} spots available</span>
                          <span>•</span>
                          <span>{event.duration}</span>
                        </div>
                        {registeredEvents.includes(event.id) ? (
                          <div className="flex items-center gap-2">
                            <span className="flex items-center gap-1 px-3 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
                              <CheckCircle className="w-4 h-4" />
                              Registered
                            </span>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleRegisterEvent(event)}
                            disabled={event.spotsLeft === 0}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            title={event.spotsLeft === 0 ? 'Event is full' : 'Register for this event'}
                          >
                            {event.spotsLeft === 0 ? 'Full' : 'Register'}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm font-medium text-gray-600 mb-1">No upcoming events</p>
                  <p className="text-xs text-gray-500">Check back soon for new workshops and sessions</p>
                </div>
              )}
            </div>

            {/* Featured Resources */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <BookOpen className="w-5 h-5 text-green-600" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900">Featured Resources</h2>
                </div>
                <Link
                  to="/member/resources/articles"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Browse Library
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="space-y-3">
                {featuredResources.map((resource) => (
                  <div
                    key={resource.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className={`p-2 rounded-lg ${
                        resource.type === 'Video' ? 'bg-red-100' :
                        resource.type === 'Article' ? 'bg-blue-100' :
                        'bg-green-100'
                      }`}>
                        {getResourceIcon(resource.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 mb-1 truncate group-hover:text-blue-600 transition-colors">
                          {resource.title}
                        </h3>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span className="px-2 py-0.5 bg-white rounded border border-gray-200">
                            {resource.category}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {resource.views}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {resource.duration}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleSaveResource(resource.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          savedResources.includes(resource.id)
                            ? 'bg-blue-100 text-blue-600'
                            : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                        }`}
                        title={savedResources.includes(resource.id) ? 'Saved' : 'Save for later'}
                      >
                        <Bookmark className={`w-4 h-4 ${savedResources.includes(resource.id) ? 'fill-current' : ''}`} />
                      </button>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Open Group Mentoring */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900">Open Group Mentoring</h2>
                </div>
              </div>

              {/* Access Badge */}
              <div className="bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-4 mb-5">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-purple-900 mb-1">Open to All Community Members</p>
                    <p className="text-xs text-purple-700 leading-relaxed">
                      Join group sessions led by experienced mentors. No application required – just register and attend!
                    </p>
                  </div>
                </div>
              </div>

              {/* Group Sessions */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-purple-600" />
                    Upcoming Group Sessions
                  </h3>
                  <div className="space-y-2">
                    {groupSessions.map((session) => (
                      <div
                        key={session.id}
                        className="p-3 bg-purple-50 rounded-lg border border-purple-200 hover:border-purple-300 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h4 className="text-sm font-medium text-gray-900 mb-1">{session.title}</h4>
                            <p className="text-xs text-gray-600">Led by {session.mentor}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-3 text-gray-600">
                            <span>{new Date(session.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                            <span>•</span>
                            <span>{session.time}</span>
                            <span>•</span>
                            <span>{session.participants} joined</span>
                          </div>
                          <button className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs font-medium transition-colors">
                            Join
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <Link
                    to="/member/recordings"
                    className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Play className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Public Recordings</p>
                        <p className="text-xs text-gray-500">Watch past sessions anytime</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Context & Conversion */}
          <div className="space-y-6">
            
            {/* Exploration Summary */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm sticky top-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Eye className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-base font-semibold text-gray-900">Your Exploration</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Calendar className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-sm text-gray-700 font-medium">Events Attended</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">3</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <BookOpen className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-sm text-gray-700 font-medium">Resources Viewed</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">12</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Users className="w-4 h-4 text-purple-600" />
                    </div>
                    <span className="text-sm text-gray-700 font-medium">Group Sessions Joined</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">2</span>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  Explore at your own pace – no commitments required
                </p>
              </div>
            </div>

            {/* New Opportunities */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Lightbulb className="w-5 h-5 text-yellow-600" />
                </div>
                <h2 className="text-base font-semibold text-gray-900">New Opportunities</h2>
              </div>

              <div className="space-y-3">
                {recentOpportunities.map((opp) => (
                  <div
                    key={opp.id}
                    className={`p-3 rounded-lg border transition-all ${
                      opp.requiresScholar
                        ? 'bg-gray-50 border-gray-200 opacity-75'
                        : 'bg-yellow-50 border-yellow-200 hover:border-yellow-300'
                    }`}
                  >
                    <div className="flex items-start gap-2 mb-2">
                      <h3 className="text-sm font-medium text-gray-900 flex-1">{opp.title}</h3>
                      {opp.requiresScholar && (
                        <Lock className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
                      )}
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className={`px-2 py-0.5 rounded ${
                        opp.type === 'Fellowship' ? 'bg-blue-100 text-blue-700' :
                        opp.type === 'Program' ? 'bg-green-100 text-green-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {opp.type}
                      </span>
                      <span className="text-gray-600">
                        {opp.deadline === 'Rolling' ? 'Rolling deadline' : `Due ${new Date(opp.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
                      </span>
                    </div>
                    {opp.requiresScholar && (
                      <p className="text-xs text-gray-500 mt-2 italic">Requires Scholar status</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-800">
                  <Info className="w-3.5 h-3.5 inline mr-1" />
                  Some opportunities may require Scholar status for AI-powered matching
                </p>
              </div>

              <Link
                to="/member/opportunities/fellowships"
                className="block mt-4 text-center px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors"
              >
                Browse All Opportunities
              </Link>
            </div>

            {/* Upgrade Card */}
            <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 rounded-xl p-6 text-white shadow-lg sticky top-[28rem]">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-6 h-6" />
                <h3 className="text-lg font-bold">Unlock Full Access</h3>
              </div>
              
              <p className="text-sm text-blue-100 mb-4 leading-relaxed">
                Get everything you need for graduate school success
              </p>

              <div className="space-y-2.5 mb-5">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-300 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white">One-on-one personalized mentoring</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-300 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white">Customized guidance and feedback</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-300 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white">Structured mentoring timeline</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-300 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white">Curated opportunity alerts</span>
                </div>
              </div>

              <Link
                to="/member/apply/scholar"
                className="block w-full px-4 py-3 bg-white text-blue-700 rounded-lg text-sm font-bold text-center hover:bg-blue-50 transition-colors shadow-md"
              >
                Apply Now
              </Link>

              <p className="text-xs text-blue-200 text-center mt-3">
                No application fee • Rolling admissions
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Quick Links */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Quick Access</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/member/directory"
              className="p-5 bg-white rounded-lg border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all group"
            >
              <div className="p-2 bg-blue-100 rounded-lg w-fit mb-3 group-hover:bg-blue-200 transition-colors">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Scholar Directory</h3>
              <p className="text-sm text-gray-600">Browse community profiles</p>
            </Link>

            <Link
              to="/member/resources/articles"
              className="p-5 bg-white rounded-lg border border-gray-200 hover:shadow-md hover:border-green-300 transition-all group"
            >
              <div className="p-2 bg-green-100 rounded-lg w-fit mb-3 group-hover:bg-green-200 transition-colors">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Resource Library</h3>
              <p className="text-sm text-gray-600">Articles, guides, and talks</p>
            </Link>

            <Link
              to="/member/events"
              className="p-5 bg-white rounded-lg border border-gray-200 hover:shadow-md hover:border-purple-300 transition-all group"
            >
              <div className="p-2 bg-purple-100 rounded-lg w-fit mb-3 group-hover:bg-purple-200 transition-colors">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Events Calendar</h3>
              <p className="text-sm text-gray-600">Workshops and webinars</p>
            </Link>

            <Link
              to="/member/profile"
              className="p-5 bg-white rounded-lg border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all group"
            >
              <div className="p-2 bg-gray-100 rounded-lg w-fit mb-3 group-hover:bg-gray-200 transition-colors">
                <User className="w-6 h-6 text-gray-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">My Profile</h3>
              <p className="text-sm text-gray-600">Update your information</p>
            </Link>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {showApplicationModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Apply for One-on-One Mentoring (Scholar Access)</h2>
                <p className="text-sm text-gray-600 mt-1">Complete this application to unlock personalized mentoring</p>
              </div>
              <button
                onClick={() => setShowApplicationModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Education Level */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Current Education Level <span className="text-red-600">*</span>
                </label>
                <select
                  value={applicationForm.educationLevel}
                  onChange={(e) => setApplicationForm({ ...applicationForm, educationLevel: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select your education level</option>
                  <option value="undergraduate">Undergraduate Student</option>
                  <option value="senior">Undergraduate Senior</option>
                  <option value="graduate">Graduate Student (Master's)</option>
                  <option value="phd">PhD Student</option>
                  <option value="postdoc">Postdoctoral Researcher</option>
                  <option value="professional">Working Professional</option>
                </select>
              </div>

              {/* Academic Goals */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Academic Goals <span className="text-red-600">*</span>
                </label>
                <textarea
                  value={applicationForm.academicGoals}
                  onChange={(e) => setApplicationForm({ ...applicationForm, academicGoals: e.target.value })}
                  placeholder="Describe your academic and career goals (e.g., pursuing a PhD in Computer Science, becoming a professor, etc.)"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={4}
                  required
                />
              </div>

              {/* Field of Interest */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Field of Interest <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={applicationForm.fieldOfInterest}
                  onChange={(e) => setApplicationForm({ ...applicationForm, fieldOfInterest: e.target.value })}
                  placeholder="e.g., Computer Science, Sociology, Engineering, Public Health"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              {/* Why Mentorship */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Why do you need mentorship? <span className="text-red-600">*</span>
                </label>
                <textarea
                  value={applicationForm.whyMentorship}
                  onChange={(e) => setApplicationForm({ ...applicationForm, whyMentorship: e.target.value })}
                  placeholder="Tell us why you're seeking mentorship and how it will help you achieve your goals"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={4}
                  required
                />
              </div>

              {/* Availability */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Availability <span className="text-red-600">*</span>
                </label>
                <textarea
                  value={applicationForm.availability}
                  onChange={(e) => setApplicationForm({ ...applicationForm, availability: e.target.value })}
                  placeholder="Share your typical weekly availability for mentorship sessions (e.g., weekday evenings, weekend mornings)"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={3}
                  required
                />
              </div>

              {/* Info Box */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-900 mb-1">Application Review Process</p>
                    <p className="text-xs text-blue-700 leading-relaxed">
                      Our team reviews all applications carefully. You'll receive an email notification once your application is reviewed. 
                      Scholar access is granted after approval, giving you full access to one-on-one mentoring and personalized guidance.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-between">
              <button
                onClick={handleSaveAsDraft}
                disabled={isSubmitting}
                className="px-5 py-2.5 border border-gray-300 hover:bg-gray-100 text-gray-700 rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                Save Draft
              </button>
              <button
                onClick={handleSubmitApplication}
                disabled={isSubmitting || !applicationForm.educationLevel || !applicationForm.academicGoals || !applicationForm.fieldOfInterest || !applicationForm.whyMentorship || !applicationForm.availability}
                className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  'Submit Application'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Event Registration Modal */}
      {showEventModal && selectedEvent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5 rounded-t-xl">
              <h2 className="text-xl font-bold text-white mb-1">Confirm Event Registration</h2>
              <p className="text-sm text-blue-100">Review event details before registering</p>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{selectedEvent.title}</h3>
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                  {selectedEvent.type}
                </span>
              </div>

              <div className="space-y-3 py-4 border-t border-b border-gray-200">
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {new Date(selectedEvent.date).toLocaleDateString('en-US', { 
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{selectedEvent.time}</p>
                    <p className="text-xs text-gray-500">Duration: {selectedEvent.duration}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{selectedEvent.location}</p>
                    <p className="text-xs text-gray-500">Link will be sent after registration</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Users className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{selectedEvent.spotsLeft} spots remaining</p>
                    <p className="text-xs text-gray-500">Out of {selectedEvent.totalSpots} total spots</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-green-900 mb-1">What happens next?</p>
                    <ul className="text-xs text-green-700 space-y-1">
                      <li>• You'll receive a confirmation email</li>
                      <li>• Join link will be sent 1 hour before the event</li>
                      <li>• Event will appear in your dashboard</li>
                      <li>• Calendar invite will be sent automatically</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 px-6 py-4 rounded-b-xl flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  setShowEventModal(false);
                  setSelectedEvent(null);
                }}
                className="flex-1 px-4 py-2.5 border border-gray-300 hover:bg-gray-100 text-gray-700 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmEventRegistration}
                className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
              >
                Confirm Registration
              </button>
            </div>
          </div>
        </div>
      )}
    </MemberLayout>
  );
}