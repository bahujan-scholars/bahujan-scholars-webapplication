import { MentorLayout } from '@/app/components/MentorLayout';
import { Calendar, Clock, CheckCircle, AlertCircle, Users, Video, FileText, MessageSquare, UserCheck, ChevronRight, CircleDot, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

interface UpcomingSession {
  id: string;
  menteeName: string;
  menteeAvatar: string;
  academicStage: string;
  date: string;
  time: string;
  purpose: string;
  duration: string;
}

interface FollowUpItem {
  id: string;
  menteeName: string;
  menteeAvatar: string;
  action: string;
  dueDate: string;
  status: 'pending' | 'completed';
  priority: 'high' | 'medium' | 'low';
}

interface RecentActivity {
  id: string;
  type: 'session-completed' | 'notes-added' | 'feedback-shared' | 'document-reviewed';
  menteeName: string;
  description: string;
  timestamp: string;
}

export default function MentorshipDashboardPage() {
  // Summary Metrics
  const metrics = {
    activeMentees: 3,
    upcomingSessions: 4,
    sessionsThisMonth: 12,
    pendingFollowUps: 5
  };

  // Upcoming One-to-One Sessions
  const upcomingSessions: UpcomingSession[] = [
    {
      id: '1',
      menteeName: 'Rajesh Kumar',
      menteeAvatar: 'RK',
      academicStage: 'PhD Applicant',
      date: '2026-01-23',
      time: '3:00 PM EST',
      purpose: 'SOP Review & Feedback',
      duration: '60 min'
    },
    {
      id: '2',
      menteeName: 'Priya Sharma',
      menteeAvatar: 'PS',
      academicStage: 'Master\'s Student',
      date: '2026-01-24',
      time: '10:00 AM EST',
      purpose: 'Research Proposal Discussion',
      duration: '45 min'
    },
    {
      id: '3',
      menteeName: 'Anita Desai',
      menteeAvatar: 'AD',
      academicStage: 'PhD Applicant',
      date: '2026-01-26',
      time: '2:00 PM EST',
      purpose: 'Monthly Progress Check-in',
      duration: '60 min'
    },
    {
      id: '4',
      menteeName: 'Rajesh Kumar',
      menteeAvatar: 'RK',
      academicStage: 'PhD Applicant',
      date: '2026-01-30',
      time: '4:00 PM EST',
      purpose: 'Application Strategy Session',
      duration: '45 min'
    },
  ];

  // Follow-ups & Action Items
  const followUps: FollowUpItem[] = [
    {
      id: '1',
      menteeName: 'Rajesh Kumar',
      menteeAvatar: 'RK',
      action: 'Review statement of purpose draft',
      dueDate: '2026-01-22',
      status: 'pending',
      priority: 'high'
    },
    {
      id: '2',
      menteeName: 'Priya Sharma',
      menteeAvatar: 'PS',
      action: 'Provide feedback on fellowship application',
      dueDate: '2026-01-23',
      status: 'pending',
      priority: 'high'
    },
    {
      id: '3',
      menteeName: 'Anita Desai',
      menteeAvatar: 'AD',
      action: 'Share graduate program recommendations',
      dueDate: '2026-01-25',
      status: 'pending',
      priority: 'medium'
    },
    {
      id: '4',
      menteeName: 'Priya Sharma',
      menteeAvatar: 'PS',
      action: 'Review research methodology outline',
      dueDate: '2026-01-27',
      status: 'pending',
      priority: 'medium'
    },
    {
      id: '5',
      menteeName: 'Rajesh Kumar',
      menteeAvatar: 'RK',
      action: 'Add session notes from Jan 15 meeting',
      dueDate: '2026-01-20',
      status: 'completed',
      priority: 'low'
    },
  ];

  // Recent Mentoring Activity
  const recentActivity: RecentActivity[] = [
    {
      id: '1',
      type: 'feedback-shared',
      menteeName: 'Priya Sharma',
      description: 'Shared detailed feedback on research proposal structure',
      timestamp: '2 hours ago'
    },
    {
      id: '2',
      type: 'session-completed',
      menteeName: 'Rajesh Kumar',
      description: 'Completed 60-minute mentoring session on PhD application strategy',
      timestamp: '1 day ago'
    },
    {
      id: '3',
      type: 'notes-added',
      menteeName: 'Anita Desai',
      description: 'Added session notes and action items from progress check-in',
      timestamp: '2 days ago'
    },
    {
      id: '4',
      type: 'document-reviewed',
      menteeName: 'Rajesh Kumar',
      description: 'Reviewed and provided comments on fellowship application materials',
      timestamp: '3 days ago'
    },
    {
      id: '5',
      type: 'session-completed',
      menteeName: 'Priya Sharma',
      description: 'Completed mentoring session focused on academic writing techniques',
      timestamp: '5 days ago'
    },
  ];

  // Helper functions
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };

  const getDaysUntil = (dateString: string): number => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getPriorityConfig = (priority: 'high' | 'medium' | 'low') => {
    const configs = {
      'high': { color: 'bg-red-100 text-red-800 border-red-200', dot: 'bg-red-500' },
      'medium': { color: 'bg-amber-100 text-amber-800 border-amber-200', dot: 'bg-amber-500' },
      'low': { color: 'bg-blue-100 text-blue-800 border-blue-200', dot: 'bg-blue-500' }
    };
    return configs[priority];
  };

  const getActivityIcon = (type: RecentActivity['type']) => {
    const icons = {
      'session-completed': Video,
      'notes-added': FileText,
      'feedback-shared': MessageSquare,
      'document-reviewed': FileText
    };
    return icons[type];
  };

  const getActivityColor = (type: RecentActivity['type']) => {
    const colors = {
      'session-completed': 'text-green-600 bg-green-50',
      'notes-added': 'text-blue-600 bg-blue-50',
      'feedback-shared': 'text-purple-600 bg-purple-50',
      'document-reviewed': 'text-maroon-700 bg-maroon-50'
    };
    return colors[type];
  };

  const pendingFollowUps = followUps.filter(f => f.status === 'pending');
  const overdueFollowUps = pendingFollowUps.filter(f => getDaysUntil(f.dueDate) < 0);

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">One-to-One Mentorship Dashboard</h1>
          <p className="text-gray-600">Overview of your active mentoring engagements and upcoming responsibilities</p>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Active Mentees */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Mentees</p>
                <p className="text-3xl font-bold text-gray-900">{metrics.activeMentees}</p>
                <p className="text-xs text-gray-500 mt-1">Currently mentoring</p>
              </div>
              <Users className="w-12 h-12 text-blue-900" />
            </div>
          </div>

          {/* Upcoming Sessions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Upcoming Sessions</p>
                <p className="text-3xl font-bold text-gray-900">{metrics.upcomingSessions}</p>
                <p className="text-xs text-gray-500 mt-1">Scheduled this week</p>
              </div>
              <Calendar className="w-12 h-12 text-green-600" />
            </div>
          </div>

          {/* Sessions This Month */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Sessions This Month</p>
                <p className="text-3xl font-bold text-gray-900">{metrics.sessionsThisMonth}</p>
                <p className="text-xs text-gray-500 mt-1">Total in January</p>
              </div>
              <Video className="w-12 h-12 text-purple-600" />
            </div>
          </div>

          {/* Pending Follow-ups */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending Follow-ups</p>
                <p className="text-3xl font-bold text-gray-900">{metrics.pendingFollowUps}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {overdueFollowUps.length > 0 ? `${overdueFollowUps.length} overdue` : 'All on track'}
                </p>
              </div>
              <AlertCircle className={`w-12 h-12 ${overdueFollowUps.length > 0 ? 'text-red-600' : 'text-amber-600'}`} />
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Upcoming One-to-One Sessions */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Upcoming One-to-One Sessions</h2>
              <p className="text-sm text-gray-600 mt-1">Scheduled mentoring sessions</p>
            </div>
            <div className="divide-y divide-gray-100">
              {upcomingSessions.length === 0 ? (
                <div className="p-8 text-center">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 text-sm">No upcoming sessions scheduled</p>
                </div>
              ) : (
                upcomingSessions.map((session) => (
                  <div key={session.id} className="p-5 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-4">
                      {/* Avatar */}
                      <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                        {session.menteeAvatar}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900">{session.menteeName}</h3>
                            <p className="text-sm text-gray-600">{session.academicStage}</p>
                          </div>
                        </div>

                        {/* Session Details */}
                        <div className="bg-blue-50 rounded-lg p-3 mb-3">
                          <p className="font-medium text-gray-900 mb-2">{session.purpose}</p>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-700">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="w-4 h-4 text-gray-600" />
                              <span>{formatDate(session.date)}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-4 h-4 text-gray-600" />
                              <span>{session.time}</span>
                            </div>
                            <span className="text-gray-600">•</span>
                            <span>{session.duration}</span>
                          </div>
                        </div>

                        {/* Action */}
                        <Link
                          to={`/mentor/sessions/${session.id}`}
                          className="inline-flex items-center gap-1 text-sm font-medium text-blue-900 hover:underline"
                        >
                          View Session Details
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Follow-ups & Action Items */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Follow-ups & Action Items</h2>
              <p className="text-sm text-gray-600 mt-1">Tasks requiring your attention</p>
            </div>
            <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
              {pendingFollowUps.length === 0 ? (
                <div className="p-8 text-center">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <p className="text-gray-600 text-sm">All caught up! No pending follow-ups.</p>
                </div>
              ) : (
                followUps.map((item) => {
                  const priorityConfig = getPriorityConfig(item.priority);
                  const daysUntil = getDaysUntil(item.dueDate);
                  const isOverdue = daysUntil < 0;

                  return (
                    <div key={item.id} className={`p-5 ${item.status === 'completed' ? 'opacity-60' : 'hover:bg-gray-50'} transition-colors`}>
                      <div className="flex items-start gap-4">
                        {/* Avatar */}
                        <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                          {item.menteeAvatar}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <p className="font-medium text-gray-900 mb-1">{item.action}</p>
                              <p className="text-sm text-gray-600">{item.menteeName}</p>
                            </div>
                            {item.status === 'completed' ? (
                              <span className="flex items-center gap-1.5 px-2.5 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium border border-green-200">
                                <Check className="w-3 h-3" />
                                Completed
                              </span>
                            ) : (
                              <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${priorityConfig.color}`}>
                                <div className={`w-2 h-2 rounded-full ${priorityConfig.dot}`} />
                                {item.priority.charAt(0).toUpperCase() + item.priority.slice(1)}
                              </span>
                            )}
                          </div>

                          {/* Due Date */}
                          <div className="flex items-center gap-2">
                            <Clock className={`w-4 h-4 ${isOverdue ? 'text-red-600' : 'text-gray-500'}`} />
                            <span className={`text-sm ${isOverdue ? 'text-red-700 font-medium' : 'text-gray-600'}`}>
                              Due: {formatDate(item.dueDate)}
                              {isOverdue && ' (Overdue)'}
                              {daysUntil === 0 && !isOverdue && ' (Today)'}
                              {daysUntil === 1 && ' (Tomorrow)'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Recent Mentoring Activity */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Recent Mentoring Activity</h2>
            <p className="text-sm text-gray-600 mt-1">Your recent mentoring actions and engagement</p>
          </div>
          <div className="p-6">
            {recentActivity.length === 0 ? (
              <div className="text-center py-8">
                <CircleDot className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 text-sm">No recent activity</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentActivity.map((activity, index) => {
                  const ActivityIcon = getActivityIcon(activity.type);
                  const colorClass = getActivityColor(activity.type);

                  return (
                    <div key={activity.id} className="flex gap-4">
                      {/* Timeline */}
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${colorClass}`}>
                          <ActivityIcon className="w-5 h-5" />
                        </div>
                        {index < recentActivity.length - 1 && (
                          <div className="w-0.5 h-full bg-gray-200 mt-2" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 pb-6">
                        <p className="font-medium text-gray-900 mb-1">{activity.description}</p>
                        <p className="text-sm text-gray-600 mb-1">Mentee: {activity.menteeName}</p>
                        <p className="text-xs text-gray-500">{activity.timestamp}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl border-2 border-blue-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link
              to="/mentor/my-mentees"
              className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-blue-900" />
              </div>
              <div>
                <p className="font-medium text-gray-900">My Mentees</p>
                <p className="text-xs text-gray-600">View all mentees</p>
              </div>
            </Link>

            <Link
              to="/messages"
              className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-green-900" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Messages</p>
                <p className="text-xs text-gray-600">Chat with mentees</p>
              </div>
            </Link>

            <Link
              to="/mentor/session-notes"
              className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-purple-900" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Add Session Notes</p>
                <p className="text-xs text-gray-600">Document sessions</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </MentorLayout>
  );
}