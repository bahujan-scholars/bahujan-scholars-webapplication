import { AdminLayout } from '@/app/components/AdminLayout';
import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowLeft, Calendar, Clock, TrendingUp, AlertCircle, CheckCircle,
  MessageSquare, FileText, User, Mail, Target, Activity, Flag,
  BarChart3, BookOpen, Video, Phone, ChevronRight, Download
} from 'lucide-react';

export default function MentorshipDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'timeline' | 'sessions' | 'milestones' | 'metrics'>('timeline');

  // Mock data
  const mentorship = {
    id: id || '1',
    scholar: {
      id: 's1',
      name: 'Priya Sharma',
      email: 'priya@example.com',
      stage: 'Application Stage',
      university: 'Delhi University',
      discipline: 'Computer Science',
      interests: ['AI/ML', 'Data Science', 'Research']
    },
    mentor: {
      id: 'm1',
      name: 'Dr. Rajesh Kumar',
      email: 'rajesh@example.com',
      institution: 'Stanford University',
      expertise: ['Computer Science', 'AI/ML', 'PhD Admissions'],
      position: 'Associate Professor'
    },
    status: 'Active',
    startDate: '2025-10-15',
    sessionsCompleted: 8,
    totalSessions: 12,
    nextSessionDate: '2026-01-28',
    currentMilestone: 'Submit GRE Scores',
    matchScore: 95,
    riskLevel: 'Low'
  };

  const timeline = [
    {
      id: 't1',
      type: 'session',
      title: 'One-on-One Session #8',
      description: 'Discussed GRE preparation strategy and timeline',
      date: '2026-01-20',
      time: '10:00 AM',
      duration: '60 mins',
      notes: 'Scholar is making good progress. Recommended Princeton Review materials.'
    },
    {
      id: 't2',
      type: 'milestone',
      title: 'Milestone Completed: University List Finalized',
      description: 'Scholar finalized target universities list',
      date: '2026-01-15',
      count: 12
    },
    {
      id: 't3',
      type: 'message',
      title: 'Message Exchange',
      description: 'Mentor shared research paper recommendations',
      date: '2026-01-12',
      from: 'Dr. Rajesh Kumar'
    },
    {
      id: 't4',
      type: 'session',
      title: 'One-on-One Session #7',
      description: 'Reviewed statement of purpose draft',
      date: '2026-01-06',
      time: '2:00 PM',
      duration: '60 mins',
      notes: 'Good first draft. Provided detailed feedback on structure and content.'
    },
    {
      id: 't5',
      type: 'reminder',
      title: 'Reminder Sent',
      description: 'Admin sent milestone deadline reminder',
      date: '2025-12-28',
      recipients: 'Both'
    },
    {
      id: 't6',
      type: 'session',
      title: 'One-on-One Session #6',
      description: 'Career goals discussion and research areas',
      date: '2025-12-20',
      time: '11:00 AM',
      duration: '90 mins',
      notes: 'Explored various research areas. Scholar interested in NLP and computer vision.'
    }
  ];

  const sessions = [
    { id: 1, date: '2026-01-20', duration: '60 mins', topics: ['GRE Preparation', 'Test Strategy'], status: 'Completed', rating: 5 },
    { id: 2, date: '2026-01-06', duration: '60 mins', topics: ['SOP Review', 'Writing Tips'], status: 'Completed', rating: 5 },
    { id: 3, date: '2025-12-20', duration: '90 mins', topics: ['Research Areas', 'Career Goals'], status: 'Completed', rating: 4 },
    { id: 4, date: '2025-12-10', duration: '60 mins', topics: ['University Selection', 'Funding Options'], status: 'Completed', rating: 5 },
    { id: 5, date: '2025-11-25', duration: '60 mins', topics: ['Application Timeline', 'Document Prep'], status: 'Completed', rating: 4 },
    { id: 6, date: '2025-11-10', duration: '45 mins', topics: ['Initial Assessment', 'Goal Setting'], status: 'Completed', rating: 5 },
    { id: 7, date: '2026-01-28', duration: '60 mins', topics: ['GRE Score Discussion', 'Final Applications'], status: 'Scheduled', rating: null },
    { id: 8, date: '2026-02-10', duration: '60 mins', topics: ['Interview Preparation'], status: 'Scheduled', rating: null }
  ];

  const milestones = [
    { id: 1, title: 'Submit GRE Scores', status: 'In Progress', dueDate: '2026-02-01', progress: 75 },
    { id: 2, title: 'Finalize University List', status: 'Completed', completedDate: '2026-01-15', count: 12 },
    { id: 3, title: 'Complete SOP Draft', status: 'Completed', completedDate: '2026-01-05' },
    { id: 4, title: 'Submit Applications', status: 'Upcoming', dueDate: '2026-02-15', progress: 0 },
    { id: 5, title: 'Secure Letters of Recommendation', status: 'In Progress', dueDate: '2026-02-10', progress: 66, count: '2/3' }
  ];

  const metrics = {
    engagement: 92,
    responseRate: 95,
    sessionAttendance: 100,
    milestoneCompletion: 60,
    overallProgress: 67
  };

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case 'session': return <Video className="w-5 h-5 text-blue-600" />;
      case 'milestone': return <Target className="w-5 h-5 text-green-600" />;
      case 'message': return <MessageSquare className="w-5 h-5 text-purple-600" />;
      case 'reminder': return <AlertCircle className="w-5 h-5 text-amber-600" />;
      default: return <Activity className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      'Completed': 'bg-green-100 text-green-800 border-green-200',
      'In Progress': 'bg-blue-100 text-blue-800 border-blue-200',
      'Scheduled': 'bg-purple-100 text-purple-800 border-purple-200',
      'Upcoming': 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <AdminLayout>
      <div className="p-6 max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/admin/one-to-one-mentoring')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to Mentorships</span>
          </button>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Mentorship Details</h1>
              <p className="text-gray-600">Complete overview and activity timeline</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium text-sm flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Report
              </button>
              <button className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-medium text-sm flex items-center gap-2">
                <Flag className="w-4 h-4" />
                Flag for Review
              </button>
            </div>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Scholar Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase">Scholar</p>
                <p className="text-lg font-bold text-gray-900">{mentorship.scholar.name}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4" />
                <span>{mentorship.scholar.email}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <BookOpen className="w-4 h-4" />
                <span>{mentorship.scholar.discipline}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <TrendingUp className="w-4 h-4" />
                <span>{mentorship.scholar.stage}</span>
              </div>
            </div>
            <button className="w-full mt-4 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 font-medium text-sm">
              View Scholar Profile
            </button>
          </div>

          {/* Mentor Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase">Mentor</p>
                <p className="text-lg font-bold text-gray-900">{mentorship.mentor.name}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4" />
                <span>{mentorship.mentor.email}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <BookOpen className="w-4 h-4" />
                <span>{mentorship.mentor.institution}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <TrendingUp className="w-4 h-4" />
                <span>{mentorship.mentor.position}</span>
              </div>
            </div>
            <button className="w-full mt-4 px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 font-medium text-sm">
              View Mentor Profile
            </button>
          </div>

          {/* Status Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <p className="text-xs text-gray-500 font-semibold uppercase mb-4">Mentorship Status</p>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-gray-700">Progress</span>
                  <span className="text-sm text-gray-600">{Math.round((mentorship.sessionsCompleted / mentorship.totalSessions) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(mentorship.sessionsCompleted / mentorship.totalSessions) * 100}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Sessions</span>
                <span className="font-semibold text-gray-900">{mentorship.sessionsCompleted}/{mentorship.totalSessions}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Match Score</span>
                <span className="font-semibold text-blue-600">{mentorship.matchScore}%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Risk Level</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded">
                  {mentorship.riskLevel}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Status</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded">
                  {mentorship.status}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Started</span>
                <span className="text-gray-900">{new Date(mentorship.startDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="border-b border-gray-200 px-6">
            <div className="flex gap-1">
              <button
                onClick={() => setActiveTab('timeline')}
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'timeline'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Timeline
              </button>
              <button
                onClick={() => setActiveTab('sessions')}
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'sessions'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Sessions
              </button>
              <button
                onClick={() => setActiveTab('milestones')}
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'milestones'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Milestones
              </button>
              <button
                onClick={() => setActiveTab('metrics')}
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'metrics'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Engagement Metrics
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Timeline Tab */}
            {activeTab === 'timeline' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">Activity Timeline</h3>
                  <span className="text-sm text-gray-500">{timeline.length} events</span>
                </div>
                <div className="space-y-4">
                  {timeline.map((event, index) => (
                    <div key={event.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                          {getTimelineIcon(event.type)}
                        </div>
                        {index < timeline.length - 1 && (
                          <div className="w-0.5 h-full bg-gray-200 my-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-semibold text-gray-900">{event.title}</h4>
                            <span className="text-xs text-gray-500">{new Date(event.date).toLocaleDateString()}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                          {event.time && (
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {event.time}
                              </span>
                              <span>{event.duration}</span>
                            </div>
                          )}
                          {event.notes && (
                            <div className="mt-3 pt-3 border-t border-gray-200">
                              <p className="text-xs font-semibold text-gray-700 mb-1">Session Notes:</p>
                              <p className="text-xs text-gray-600">{event.notes}</p>
                            </div>
                          )}
                          {event.from && (
                            <p className="text-xs text-gray-500 mt-2">From: {event.from}</p>
                          )}
                          {event.recipients && (
                            <p className="text-xs text-gray-500 mt-2">Recipients: {event.recipients}</p>
                          )}
                          {event.count && (
                            <p className="text-xs font-semibold text-blue-600 mt-2">{event.count} universities</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sessions Tab */}
            {activeTab === 'sessions' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">All Sessions</h3>
                  <span className="text-sm text-gray-500">{sessions.filter(s => s.status === 'Completed').length} completed, {sessions.filter(s => s.status === 'Scheduled').length} scheduled</span>
                </div>
                <div className="space-y-3">
                  {sessions.map(session => (
                    <div key={session.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold text-gray-900">Session #{session.id}</h4>
                            <span className={`px-2 py-0.5 text-xs font-semibold rounded border ${getStatusBadge(session.status)}`}>
                              {session.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(session.date).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {session.duration}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {session.topics.map((topic, idx) => (
                              <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded border border-blue-200">
                                {topic}
                              </span>
                            ))}
                          </div>
                        </div>
                        {session.rating && (
                          <div className="ml-4">
                            <div className="flex gap-1">
                              {[...Array(5)].map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-4 h-4 ${i < session.rating! ? 'text-yellow-400' : 'text-gray-300'}`}
                                >
                                  ★
                                </div>
                              ))}
                            </div>
                            <p className="text-xs text-gray-500 mt-1 text-right">{session.rating}/5</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Milestones Tab */}
            {activeTab === 'milestones' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">Application Milestones</h3>
                  <span className="text-sm text-gray-500">{milestones.filter(m => m.status === 'Completed').length} of {milestones.length} completed</span>
                </div>
                <div className="space-y-3">
                  {milestones.map(milestone => (
                    <div key={milestone.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h4 className="font-semibold text-gray-900">{milestone.title}</h4>
                            <span className={`px-2 py-0.5 text-xs font-semibold rounded border ${getStatusBadge(milestone.status)}`}>
                              {milestone.status}
                            </span>
                          </div>
                          {milestone.dueDate && (
                            <p className="text-sm text-gray-600">Due: {new Date(milestone.dueDate).toLocaleDateString()}</p>
                          )}
                          {milestone.completedDate && (
                            <p className="text-sm text-green-600">Completed: {new Date(milestone.completedDate).toLocaleDateString()}</p>
                          )}
                          {milestone.count && (
                            <p className="text-sm font-semibold text-blue-600 mt-1">{milestone.count}</p>
                          )}
                        </div>
                        {milestone.status === 'Completed' && (
                          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                        )}
                      </div>
                      {milestone.progress !== undefined && milestone.progress > 0 && (
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-semibold text-gray-700">Progress</span>
                            <span className="text-xs text-gray-600">{milestone.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${milestone.progress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Metrics Tab */}
            {activeTab === 'metrics' && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-6">Engagement & Performance Metrics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-900">Overall Engagement</h4>
                      <span className="text-2xl font-bold text-blue-600">{metrics.engagement}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-blue-600 h-3 rounded-full"
                        style={{ width: `${metrics.engagement}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Based on participation, communication, and progress</p>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-900">Response Rate</h4>
                      <span className="text-2xl font-bold text-green-600">{metrics.responseRate}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-green-600 h-3 rounded-full"
                        style={{ width: `${metrics.responseRate}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Average message response time within 24 hours</p>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-900">Session Attendance</h4>
                      <span className="text-2xl font-bold text-purple-600">{metrics.sessionAttendance}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-purple-600 h-3 rounded-full"
                        style={{ width: `${metrics.sessionAttendance}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">No missed sessions so far</p>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-900">Milestone Completion</h4>
                      <span className="text-2xl font-bold text-amber-600">{metrics.milestoneCompletion}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-amber-600 h-3 rounded-full"
                        style={{ width: `${metrics.milestoneCompletion}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">3 of 5 major milestones completed on time</p>
                  </div>
                </div>

                <div className="mt-6 p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-3">
                    <BarChart3 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-blue-900 mb-2">Performance Summary</h4>
                      <p className="text-sm text-blue-800">
                        This mentorship is performing well above average. Both mentor and scholar are highly engaged,
                        with consistent communication and strong progress toward application goals. The match score
                        of {mentorship.matchScore}% indicates excellent compatibility.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
