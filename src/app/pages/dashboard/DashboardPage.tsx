import { DashboardLayout } from '@/app/components/DashboardLayout';
import { useAuth } from '@/app/contexts/AuthContext';
import { Users, MessageSquare, BookOpen, Calendar, Briefcase, TrendingUp, Award, Bell, Video, ChevronRight, PlayCircle, CheckCircle, Clock, UserCheck, AlertCircle, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * DASHBOARD SCOPE:
 * This dashboard is only for 1-on-1 mentoring and course progress.
 * Group Mentoring activities live in the Group Mentoring Hub.
 */
export default function DashboardPage() {
  const { user } = useAuth();

  // MENTOR-SPECIFIC QUICK ACTIONS
  const mentorQuickActions = [
    { to: '/mentor/my-mentees', icon: UserCheck, label: 'My Mentees', color: 'bg-blue-100 text-blue-900' },
    { to: '/messages', icon: MessageSquare, label: 'Messages', color: 'bg-green-100 text-green-900', badge: 3 },
    { to: '/mentor/session-notes', icon: FileText, label: 'Session Notes', color: 'bg-purple-100 text-purple-900' },
    { to: '/mentor/group-sessions', icon: Video, label: 'Group Sessions', color: 'bg-maroon-100 text-maroon-700' },
  ];

  // MENTEE-SPECIFIC QUICK ACTIONS
  const menteeQuickActions = [
    { to: '/directory', icon: Users, label: 'Scholar Directory', color: 'bg-blue-100 text-blue-900' },
    { to: '/messages', icon: MessageSquare, label: 'Messages', color: 'bg-green-100 text-green-900', badge: 3 },
    { to: '/resources', icon: BookOpen, label: 'Resources', color: 'bg-purple-100 text-purple-900' },
    { to: '/opportunities-board', icon: Briefcase, label: 'Opportunities', color: 'bg-amber-100 text-amber-900' },
  ];

  // MENTOR-SPECIFIC NOTIFICATIONS
  const mentorNotifications = [
    '• New message from mentee Rajesh Kumar',
    '• Upcoming 1-to-1 session with Priya Sharma tomorrow',
    '• You\'re hosting "PhD Application Strategies" webinar in 3 days',
  ];

  // MENTEE-SPECIFIC NOTIFICATIONS
  const menteeNotifications = [
    '• New message from your mentor Dr. Priya Sharma',
    '• Upcoming mentoring session in 2 days',
    '• New group webinar: "Navigating PhD Applications"',
  ];

  // MENTOR-SPECIFIC RECENT ACTIVITY
  const mentorRecentActivity = [
    { 
      type: 'mentee-assigned', 
      text: 'New mentee assigned: Anita Desai (PhD applicant, Economics)', 
      time: '1 hour ago',
      icon: UserCheck,
      color: 'text-blue-900'
    },
    { 
      type: 'session-notes', 
      text: 'Session notes added for Rajesh Kumar\'s progress check-in', 
      time: '5 hours ago',
      icon: FileText,
      color: 'text-green-600'
    },
    { 
      type: 'group-session', 
      text: 'Group session scheduled: "Navigating PhD Applications" on Feb 15', 
      time: '1 day ago',
      icon: Video,
      color: 'text-maroon-700'
    },
    { 
      type: 'resource', 
      text: 'Resource uploaded: "Graduate School SOP Template" (42 downloads)', 
      time: '2 days ago',
      icon: BookOpen,
      color: 'text-purple-600'
    },
  ];

  // MENTEE-SPECIFIC RECENT ACTIVITY
  const menteeRecentActivity = [
    { 
      type: 'group-session', 
      text: 'New group mentoring session: "Navigating PhD Applications"', 
      time: '2 hours ago',
      icon: Video,
      color: 'text-maroon-700'
    },
    { 
      type: 'mentor-feedback', 
      text: 'Your mentor Dr. Priya Sharma left feedback on your progress', 
      time: '1 day ago',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    { 
      type: 'resource', 
      text: 'New resource uploaded: Fellowship Writing Guide', 
      time: '2 days ago',
      icon: BookOpen,
      color: 'text-blue-900'
    },
    { 
      type: 'opportunity', 
      text: 'Fulbright Scholar Program deadline in 5 days', 
      time: '3 days ago',
      icon: AlertCircle,
      color: 'text-amber-600'
    },
  ];

  const upcomingGroupSessions = [
    { 
      title: 'Navigating PhD Applications', 
      speaker: 'Dr. Amit Patel',
      date: '2026-02-15', 
      time: '7:00 PM EST',
      participants: 45,
      category: 'Graduate School'
    },
    { 
      title: 'Fellowship Funding Strategies', 
      speaker: 'Prof. Sunita Kumar',
      date: '2026-02-22', 
      time: '6:30 PM EST',
      participants: 38,
      category: 'Funding'
    },
    { 
      title: 'Research Ethics & Integrity', 
      speaker: 'Dr. Rajesh Mehta',
      date: '2026-03-01', 
      time: '8:00 PM EST',
      participants: 52,
      category: 'Research Skills'
    },
  ];

  // Mock data for mentorship status
  const oneToOneMentorship = {
    status: 'active', // 'active', 'pending', 'not-assigned'
    mentor: {
      name: 'Dr. Priya Sharma',
      title: 'Assistant Professor, Computer Science',
      institution: 'MIT'
    },
    program: {
      month: 2,
      total: 6,
      nextCheckIn: '2026-02-20'
    }
  };

  // MENTOR-SPECIFIC: My Mentees Data
  const myMentees = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      academicStage: 'PhD Applicant',
      field: 'Computer Science',
      nextSession: '2026-01-23',
      progress: 75
    },
    {
      id: 2,
      name: 'Priya Sharma',
      academicStage: 'Master\'s Student',
      field: 'Data Science',
      nextSession: '2026-01-24',
      progress: 60
    },
    {
      id: 3,
      name: 'Anita Desai',
      academicStage: 'PhD Applicant',
      field: 'Economics',
      nextSession: '2026-01-26',
      progress: 40
    },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user?.name || 'User'}!
          </h1>
          <p className="text-gray-600 mb-3">
            {user?.role === 'mentor' 
              ? "Here's an overview of your mentoring activity" 
              : "Here's what's happening in your academic journey"}
          </p>
          <p className="text-sm text-gray-500">
            This dashboard shows your personal mentoring and course progress. 
            Group mentoring activities live in the Group Mentoring Hub.
          </p>
        </div>

        {/* Notifications Banner */}
        <div className="bg-blue-50 border-l-4 border-blue-900 p-4 mb-8 rounded-lg">
          <div className="flex items-start gap-3">
            <Bell className="w-5 h-5 text-blue-900 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-medium text-blue-900">You have 5 new notifications</p>
              <ul className="text-sm text-blue-800 mt-1 space-y-1">
                {user?.role === 'mentor' ? (
                  mentorNotifications.map((notification, i) => (
                    <li key={i}>{notification}</li>
                  ))
                ) : (
                  menteeNotifications.map((notification, i) => (
                    <li key={i}>{notification}</li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Mentorship Programs - PRIMARY SECTION */}
        {user?.role === 'mentee' && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">Your Mentorship Programs</h2>
            
            <div className="grid lg:grid-cols-2 gap-6">
              {/* One-to-One Mentoring Program */}
              <div className="bg-white rounded-xl border-2 border-blue-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <UserCheck className="w-5 h-5 text-blue-900" />
                      <h3 className="text-xl font-semibold">One-to-One Mentoring</h3>
                    </div>
                    {oneToOneMentorship.status === 'active' && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                        <CheckCircle className="w-3 h-3" />
                        Active
                      </span>
                    )}
                    {oneToOneMentorship.status === 'pending' && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">
                        <Clock className="w-3 h-3" />
                        Pending Match
                      </span>
                    )}
                    {oneToOneMentorship.status === 'not-assigned' && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                        <AlertCircle className="w-3 h-3" />
                        Not Assigned
                      </span>
                    )}
                  </div>
                  <Award className="w-12 h-12 text-blue-900 opacity-10" />
                </div>

                {oneToOneMentorship.status === 'active' ? (
                  <>
                    <div className="space-y-3 mb-5 pb-5 border-b border-gray-200">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Your Mentor</p>
                        <p className="font-semibold text-gray-900">{oneToOneMentorship.mentor.name}</p>
                        <p className="text-sm text-gray-600">{oneToOneMentorship.mentor.title}</p>
                        <p className="text-sm text-gray-600">{oneToOneMentorship.mentor.institution}</p>
                      </div>
                      
                      <div className="bg-blue-50 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-sm font-medium text-gray-700">Program Timeline</p>
                          <p className="text-sm font-semibold text-blue-900">
                            Month {oneToOneMentorship.program.month} of {oneToOneMentorship.program.total}
                          </p>
                        </div>
                        <div className="w-full bg-blue-200 h-2 rounded-full">
                          <div 
                            className="bg-blue-900 h-2 rounded-full transition-all"
                            style={{ width: `${(oneToOneMentorship.program.month / oneToOneMentorship.program.total) * 100}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-gray-600" />
                        <span className="text-gray-600">Next check-in:</span>
                        <span className="font-medium text-gray-900">
                          {new Date(oneToOneMentorship.program.nextCheckIn).toLocaleDateString('en-US', { 
                            month: 'long', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </span>
                      </div>
                    </div>

                    <Link
                      to="/mentorship/dashboard"
                      className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium"
                    >
                      Go to 1-to-1 Mentorship Dashboard
                      <ChevronRight className="w-5 h-5" />
                    </Link>
                  </>
                ) : oneToOneMentorship.status === 'pending' ? (
                  <>
                    <p className="text-gray-600 mb-4">
                      Your application is being reviewed. We're working on finding the perfect mentor match for you based on your academic interests and goals.
                    </p>
                    <div className="flex items-center gap-2 px-4 py-3 bg-amber-50 rounded-lg text-sm text-amber-800">
                      <Clock className="w-4 h-4" />
                      <span>Expected match notification within 1-2 weeks</span>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-gray-600 mb-4">
                      Join our personalized one-to-one mentorship program to receive tailored guidance from experienced scholars in your field.
                    </p>
                    <Link
                      to="/mentorship/application"
                      className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium"
                    >
                      Apply for Mentorship
                      <ChevronRight className="w-5 h-5" />
                    </Link>
                  </>
                )}
              </div>

              {/* Group Mentoring Program */}
              <div className="bg-white rounded-xl border-2 border-maroon-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Video className="w-5 h-5 text-maroon-700" />
                      <h3 className="text-xl font-semibold">Group Mentoring Program</h3>
                    </div>
                    <p className="text-sm text-gray-600">
                      Monthly webinars and group academic support
                    </p>
                  </div>
                  <Users className="w-12 h-12 text-maroon-700 opacity-10" />
                </div>

                <div className="space-y-3 mb-5 pb-5 border-b border-gray-200">
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Next Session</p>
                    <div className="bg-maroon-50 rounded-lg p-3">
                      <p className="font-semibold text-gray-900 mb-1">
                        {upcomingGroupSessions[0].title}
                      </p>
                      <p className="text-sm text-gray-700 mb-2">
                        Speaker: {upcomingGroupSessions[0].speaker}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(upcomingGroupSessions[0].date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {upcomingGroupSessions[0].time}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {upcomingGroupSessions[0].participants} registered
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Link
                    to="/mentorship/group-sessions"
                    className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-maroon-700 text-white rounded-lg hover:bg-maroon-800 transition-colors font-medium"
                  >
                    Join Upcoming Session
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                  <Link
                    to="/mentorship/group-recordings"
                    className="flex items-center justify-center gap-2 w-full px-5 py-3 border-2 border-maroon-700 text-maroon-700 rounded-lg hover:bg-maroon-50 transition-colors font-medium"
                  >
                    <PlayCircle className="w-5 h-5" />
                    View Past Recordings
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Action Cards */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {user?.role === 'mentor' ? (
              mentorQuickActions.map((action) => (
                <Link
                  key={action.to}
                  to={action.to}
                  className="relative bg-white rounded-lg border border-gray-200 p-5 hover:shadow-lg transition-shadow group"
                >
                  {action.badge && (
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {action.badge}
                    </span>
                  )}
                  <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{action.label}</h3>
                </Link>
              ))
            ) : (
              menteeQuickActions.map((action) => (
                <Link
                  key={action.to}
                  to={action.to}
                  className="relative bg-white rounded-lg border border-gray-200 p-5 hover:shadow-lg transition-shadow group"
                >
                  {action.badge && (
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {action.badge}
                    </span>
                  )}
                  <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{action.label}</h3>
                </Link>
              ))
            )}
          </div>
        </div>

        {/* MY MENTEES PANEL - MENTOR ONLY */}
        {user?.role === 'mentor' && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">My Mentees</h2>
              <Link 
                to="/mentor/my-mentees" 
                className="text-sm text-blue-900 hover:underline font-medium flex items-center gap-1"
              >
                View All
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {myMentees.map((mentee) => (
                <div key={mentee.id} className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{mentee.name}</h3>
                      <p className="text-sm text-gray-600">{mentee.academicStage}</p>
                      <p className="text-xs text-gray-500">{mentee.field}</p>
                    </div>
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-semibold text-blue-900 text-sm flex-shrink-0">
                      {mentee.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  
                  <div className="space-y-2 pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>Next: {new Date(mentee.nextSession).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600">Progress</span>
                        <span className="text-xs font-medium text-gray-900">{mentee.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 h-1.5 rounded-full">
                        <div 
                          className="bg-blue-900 h-1.5 rounded-full transition-all"
                          style={{ width: `${mentee.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <Link
                    to={`/mentor/my-mentees?mentee=${mentee.id}`}
                    className="mt-3 flex items-center justify-center gap-1 w-full px-4 py-2 bg-blue-50 text-blue-900 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                  >
                    View Profile
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Activity Feed */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-5">Recent Activity</h2>
            <div className="space-y-4">
              {user?.role === 'mentor' ? (
                mentorRecentActivity.map((activity, i) => (
                  <div key={i} className="flex gap-3 pb-4 border-b last:border-0 last:pb-0">
                    <div className={`mt-0.5 flex-shrink-0 ${activity.color}`}>
                      <activity.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-900 leading-snug">{activity.text}</p>
                      <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))
              ) : (
                menteeRecentActivity.map((activity, i) => (
                  <div key={i} className="flex gap-3 pb-4 border-b last:border-0 last:pb-0">
                    <div className={`mt-0.5 flex-shrink-0 ${activity.color}`}>
                      <activity.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-900 leading-snug">{activity.text}</p>
                      <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Upcoming Events & Group Sessions */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-5">Upcoming Group Sessions</h2>
            <div className="space-y-3">
              {upcomingGroupSessions.map((session, i) => (
                <div key={i} className="p-4 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 flex-1">{session.title}</h3>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium whitespace-nowrap ml-2">
                      {session.category}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">Speaker: {session.speaker}</p>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(session.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {session.time}
                    </div>
                  </div>
                </div>
              ))}
              <Link 
                to="/mentorship/group-sessions" 
                className="flex items-center justify-center gap-1 text-blue-900 hover:underline text-sm font-medium pt-2"
              >
                View all sessions
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Progress Snapshot (for mentees) */}
        {user?.role === 'mentee' && oneToOneMentorship.status === 'active' && (
          <div className="mt-8 bg-gradient-to-br from-blue-50 to-white rounded-xl border-2 border-blue-200 p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-blue-900" />
                  Progress Snapshot
                </h2>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Current Goal</p>
                    <p className="font-medium text-gray-900">
                      Complete graduate school application materials
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm text-gray-600">Overall Progress</p>
                      <p className="text-sm font-semibold text-blue-900">65%</p>
                    </div>
                    <div className="w-full bg-gray-200 h-3 rounded-full">
                      <div 
                        className="bg-blue-900 h-3 rounded-full transition-all"
                        style={{ width: '65%' }}
                      />
                    </div>
                  </div>
                </div>
                <Link
                  to="/mentorship/progress"
                  className="inline-flex items-center gap-2 mt-4 px-5 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors text-sm font-medium"
                >
                  View Full Progress Tracker
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}