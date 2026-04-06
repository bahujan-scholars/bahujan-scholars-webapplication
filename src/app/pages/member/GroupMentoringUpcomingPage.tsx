import { MemberLayout } from '@/app/components/MemberLayout';
import { Calendar, Clock, Users, Video, CheckCircle, X, FileText } from 'lucide-react';
import { useState } from 'react';

export default function GroupMentoringUpcomingPage() {
  const [selectedSession, setSelectedSession] = useState<any>(null);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [joinedSessions, setJoinedSessions] = useState<number[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const upcomingSessions = [
    {
      id: 1,
      title: 'Career Pathways in Academia',
      topic: 'Exploring different career options within and beyond academia',
      facilitator: 'Dr. Priya Sharma',
      facilitatorTitle: 'Professor of Sociology, Stanford University',
      date: '2026-01-29',
      time: '7:00 PM EST',
      duration: '90 min',
      participants: 18,
      maxParticipants: 25,
      agenda: [
        'Introduction to academic career paths',
        'Industry vs. Academia trade-offs',
        'Building your professional network',
        'Q&A Session'
      ]
    },
    {
      id: 2,
      title: 'GRE Preparation Tips',
      topic: 'Strategies for scoring high on the GRE exam',
      facilitator: 'Dr. Rajesh Kumar',
      facilitatorTitle: 'Assistant Professor, MIT',
      date: '2026-02-01',
      time: '6:30 PM EST',
      duration: '60 min',
      participants: 22,
      maxParticipants: 30,
      agenda: [
        'Understanding the GRE format',
        'Quantitative reasoning strategies',
        'Verbal reasoning tips',
        'Practice question walkthrough'
      ]
    },
    {
      id: 3,
      title: 'Navigating Imposter Syndrome',
      topic: 'Building confidence and resilience in graduate school',
      facilitator: 'Dr. Anjali Mehta',
      facilitatorTitle: 'Associate Professor, UC Berkeley',
      date: '2026-02-04',
      time: '5:00 PM EST',
      duration: '75 min',
      participants: 15,
      maxParticipants: 20,
      agenda: [
        'Understanding imposter syndrome',
        'Coping strategies and mindset shifts',
        'Community support systems',
        'Group discussion'
      ]
    },
    {
      id: 4,
      title: 'Funding Your Graduate Education',
      topic: 'Fellowships, assistantships, and financial planning',
      facilitator: 'Dr. Amit Patel',
      facilitatorTitle: 'Professor of Economics, Harvard University',
      date: '2026-02-07',
      time: '6:00 PM EST',
      duration: '90 min',
      participants: 25,
      maxParticipants: 25,
      agenda: [
        'Types of funding opportunities',
        'Fellowship application strategies',
        'Teaching and research assistantships',
        'Budgeting for grad school'
      ]
    }
  ];

  const handleJoin = (session: any) => {
    if (session.participants >= session.maxParticipants) return;
    setSelectedSession(session);
    setShowJoinModal(true);
  };

  const confirmJoin = () => {
    if (selectedSession) {
      setJoinedSessions([...joinedSessions, selectedSession.id]);
      setShowJoinModal(false);
      setToastMessage(`Successfully joined "${selectedSession.title}"`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      setSelectedSession(null);
    }
  };

  const handleViewAgenda = (session: any) => {
    setSelectedSession(session);
    setShowJoinModal(true);
  };

  return (
    <MemberLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Group Mentoring Sessions</h1>
          <p className="text-gray-600">
            Join open group sessions led by experienced mentors – no application required
          </p>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-5 mb-6">
          <div className="flex items-start gap-3">
            <Video className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-purple-900 mb-1">Open to All Community Members</h3>
              <p className="text-sm text-purple-700 leading-relaxed">
                These sessions are open to everyone. Simply join the session and participate in collective learning
                with peers and experienced mentors. All sessions are recorded and available in the Session Recordings library.
              </p>
            </div>
          </div>
        </div>

        {/* Sessions Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {upcomingSessions.map((session) => {
            const isFull = session.participants >= session.maxParticipants;
            const hasJoined = joinedSessions.includes(session.id);

            return (
              <div
                key={session.id}
                className={`bg-white rounded-xl border p-6 transition-shadow ${
                  hasJoined
                    ? 'border-purple-200 shadow-sm'
                    : 'border-gray-200 hover:shadow-md'
                }`}
              >
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{session.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{session.topic}</p>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-purple-600">
                        {session.facilitator.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{session.facilitator}</p>
                      <p className="text-xs text-gray-500">{session.facilitatorTitle}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>
                      {new Date(session.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{session.time} • {session.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span>
                      {isFull
                        ? 'Session Full'
                        : `${session.participants} joined • ${session.maxParticipants - session.participants} spots left`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Video className="w-4 h-4 text-gray-400" />
                    <span>Online via Zoom</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {hasJoined ? (
                    <>
                      <div className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg font-medium">
                        <CheckCircle className="w-4 h-4" />
                        Joined
                      </div>
                      <button
                        onClick={() => handleViewAgenda(session)}
                        className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-colors flex items-center gap-2"
                      >
                        <FileText className="w-4 h-4" />
                        Agenda
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleJoin(session)}
                        disabled={isFull}
                        className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isFull ? 'Session Full' : 'Join Session'}
                      </button>
                      <button
                        onClick={() => handleViewAgenda(session)}
                        className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-colors"
                        title="View Agenda"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Join/Agenda Modal */}
      {showJoinModal && selectedSession && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full">
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-5 rounded-t-xl">
              <h2 className="text-xl font-bold text-white mb-1">
                {joinedSessions.includes(selectedSession.id) ? 'Session Agenda' : 'Join Group Session'}
              </h2>
              <p className="text-sm text-purple-100">
                {joinedSessions.includes(selectedSession.id)
                  ? 'Review the session agenda'
                  : 'Confirm your participation'}
              </p>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{selectedSession.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{selectedSession.topic}</p>
              </div>

              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-purple-600">
                    {selectedSession.facilitator.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{selectedSession.facilitator}</p>
                  <p className="text-xs text-gray-500">{selectedSession.facilitatorTitle}</p>
                </div>
              </div>

              <div className="space-y-3 py-4 border-t border-b border-gray-200">
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {new Date(selectedSession.date).toLocaleDateString('en-US', {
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
                    <p className="font-medium text-gray-900">{selectedSession.time}</p>
                    <p className="text-xs text-gray-500">Duration: {selectedSession.duration}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Users className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {selectedSession.participants} participants joined
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-600" />
                  Session Agenda
                </h4>
                <ul className="space-y-2">
                  {selectedSession.agenda.map((item: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-purple-600 font-bold mt-0.5">{index + 1}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {!joinedSessions.includes(selectedSession.id) && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-purple-900 mb-1">What happens next?</p>
                      <ul className="text-xs text-purple-700 space-y-1">
                        <li>• You'll receive a confirmation email</li>
                        <li>• Zoom link will be sent 1 hour before the session</li>
                        <li>• Session will appear in your dashboard</li>
                        <li>• Recording will be available after the session</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-gray-50 px-6 py-4 rounded-b-xl flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  setShowJoinModal(false);
                  setSelectedSession(null);
                }}
                className="flex-1 px-4 py-2.5 border border-gray-300 hover:bg-gray-100 text-gray-700 rounded-lg font-medium transition-colors"
              >
                {joinedSessions.includes(selectedSession.id) ? 'Close' : 'Cancel'}
              </button>
              {!joinedSessions.includes(selectedSession.id) && (
                <button
                  onClick={confirmJoin}
                  className="flex-1 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors"
                >
                  Confirm Join
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 z-50 animate-slide-in-right">
          <div className="bg-purple-600 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5" />
            <p className="font-medium">{toastMessage}</p>
            <button
              onClick={() => setShowToast(false)}
              className="ml-2 p-1 hover:bg-purple-700 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </MemberLayout>
  );
}
