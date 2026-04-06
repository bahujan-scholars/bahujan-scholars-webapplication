import { MenteeLayout } from '@/app/components/MenteeLayout';
import { 
  Calendar, 
  Clock, 
  Video, 
  FileText, 
  Download,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Info,
  Users,
  User,
  Plus,
  BookOpen,
  Timer,
  CalendarPlus
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

type SessionType = 'all' | 'one-on-one' | 'group';
type PreparationStatus = 'complete' | 'required' | 'optional' | 'none';

interface Session {
  id: string;
  type: 'one-on-one' | 'group';
  title: string;
  mentorOrFacilitator: string;
  mentorRole?: string;
  date: string;
  time: string;
  timezone: string;
  duration: string;
  agenda: string;
  preparationStatus: PreparationStatus;
  preparationTasks?: string[];
  joinWindowMinutes?: number; // How many minutes before session join is allowed
  canReschedule: boolean;
  sessionNumber?: number;
  totalSessions?: number;
  attendees?: number;
}

export default function UpcomingSessionsPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<SessionType>('all');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [showAgendaModal, setShowAgendaModal] = useState(false);
  const [agendaSession, setAgendaSession] = useState<Session | null>(null);
  const [rescheduleReason, setRescheduleReason] = useState('');
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleTime, setRescheduleTime] = useState('');
  const [preparationCompleted, setPreparationCompleted] = useState<Set<string>>(new Set());

  // Update current time every minute for countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  // Mock data - upcoming sessions
  const upcomingSessions: Session[] = [
    {
      id: 'session-1',
      type: 'one-on-one',
      title: 'Research Proposal Review',
      mentorOrFacilitator: 'Dr. Priya Sharma',
      mentorRole: 'Associate Professor, MIT',
      date: '2026-01-27',
      time: '2:00 PM',
      timezone: 'EST',
      duration: '60 minutes',
      agenda: 'Review your research proposal draft, discuss methodology improvements, and identify potential research gaps. We\'ll also explore funding opportunities.',
      preparationStatus: 'required',
      preparationTasks: [
        'Upload research proposal draft (required)',
        'Prepare list of questions',
        'Review feedback from last session'
      ],
      joinWindowMinutes: 10,
      canReschedule: true,
      sessionNumber: 5,
      totalSessions: 12
    },
    {
      id: 'session-2',
      type: 'group',
      title: 'Writing a Compelling Statement of Purpose',
      mentorOrFacilitator: 'Dr. Amit Patel',
      mentorRole: 'Senior Advisor',
      date: '2026-01-29',
      time: '6:00 PM',
      timezone: 'EST',
      duration: '90 minutes',
      agenda: 'Join this interactive workshop to learn how to craft a compelling SOP. Topics include: structuring your narrative, highlighting research experience, and articulating your goals.',
      preparationStatus: 'optional',
      preparationTasks: [
        'Review sample SOPs (optional)',
        'Bring your SOP draft if available'
      ],
      joinWindowMinutes: 15,
      canReschedule: false,
      attendees: 28
    },
    {
      id: 'session-3',
      type: 'one-on-one',
      title: 'PhD Application Strategy',
      mentorOrFacilitator: 'Dr. Priya Sharma',
      mentorRole: 'Associate Professor, MIT',
      date: '2026-02-03',
      time: '2:00 PM',
      timezone: 'EST',
      duration: '60 minutes',
      agenda: 'Strategic discussion on PhD program selection, faculty identification, and application timeline planning.',
      preparationStatus: 'complete',
      preparationTasks: [
        'Research target universities (completed)',
        'Identify potential advisors (completed)'
      ],
      joinWindowMinutes: 10,
      canReschedule: true,
      sessionNumber: 6,
      totalSessions: 12
    },
    {
      id: 'session-4',
      type: 'group',
      title: 'Funding Opportunities for Graduate Students',
      mentorOrFacilitator: 'Dr. Meera Desai',
      mentorRole: 'Funding Specialist',
      date: '2026-02-05',
      time: '5:00 PM',
      timezone: 'EST',
      duration: '75 minutes',
      agenda: 'Explore scholarships, fellowships, and grants available for Bahujan students. Learn application strategies and tips from successful applicants.',
      preparationStatus: 'none',
      joinWindowMinutes: 15,
      canReschedule: false,
      attendees: 42
    },
    {
      id: 'session-5',
      type: 'one-on-one',
      title: 'CV & Resume Building',
      mentorOrFacilitator: 'Dr. Priya Sharma',
      mentorRole: 'Associate Professor, MIT',
      date: '2026-02-10',
      time: '2:00 PM',
      timezone: 'EST',
      duration: '60 minutes',
      agenda: 'Review and enhance your CV for graduate school applications. Focus on research experience, publications, and presenting your achievements effectively.',
      preparationStatus: 'required',
      preparationTasks: [
        'Upload current CV (required)',
        'List recent achievements to add'
      ],
      joinWindowMinutes: 10,
      canReschedule: true,
      sessionNumber: 7,
      totalSessions: 12
    }
  ];

  // Filter sessions
  const filteredSessions = upcomingSessions.filter(session => {
    if (activeFilter === 'all') return true;
    return session.type === activeFilter;
  });

  // Calculate if session can be joined (within time window)
  const canJoinSession = (session: Session): boolean => {
    const sessionDateTime = new Date(`${session.date}T${convertTo24Hour(session.time)}`);
    const minutesUntilSession = (sessionDateTime.getTime() - currentTime.getTime()) / (1000 * 60);
    const minutesAfterStart = (currentTime.getTime() - sessionDateTime.getTime()) / (1000 * 60);
    
    // Can join 10-15 minutes before and up to 15 minutes after start
    return minutesUntilSession <= (session.joinWindowMinutes || 10) && minutesAfterStart <= 15;
  };

  // Calculate countdown to session
  const getCountdown = (session: Session): string => {
    const sessionDateTime = new Date(`${session.date}T${convertTo24Hour(session.time)}`);
    const diff = sessionDateTime.getTime() - currentTime.getTime();
    
    if (diff < 0) return 'Starting soon';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `in ${days} day${days > 1 ? 's' : ''}`;
    if (hours > 0) return `in ${hours} hour${hours > 1 ? 's' : ''} ${minutes} min`;
    return `in ${minutes} minute${minutes > 1 ? 's' : ''}`;
  };

  // Convert 12-hour time to 24-hour format for Date parsing
  const convertTo24Hour = (time12h: string): string => {
    const [time, period] = time12h.split(' ');
    let [hours, minutes] = time.split(':');
    
    if (period === 'PM' && hours !== '12') {
      hours = String(Number(hours) + 12);
    }
    if (period === 'AM' && hours === '12') {
      hours = '00';
    }
    
    return `${hours.padStart(2, '0')}:${minutes || '00'}:00`;
  };

  // Check if preparation is blocking
  const isPreparationBlocking = (session: Session): boolean => {
    return session.preparationStatus === 'required' && !preparationCompleted.has(session.id);
  };

  // Handler Functions
  const handleJoinSession = (session: Session) => {
    if (!canJoinSession(session)) {
      alert('The join button will activate 10 minutes before the session starts.');
      return;
    }
    
    if (isPreparationBlocking(session)) {
      alert('Please complete required preparation tasks before joining.');
      return;
    }
    
    navigate('/meeting/join');
  };

  const handleReschedule = (session: Session) => {
    setSelectedSession(session);
    setShowRescheduleModal(true);
  };

  const submitReschedule = () => {
    if (!rescheduleReason.trim()) {
      alert('Please provide a reason for rescheduling');
      return;
    }
    if (!rescheduleDate || !rescheduleTime) {
      alert('Please select a new date and time');
      return;
    }
    
    alert(`Reschedule request sent to ${selectedSession?.mentorOrFacilitator}. You will receive confirmation within 24 hours.`);
    setShowRescheduleModal(false);
    setSelectedSession(null);
    setRescheduleReason('');
    setRescheduleDate('');
    setRescheduleTime('');
  };

  const handleViewAgenda = (session: Session) => {
    setAgendaSession(session);
    setShowAgendaModal(true);
  };

  const handleAddToCalendar = (session: Session) => {
    const sessionDate = new Date(`${session.date}T${convertTo24Hour(session.time)}`);
    const eventTitle = `${session.title} - ${session.mentorOrFacilitator}`;
    const details = session.agenda;
    
    // Create ICS file content
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:${sessionDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DURATION:PT${session.duration.split(' ')[0]}M
SUMMARY:${eventTitle}
DESCRIPTION:${details}
END:VEVENT
END:VCALENDAR`;
    
    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${session.title.replace(/\s+/g, '_')}.ics`;
    link.click();
    URL.revokeObjectURL(url);
    
    alert('Session added to calendar! Check your downloads.');
  };

  const handleMarkPreparationComplete = (sessionId: string) => {
    setPreparationCompleted(prev => new Set([...prev, sessionId]));
  };

  const handleRequestSession = () => {
    navigate('/mentee/my-mentor');
  };

  const handleBrowseGroupSessions = () => {
    navigate('/mentee/group-sessions/upcoming');
  };

  // Get preparation status styling
  const getPreparationStyle = (status: PreparationStatus) => {
    switch (status) {
      case 'complete':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-800',
          icon: CheckCircle,
          label: 'Preparation Complete'
        };
      case 'required':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          text: 'text-red-800',
          icon: AlertCircle,
          label: 'Action Required'
        };
      case 'optional':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-800',
          icon: Info,
          label: 'Optional Preparation'
        };
      default:
        return null;
    }
  };

  return (
    <MenteeLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Upcoming Sessions</h1>
          <p className="text-gray-600">
            View and prepare for your scheduled mentoring sessions
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeFilter === 'all'
                  ? 'bg-purple-900 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Sessions ({upcomingSessions.length})
            </button>
            <button
              onClick={() => setActiveFilter('one-on-one')}
              className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                activeFilter === 'one-on-one'
                  ? 'bg-purple-900 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <User className="w-4 h-4" />
              One-on-One ({upcomingSessions.filter(s => s.type === 'one-on-one').length})
            </button>
            <button
              onClick={() => setActiveFilter('group')}
              className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                activeFilter === 'group'
                  ? 'bg-purple-900 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Users className="w-4 h-4" />
              Group Sessions ({upcomingSessions.filter(s => s.type === 'group').length})
            </button>
          </div>
        </div>

        {/* Sessions List */}
        {filteredSessions.length > 0 ? (
          <div className="space-y-4">
            {filteredSessions.map((session) => {
              const isCompleted = preparationCompleted.has(session.id);
              
              // Override preparation status if user marked as complete
              const effectiveStatus = (session.preparationStatus === 'required' && isCompleted) 
                ? 'complete' 
                : session.preparationStatus;
              
              const preparationStyle = getPreparationStyle(effectiveStatus);
              const canJoin = canJoinSession(session);
              const countdown = getCountdown(session);
              const isBlocked = isPreparationBlocking(session);

              return (
                <div
                  key={session.id}
                  className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all"
                >
                  {/* Session Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {/* Session Type Badge */}
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          session.type === 'one-on-one'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {session.type === 'one-on-one' ? (
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              One-on-One
                            </span>
                          ) : (
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              Group Session
                            </span>
                          )}
                        </span>

                        {/* Session Number */}
                        {session.sessionNumber && (
                          <span className="text-xs text-gray-500 font-medium">
                            Session {session.sessionNumber}/{session.totalSessions}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {session.title}
                      </h3>
                      
                      <div className="flex items-center gap-2 text-gray-600">
                        <span className="font-medium">{session.mentorOrFacilitator}</span>
                        {session.mentorRole && (
                          <>
                            <span className="text-gray-400">•</span>
                            <span className="text-sm">{session.mentorRole}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Countdown Badge */}
                    <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-lg">
                      <Timer className="w-4 h-4 text-amber-700" />
                      <span className="text-sm font-semibold text-amber-900">{countdown}</span>
                    </div>
                  </div>

                  {/* Date and Time Info */}
                  <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>
                        {new Date(session.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{session.time} {session.timezone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">•</span>
                      <span>{session.duration}</span>
                    </div>
                    {session.attendees && (
                      <>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400">•</span>
                          <Users className="w-4 h-4 text-gray-400" />
                          <span>{session.attendees} attendees</span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Agenda Summary */}
                  <div className="mb-4">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {session.agenda}
                    </p>
                  </div>

                  {/* Preparation Status */}
                  {preparationStyle && (
                    <div className={`p-4 rounded-lg border mb-4 ${preparationStyle.bg} ${preparationStyle.border}`}>
                      <div className="flex items-start gap-3">
                        <preparationStyle.icon className={`w-5 h-5 mt-0.5 ${preparationStyle.text} flex-shrink-0`} />
                        <div className="flex-1">
                          <h4 className={`font-semibold mb-2 ${preparationStyle.text}`}>
                            {preparationStyle.label}
                          </h4>
                          {session.preparationTasks && (
                            <ul className="space-y-1">
                              {session.preparationTasks.map((task, idx) => (
                                <li key={idx} className={`text-sm ${preparationStyle.text} flex items-start gap-2`}>
                                  <span className="mt-1">•</span>
                                  <span>{task}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {session.preparationStatus === 'required' && !isCompleted && (
                            <button
                              onClick={() => handleMarkPreparationComplete(session.id)}
                              className="mt-3 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
                            >
                              Mark as Complete
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    {/* Primary: Join Session */}
                    <button
                      onClick={() => handleJoinSession(session)}
                      disabled={!canJoin || isBlocked}
                      className={`px-6 py-2.5 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                        canJoin && !isBlocked
                          ? 'bg-green-600 text-white hover:bg-green-700 shadow-md hover:shadow-lg'
                          : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <Video className="w-4 h-4" />
                      {canJoin ? 'Join Session' : 'Join (Not Available Yet)'}
                    </button>

                    {/* Secondary Actions */}
                    <button
                      onClick={() => handleViewAgenda(session)}
                      className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2"
                    >
                      <FileText className="w-4 h-4" />
                      View Agenda
                    </button>

                    <button
                      onClick={() => handleAddToCalendar(session)}
                      className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      Add to Calendar
                    </button>

                    {session.canReschedule && (
                      <button
                        onClick={() => handleReschedule(session)}
                        className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Reschedule
                      </button>
                    )}
                  </div>

                  {/* Join Window Info */}
                  {!canJoin && !isBlocked && (
                    <p className="mt-3 text-xs text-gray-500 flex items-center gap-2">
                      <Info className="w-3.5 h-3.5" />
                      Join button will activate {session.joinWindowMinutes} minutes before the session
                    </p>
                  )}

                  {/* Blocked Warning */}
                  {isBlocked && (
                    <p className="mt-3 text-xs text-red-600 flex items-center gap-2 font-medium">
                      <AlertCircle className="w-3.5 h-3.5" />
                      Complete required preparation to join this session
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {activeFilter === 'all' ? 'No Upcoming Sessions' : `No Upcoming ${activeFilter === 'one-on-one' ? 'One-on-One' : 'Group'} Sessions`}
              </h3>
              <p className="text-gray-600 mb-6">
                {activeFilter === 'one-on-one' 
                  ? 'Request a session with your mentor to continue your mentorship journey.'
                  : activeFilter === 'group'
                  ? 'Browse available group sessions and webinars to join the community learning.'
                  : 'Schedule your next mentoring session or join an upcoming group webinar.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={handleRequestSession}
                  className="px-6 py-3 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-semibold flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Request Session
                </button>
                <button
                  onClick={handleBrowseGroupSessions}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-5 h-5" />
                  Browse Group Sessions
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* RESCHEDULE MODAL */}
      {showRescheduleModal && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">Reschedule Session</h3>
            <p className="text-sm text-gray-600 mb-4">
              Request to reschedule: <span className="font-semibold">{selectedSession.title}</span>
            </p>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Preferred New Date <span className="text-red-600">*</span>
                </label>
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg p-3"
                  value={rescheduleDate}
                  onChange={(e) => setRescheduleDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Preferred Time <span className="text-red-600">*</span>
                </label>
                <input
                  type="time"
                  className="w-full border border-gray-300 rounded-lg p-3"
                  value={rescheduleTime}
                  onChange={(e) => setRescheduleTime(e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Reason for Rescheduling <span className="text-red-600">*</span>
                </label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm h-24"
                  placeholder="Please explain why you need to reschedule..."
                  value={rescheduleReason}
                  onChange={(e) => setRescheduleReason(e.target.value)}
                />
              </div>
            </div>

            <p className="text-xs text-gray-500 mb-4">
              Your mentor will be notified and will respond within 24 hours to confirm the new time.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowRescheduleModal(false);
                  setSelectedSession(null);
                  setRescheduleReason('');
                  setRescheduleDate('');
                  setRescheduleTime('');
                }}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={submitReschedule}
                className="flex-1 px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW AGENDA MODAL */}
      {showAgendaModal && agendaSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold mb-1">{agendaSession.title}</h3>
                <p className="text-sm text-gray-600">
                  with {agendaSession.mentorOrFacilitator}
                </p>
              </div>
              <button
                onClick={() => {
                  setShowAgendaModal(false);
                  setAgendaSession(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            {/* Session Details */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600 mb-1">Date</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(agendaSession.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Time</p>
                  <p className="font-semibold text-gray-900">
                    {agendaSession.time} {agendaSession.timezone}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Duration</p>
                  <p className="font-semibold text-gray-900">{agendaSession.duration}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Type</p>
                  <p className="font-semibold text-gray-900 capitalize">
                    {agendaSession.type === 'one-on-one' ? 'One-on-One' : 'Group Session'}
                  </p>
                </div>
              </div>
            </div>

            {/* Agenda */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-600" />
                Session Agenda
              </h4>
              <p className="text-gray-700 leading-relaxed">{agendaSession.agenda}</p>
            </div>

            {/* Preparation Tasks */}
            {agendaSession.preparationTasks && agendaSession.preparationTasks.length > 0 && (
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                  Preparation Tasks
                </h4>
                <ul className="space-y-2">
                  {agendaSession.preparationTasks.map((task, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              onClick={() => {
                setShowAgendaModal(false);
                setAgendaSession(null);
              }}
              className="w-full px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </MenteeLayout>
  );
}