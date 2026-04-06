import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar,
  Clock,
  Video,
  User,
  FileText,
  Edit,
  ExternalLink,
  AlertCircle,
  ChevronRight,
  Download,
  MessageSquare
} from 'lucide-react';

type SessionType = 'application-review' | 'research-discussion' | 'career-planning' | 'check-in' | 'feedback-session';

interface Session {
  id: string;
  scholarId: string;
  scholarName: string;
  scholarAvatar: string;
  academicStage: string;
  date: string;
  time: string;
  duration: number; // in minutes
  sessionType: SessionType;
  agendaPreview: string;
  meetingLink: string;
  preparationNotes: string;
  scholarContext: {
    lastSessionDate: string;
    lastSessionTopic: string;
    currentGoal: string;
    recentProgress: string;
  };
  isWithin24Hours: boolean;
}

export default function UpcomingSessionsPage() {
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);

  // Mock sessions data
  const sessions: Session[] = [
    {
      id: '1',
      scholarId: '4',
      scholarName: 'Vikram Patel',
      scholarAvatar: 'VP',
      academicStage: 'UG',
      date: '2026-01-26',
      time: '3:00 PM EST',
      duration: 60,
      sessionType: 'application-review',
      agendaPreview: 'Review statement of purpose draft and discuss graduate program selection strategy',
      meetingLink: '/meeting/join?session=1',
      preparationNotes: 'Vikram has shared his SOP draft. Please review before the session.',
      scholarContext: {
        lastSessionDate: '2026-01-12',
        lastSessionTopic: 'Graduate school research and GRE preparation',
        currentGoal: 'Research graduate programs and prepare application materials',
        recentProgress: 'Completed GRE with score of 325. Identified 8 target programs.'
      },
      isWithin24Hours: true
    },
    {
      id: '2',
      scholarId: '2',
      scholarName: 'Priya Sharma',
      scholarAvatar: 'PS',
      academicStage: 'Masters',
      date: '2026-01-25',
      time: '4:00 PM EST',
      duration: 45,
      sessionType: 'check-in',
      agendaPreview: 'Monthly check-in on PhD application progress and fellowship opportunities',
      meetingLink: '/meeting/join?session=2',
      preparationNotes: 'Priya mentioned she has questions about NSF GRFP application.',
      scholarContext: {
        lastSessionDate: '2025-12-20',
        lastSessionTopic: 'PhD program research and faculty outreach',
        currentGoal: 'Prepare PhD applications for Fall 2027 admission cycle',
        recentProgress: 'Contacted 5 potential advisors. Received 2 positive responses.'
      },
      isWithin24Hours: true
    },
    {
      id: '3',
      scholarId: '1',
      scholarName: 'Rajesh Kumar',
      scholarAvatar: 'RK',
      academicStage: 'PhD',
      date: '2026-01-27',
      time: '2:00 PM EST',
      duration: 60,
      sessionType: 'research-discussion',
      agendaPreview: 'Discuss dissertation proposal revisions and methodology refinement',
      meetingLink: '/meeting/join?session=3',
      preparationNotes: 'Review the updated proposal (v3) shared via messages.',
      scholarContext: {
        lastSessionDate: '2026-01-13',
        lastSessionTopic: 'Dissertation proposal feedback and literature review',
        currentGoal: 'Complete dissertation proposal and identify committee members',
        recentProgress: 'Revised methodology section. Identified 3 potential committee members.'
      },
      isWithin24Hours: false
    },
    {
      id: '4',
      scholarId: '3',
      scholarName: 'Anita Desai',
      scholarAvatar: 'AD',
      academicStage: 'PhD',
      date: '2026-01-28',
      time: '1:00 PM EST',
      duration: 60,
      sessionType: 'feedback-session',
      agendaPreview: 'Provide feedback on IRB application and discuss research timeline concerns',
      meetingLink: '/meeting/join?session=4',
      preparationNotes: 'Anita is behind schedule. This is a critical check-in session.',
      scholarContext: {
        lastSessionDate: '2026-01-07',
        lastSessionTopic: 'Research methodology and IRB requirements',
        currentGoal: 'Revise research methodology and submit IRB approval',
        recentProgress: 'Limited progress. Has not submitted IRB yet. Needs support.'
      },
      isWithin24Hours: false
    },
    {
      id: '5',
      scholarId: '5',
      scholarName: 'Meera Singh',
      scholarAvatar: 'MS',
      academicStage: 'Masters',
      date: '2026-01-29',
      time: '5:00 PM EST',
      duration: 45,
      sessionType: 'career-planning',
      agendaPreview: 'Explore post-graduation career paths and discuss industry vs. academic options',
      meetingLink: '/meeting/join?session=5',
      preparationNotes: 'Meera is considering both PhD and industry positions.',
      scholarContext: {
        lastSessionDate: '2026-01-15',
        lastSessionTopic: 'Thesis proposal and timeline planning',
        currentGoal: 'Complete thesis proposal and begin literature review',
        recentProgress: 'Thesis proposal approved. Starting lit review next week.'
      },
      isWithin24Hours: false
    }
  ];

  const upcomingIn24Hours = sessions.filter(s => s.isWithin24Hours).length;

  const getSessionTypeStyles = (type: SessionType) => {
    switch (type) {
      case 'application-review':
        return { color: 'bg-purple-100 text-purple-800', label: 'Application Review' };
      case 'research-discussion':
        return { color: 'bg-blue-100 text-blue-800', label: 'Research Discussion' };
      case 'career-planning':
        return { color: 'bg-green-100 text-green-800', label: 'Career Planning' };
      case 'check-in':
        return { color: 'bg-yellow-100 text-yellow-800', label: 'Check-In' };
      case 'feedback-session':
        return { color: 'bg-red-100 text-red-800', label: 'Feedback Session' };
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { 
        weekday: 'long',
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const getDaysUntil = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Upcoming Sessions</h1>
              <p className="text-gray-600">Your scheduled one-to-one mentorship sessions</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">{sessions.length}</div>
              <div className="text-sm text-gray-600">Sessions Scheduled</div>
            </div>
          </div>
        </div>

        {/* Alert for sessions within 24 hours */}
        {upcomingIn24Hours > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-yellow-900">
                You have {upcomingIn24Hours} session{upcomingIn24Hours > 1 ? 's' : ''} scheduled within the next 24 hours
              </p>
              <p className="text-xs text-yellow-700 mt-1">
                Please review scholar context and preparation notes before each session
              </p>
            </div>
          </div>
        )}

        {/* Sessions List */}
        <div className="space-y-4">
          {sessions.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 font-medium mb-2">No upcoming sessions</p>
              <p className="text-sm text-gray-500 mb-4">Schedule a session with your scholars to get started</p>
              <Link
                to="/mentor/scholars"
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                View My Scholars
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            sessions.map((session) => {
              const sessionTypeStyles = getSessionTypeStyles(session.sessionType);
              const daysUntil = getDaysUntil(session.date);

              return (
                <div
                  key={session.id}
                  className={`bg-white rounded-xl border-2 transition-all hover:shadow-md ${
                    session.isWithin24Hours ? 'border-yellow-300 bg-yellow-50/30' : 'border-gray-200'
                  }`}
                >
                  <div className="p-6">
                    <div className="flex items-start gap-6">
                      {/* Date Badge */}
                      <div className="flex-shrink-0 text-center">
                        <div className={`w-20 h-20 rounded-xl flex flex-col items-center justify-center ${
                          session.isWithin24Hours ? 'bg-yellow-100 border-2 border-yellow-300' : 'bg-blue-50 border-2 border-blue-200'
                        }`}>
                          <div className={`text-2xl font-bold ${
                            session.isWithin24Hours ? 'text-yellow-900' : 'text-blue-600'
                          }`}>
                            {new Date(session.date).getDate()}
                          </div>
                          <div className={`text-xs font-medium ${
                            session.isWithin24Hours ? 'text-yellow-700' : 'text-blue-600'
                          }`}>
                            {new Date(session.date).toLocaleDateString('en-US', { month: 'short' })}
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-gray-600">
                          {daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `In ${daysUntil} days`}
                        </div>
                      </div>

                      {/* Main Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">{session.scholarName}</h3>
                              <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full font-medium">
                                {session.academicStage}
                              </span>
                              <span className={`text-xs px-2 py-1 rounded-full font-medium ${sessionTypeStyles.color}`}>
                                {sessionTypeStyles.label}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {session.time}
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {formatDate(session.date)}
                              </div>
                              <div className="text-gray-500">
                                {session.duration} minutes
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Agenda */}
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                          <div className="flex items-start gap-2 mb-2">
                            <FileText className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-xs font-medium text-gray-700 mb-1">Agenda</p>
                              <p className="text-sm text-gray-900">{session.agendaPreview}</p>
                            </div>
                          </div>
                        </div>

                        {/* Preparation Notes */}
                        {session.preparationNotes && (
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                            <p className="text-xs font-medium text-blue-900 mb-1">📝 Preparation Notes</p>
                            <p className="text-sm text-blue-800">{session.preparationNotes}</p>
                          </div>
                        )}

                        {/* Actions */}
                        <div className="flex items-center gap-3">
                          <Link
                            to={session.meetingLink}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                          >
                            <Video className="w-4 h-4" />
                            Join Session
                          </Link>
                          <button
                            onClick={() => setShowRescheduleModal(true)}
                            className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                          >
                            <Edit className="w-4 h-4" />
                            Reschedule
                          </button>
                          <button
                            onClick={() => setSelectedSession(session)}
                            className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                          >
                            <User className="w-4 h-4" />
                            Scholar Context
                          </button>
                          <Link
                            to={`/mentor/messages/scholars?scholar=${session.scholarId}`}
                            className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                          >
                            <MessageSquare className="w-4 h-4" />
                            Message
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Scholar Context Modal */}
      {selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedSession.scholarName}</h2>
                  <p className="text-sm text-gray-600">Scholar Context & Recent Activity</p>
                </div>
                <button
                  onClick={() => setSelectedSession(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ExternalLink className="w-5 h-5 text-gray-600 rotate-45" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              <div>
                <p className="text-xs font-medium text-gray-700 mb-2">Current Goal</p>
                <p className="text-sm text-gray-900 bg-blue-50 border border-blue-200 rounded-lg p-3">
                  {selectedSession.scholarContext.currentGoal}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-700 mb-2">Recent Progress</p>
                <p className="text-sm text-gray-900 bg-green-50 border border-green-200 rounded-lg p-3">
                  {selectedSession.scholarContext.recentProgress}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-700 mb-2">Last Session</p>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                  <p className="text-sm text-gray-900 mb-1">
                    <span className="font-medium">Date:</span> {new Date(selectedSession.scholarContext.lastSessionDate).toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Topic:</span> {selectedSession.scholarContext.lastSessionTopic}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 bg-gray-50 flex gap-3">
              <Link
                to={`/mentor/scholars/${selectedSession.scholarId}/profile`}
                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors text-center"
              >
                View Full Profile
              </Link>
              <button
                onClick={() => setSelectedSession(null)}
                className="flex-1 px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </MentorLayout>
  );
}
