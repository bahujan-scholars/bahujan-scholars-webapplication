import { MenteeLayout } from '@/app/components/MenteeLayout';
import { useAuth } from '@/app/contexts/AuthContext';
import { 
  User, 
  Video, 
  MessageSquare, 
  Calendar, 
  Clock, 
  Award,
  BookOpen,
  CheckCircle,
  AlertCircle,
  Download,
  Plus,
  FileText,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  ChevronRight,
  Flag,
  UserX,
  Info,
  ExternalLink
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function MyMentorPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Modal States
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [showRequestSessionModal, setShowRequestSessionModal] = useState(false);
  const [showSessionDetailsModal, setShowSessionDetailsModal] = useState(false);
  const [showReportIssueModal, setShowReportIssueModal] = useState(false);
  const [showChangeMentorModal, setShowChangeMentorModal] = useState(false);
  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState<number | null>(null);

  // Form States
  const [rescheduleReason, setRescheduleReason] = useState('');
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleTime, setRescheduleTime] = useState('');
  const [sessionRequestReason, setSessionRequestReason] = useState('');
  const [sessionRequestTopic, setSessionRequestTopic] = useState('');
  const [reportIssueCategory, setReportIssueCategory] = useState('');
  const [reportIssueDescription, setReportIssueDescription] = useState('');
  const [changeMentorReason, setChangeMentorReason] = useState('');

  // UI States
  const [reschedulePending, setReschedulePending] = useState(false);
  const [sessionRequestPending, setSessionRequestPending] = useState(false);
  const [reportIssuePending, setReportIssuePending] = useState(false);
  const [changeMentorPending, setChangeMentorPending] = useState(false);
  const [calendarAdded, setCalendarAdded] = useState(false);

  // Mock Mentor Data
  const mentor = {
    id: 1,
    name: 'Dr. Priya Sharma',
    title: 'Assistant Professor, Computer Science',
    institution: 'Massachusetts Institute of Technology (MIT)',
    location: 'Cambridge, MA, USA',
    photo: null,
    email: 'priya.sharma@mit.edu',
    expertise: ['PhD Applications', 'Computer Science', 'Statement of Purpose', 'Research Methods', 'Academic Writing'],
    bio: 'Dr. Priya Sharma is an Assistant Professor of Computer Science at MIT with over 8 years of experience mentoring Bahujan scholars. She completed her PhD at Stanford University and has successfully guided 25+ mentees through graduate school applications. Her research focuses on human-computer interaction and accessibility.',
    achievements: [
      'PhD from Stanford University (2018)',
      'Published 30+ peer-reviewed papers',
      '25+ mentees accepted to top programs',
      'NSF CAREER Award recipient'
    ],
    responseTime: '24 hours',
    availabilityDays: 'Monday, Wednesday, Friday',
    preferredTimes: '2:00 PM - 6:00 PM EST',
    communicationPreferences: 'Email for non-urgent matters, Messages for quick questions, Video calls for detailed discussions',
  };

  // Mentorship Status
  const mentorshipStatus = {
    type: 'One-to-One Mentoring',
    status: 'Active', // Active | Paused | Completed
    startDate: '2025-10-01',
    endDate: '2026-06-30',
    sessionsCompleted: 4,
    sessionsPending: 8,
    totalSessions: 12,
  };

  // Next Session
  const nextSession = {
    id: 1,
    date: '2026-01-27',
    time: '3:00 PM EST',
    duration: '60 minutes',
    topic: 'Application Essay Review',
    agenda: 'Review SOP feedback, discuss writing strategy, plan next steps',
    meetingLink: 'https://zoom.us/j/example123456',
    status: 'scheduled', // scheduled | completed | cancelled
    canJoin: false, // Enable 15 minutes before
    fullAgenda: [
      'Review Statement of Purpose feedback (15 mins)',
      'Discuss narrative structure and flow (20 mins)',
      'Identify areas for improvement (10 mins)',
      'Plan revision timeline (10 mins)',
      'Q&A and next steps (5 mins)'
    ]
  };

  // Session History
  const sessionHistory = [
    {
      id: 4,
      date: '2026-01-13',
      time: '3:00 PM EST',
      duration: '60 minutes',
      topic: 'Statement of Purpose Draft Discussion',
      status: 'completed',
      notes: 'Reviewed first draft. Key points: strengthen research motivation, add specific examples, clarify career goals.',
      actionItems: [
        'Revise opening paragraph',
        'Add research experience details',
        'Submit revised draft by Jan 20'
      ]
    },
    {
      id: 3,
      date: '2025-12-16',
      time: '4:00 PM EST',
      duration: '60 minutes',
      topic: 'Graduate Program Selection Strategy',
      status: 'completed',
      notes: 'Shortlisted 12 programs based on research fit and funding opportunities.',
      actionItems: [
        'Research faculty at shortlisted schools',
        'Prepare program-specific SOPs',
        'Contact potential advisors'
      ]
    },
    {
      id: 2,
      date: '2025-11-18',
      time: '3:00 PM EST',
      duration: '60 minutes',
      topic: 'Application Timeline Planning',
      status: 'completed',
      notes: 'Created comprehensive timeline for all application components.',
      actionItems: [
        'Request recommendation letters',
        'Prepare GRE scores',
        'Draft SOP outline'
      ]
    },
    {
      id: 1,
      date: '2025-10-21',
      time: '3:00 PM EST',
      duration: '60 minutes',
      topic: 'Introduction & Goal Setting',
      status: 'completed',
      notes: 'Discussed academic background, career goals, and mentorship expectations.',
      actionItems: [
        'Share CV and research interests',
        'Identify target schools',
        'Set monthly milestones'
      ]
    }
  ];

  // Mentor Guidelines
  const mentorGuidelines = {
    sessionScheduling: [
      'Sessions are scheduled weekly or bi-weekly based on your needs',
      'Minimum 48 hours notice required for rescheduling',
      'Cancel sessions at least 24 hours in advance',
      'Emergency rescheduling is handled case-by-case'
    ],
    communication: [
      'Mentor responds within 24 hours on weekdays',
      'Use messages for quick questions',
      'Use email for detailed inquiries or document sharing',
      'Video sessions are for structured discussions'
    ],
    expectations: [
      'Come prepared with specific questions or topics',
      'Complete action items between sessions',
      'Share progress updates regularly',
      'Provide feedback on mentorship experience'
    ],
    boundaries: [
      'Mentorship is focused on academic and career guidance',
      'Sessions are scheduled during mentor availability',
      'Respect mentor\'s time and expertise',
      'Professional communication at all times'
    ]
  };

  // Handler Functions
  const handleJoinMeeting = () => {
    navigate('/meeting/join');
  };

  const handleReschedule = () => {
    if (!rescheduleReason.trim()) {
      alert('Please provide a reason for rescheduling');
      return;
    }
    if (!rescheduleDate || !rescheduleTime) {
      alert('Please select a new date and time');
      return;
    }
    setReschedulePending(true);
    setShowRescheduleModal(false);
    setRescheduleReason('');
    setRescheduleDate('');
    setRescheduleTime('');
    alert(`Reschedule request sent to ${mentor.name}. Your mentor will respond within 24 hours.`);
  };

  const handleRequestExtraSession = () => {
    if (!sessionRequestReason.trim()) {
      alert('Please provide a reason for the extra session request');
      return;
    }
    if (!sessionRequestTopic.trim()) {
      alert('Please specify the topic for discussion');
      return;
    }
    setSessionRequestPending(true);
    setShowRequestSessionModal(false);
    setSessionRequestReason('');
    setSessionRequestTopic('');
    alert(`Extra session request sent to ${mentor.name}. You will be notified once approved.`);
  };

  const handleReportIssue = () => {
    if (!reportIssueCategory) {
      alert('Please select an issue category');
      return;
    }
    if (!reportIssueDescription.trim()) {
      alert('Please describe the issue in detail');
      return;
    }
    setReportIssuePending(true);
    setShowReportIssueModal(false);
    setReportIssueCategory('');
    setReportIssueDescription('');
    alert('Your issue has been reported to the admin team. They will review and contact you within 48 hours.');
  };

  const handleRequestMentorChange = () => {
    if (!changeMentorReason.trim()) {
      alert('Please provide a detailed reason for requesting a mentor change');
      return;
    }
    setChangeMentorPending(true);
    setShowChangeMentorModal(false);
    setChangeMentorReason('');
    alert('Mentor change request submitted for admin review. The team will contact you within 5 business days to discuss next steps.');
  };

  const handleAddToCalendar = () => {
    const event = {
      title: nextSession.topic,
      start: new Date('2026-01-27T15:00:00'),
      end: new Date('2026-01-27T16:00:00'),
      description: nextSession.agenda,
      location: nextSession.meetingLink
    };
    
    const formatDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };
    
    const icsContent = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Bahujan Scholars//Mentoring Session//EN\nBEGIN:VEVENT\nUID:${Date.now()}@bahujanscholars.org\nDTSTAMP:${formatDate(new Date())}\nDTSTART:${formatDate(event.start)}\nDTEND:${formatDate(event.end)}\nSUMMARY:${event.title}\nDESCRIPTION:${event.description}\nLOCATION:${event.location}\nSTATUS:CONFIRMED\nEND:VEVENT\nEND:VCALENDAR`;
    
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = 'mentoring-session.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setCalendarAdded(true);
    setTimeout(() => setCalendarAdded(false), 3000);
  };

  const handleViewSessionDetails = (sessionId: number) => {
    setSelectedSession(sessionId);
    setShowSessionDetailsModal(true);
  };

  const getSessionById = (id: number) => {
    return sessionHistory.find(s => s.id === id);
  };

  // Calculate mentorship progress
  const mentorshipProgress = Math.round((mentorshipStatus.sessionsCompleted / mentorshipStatus.totalSessions) * 100);
  
  // Calculate days since start
  const daysSinceStart = Math.floor((new Date().getTime() - new Date(mentorshipStatus.startDate).getTime()) / (1000 * 60 * 60 * 24));

  return (
    <MenteeLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">My Mentor</h1>
          <p className="text-gray-600">
            Learn more about your mentor and manage your mentorship relationship.
          </p>
        </div>

        {/* Top Grid: Mentor Profile + Status */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* MENTOR PROFILE CARD */}
          <div className="lg:col-span-2 bg-white rounded-xl border-2 border-purple-200 shadow-sm p-6">
            <div className="flex items-start gap-5 mb-6">
              <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-12 h-12 text-purple-900" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{mentor.name}</h2>
                <div className="flex items-center gap-2 text-gray-700 mb-1">
                  <Briefcase className="w-4 h-4" />
                  <p className="font-medium">{mentor.title}</p>
                </div>
                <div className="flex items-center gap-2 text-gray-600 mb-1">
                  <GraduationCap className="w-4 h-4" />
                  <p>{mentor.institution}</p>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <p>{mentor.location}</p>
                </div>
              </div>
            </div>

            {/* Expertise Tags */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Areas of Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {mentor.expertise.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-purple-100 text-purple-900 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">About</h3>
              <p className="text-gray-700 leading-relaxed">{mentor.bio}</p>
            </div>

            {/* Achievements */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Key Achievements</h3>
              <ul className="space-y-2">
                {mentor.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <Award className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="pt-6 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Contact Information</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-700">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <a href={`mailto:${mentor.email}`} className="hover:text-purple-900 hover:underline">
                    {mentor.email}
                  </a>
                </div>
                <div className="flex items-start gap-2 text-gray-700">
                  <Clock className="w-4 h-4 text-gray-500 mt-0.5" />
                  <div>
                    <p className="text-sm">
                      <span className="font-medium">Response Time:</span> Within {mentor.responseTime}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Available:</span> {mentor.availabilityDays}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Preferred Times:</span> {mentor.preferredTimes}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MENTORSHIP STATUS PANEL */}
          <div className="space-y-6">
            {/* Status Card */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Mentorship Status
              </h3>

              {/* Status Badge */}
              <div className="mb-4">
                <span className={`inline-block px-3 py-1.5 rounded-full text-sm font-bold ${
                  mentorshipStatus.status === 'Active' 
                    ? 'bg-green-100 text-green-800'
                    : mentorshipStatus.status === 'Paused'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {mentorshipStatus.status}
                </span>
              </div>

              {/* Type */}
              <div className="mb-4 p-3 bg-purple-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Program Type</p>
                <p className="font-semibold text-gray-900">{mentorshipStatus.type}</p>
              </div>

              {/* Timeline */}
              <div className="space-y-3 mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Start Date</p>
                  <p className="font-medium text-gray-900">
                    {new Date(mentorshipStatus.startDate).toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{daysSinceStart} days ago</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Expected End Date</p>
                  <p className="font-medium text-gray-900">
                    {new Date(mentorshipStatus.endDate).toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </p>
                </div>
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-900">Session Progress</p>
                  <p className="text-sm font-bold text-purple-900">{mentorshipStatus.sessionsCompleted} / {mentorshipStatus.totalSessions}</p>
                </div>
                <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
                  <div 
                    className="bg-purple-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${mentorshipProgress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-600 mt-1">{mentorshipStatus.sessionsPending} sessions remaining</p>
              </div>

              {/* Quick Actions */}
              <button
                onClick={() => setShowGuidelinesModal(true)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                <Info className="w-4 h-4" />
                View Guidelines
              </button>
            </div>

            {/* Quick Communication */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button
                  onClick={() => navigate('/mentee/messages/mentor')}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors text-sm font-medium"
                >
                  <MessageSquare className="w-4 h-4" />
                  Message Mentor
                </button>
                <button
                  onClick={() => setShowRequestSessionModal(true)}
                  className="w-full flex items-center gap-3 px-4 py-3 border-2 border-purple-900 text-purple-900 rounded-lg hover:bg-purple-50 transition-colors text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Request Extra Session
                </button>
                <button
                  onClick={() => navigate('/mentee/progress-tracker')}
                  className="w-full flex items-center gap-3 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                >
                  <BookOpen className="w-4 h-4" />
                  View Progress Tracker
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* NEXT SESSION CARD */}
        <div className="mb-8 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border-2 border-amber-300 shadow-sm p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-xl font-bold text-gray-900">Next Scheduled Session</h2>
                {reschedulePending && (
                  <span className="px-2 py-1 bg-yellow-200 text-yellow-900 text-xs font-bold rounded">
                    RESCHEDULE PENDING
                  </span>
                )}
              </div>
              <p className="text-gray-700">
                {new Date(nextSession.date).toLocaleDateString('en-US', { 
                  weekday: 'long',
                  month: 'long', 
                  day: 'numeric',
                  year: 'numeric'
                })} at {nextSession.time}
              </p>
            </div>
            <span className="px-3 py-1.5 bg-amber-200 text-amber-900 text-xs font-bold rounded-full">
              UPCOMING
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gray-600 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Duration</p>
                  <p className="text-sm text-gray-700">{nextSession.duration}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-gray-600 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Topic</p>
                  <p className="text-sm text-gray-700">{nextSession.topic}</p>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-gray-600 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-1">Agenda</p>
                <p className="text-sm text-gray-700">{nextSession.agenda}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleJoinMeeting}
              disabled={!nextSession.canJoin}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                nextSession.canJoin
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Video className="w-5 h-5" />
              {nextSession.canJoin ? 'Join Meeting' : 'Join Meeting (Available 15 min before)'}
            </button>
            <button
              onClick={() => setShowRescheduleModal(true)}
              disabled={reschedulePending}
              className="flex items-center gap-2 px-6 py-3 border-2 border-amber-700 text-amber-900 rounded-lg hover:bg-amber-100 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Calendar className="w-5 h-5" />
              Reschedule
            </button>
            <button
              onClick={handleAddToCalendar}
              className="flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-white transition-colors font-medium"
            >
              <Download className="w-5 h-5" />
              {calendarAdded ? 'Added to Calendar ✓' : 'Add to Calendar'}
            </button>
            <button
              onClick={() => handleViewSessionDetails(nextSession.id)}
              className="flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-white transition-colors font-medium"
            >
              View Full Agenda
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* SESSION HISTORY */}
        <div className="mb-8 bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-5 flex items-center gap-2">
            <Clock className="w-6 h-6 text-blue-900" />
            Session History
          </h2>

          <div className="space-y-4">
            {sessionHistory.map((session) => (
              <div
                key={session.id}
                className="p-5 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{session.topic}</h3>
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-bold rounded">
                        COMPLETED
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(session.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {session.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <Video className="w-4 h-4" />
                        {session.duration}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleViewSessionDetails(session.id)}
                    className="flex items-center gap-2 px-4 py-2 text-purple-900 hover:bg-purple-50 rounded-lg transition-colors text-sm font-medium"
                  >
                    View Details
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Session Notes */}
                {session.notes && (
                  <div className="mb-3 p-3 bg-blue-50 rounded border border-blue-200">
                    <p className="text-sm font-semibold text-gray-900 mb-1">Session Notes</p>
                    <p className="text-sm text-gray-700">{session.notes}</p>
                  </div>
                )}

                {/* Action Items */}
                {session.actionItems && session.actionItems.length > 0 && (
                  <div className="p-3 bg-purple-50 rounded border border-purple-200">
                    <p className="text-sm font-semibold text-gray-900 mb-2">Action Items</p>
                    <ul className="space-y-1">
                      {session.actionItems.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* SUPPORT & ESCALATION */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-900">Need Help?</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <button
              onClick={() => setShowReportIssueModal(true)}
              className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all text-left"
            >
              <Flag className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Report an Issue</h3>
                <p className="text-sm text-gray-600">
                  Report concerns about your mentorship experience
                </p>
              </div>
            </button>

            <button
              onClick={() => setShowChangeMentorModal(true)}
              className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all text-left"
            >
              <UserX className="w-5 h-5 text-orange-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Request Mentor Change</h3>
                <p className="text-sm text-gray-600">
                  Submit a request for admin review
                </p>
              </div>
            </button>
          </div>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-700">
              <strong>Note:</strong> All requests are reviewed by the admin team. Mentor changes require a valid reason and will be handled on a case-by-case basis to ensure the best match for your goals.
            </p>
          </div>
        </div>
      </div>

      {/* RESCHEDULE MODAL */}
      {showRescheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">Reschedule Session</h3>
            <p className="text-sm text-gray-600 mb-4">
              Request to reschedule your upcoming session. Your mentor will review and respond within 24 hours.
            </p>
            <div className="space-y-4 mb-4">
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
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Preferred New Date <span className="text-red-600">*</span>
                </label>
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                  value={rescheduleDate}
                  onChange={(e) => setRescheduleDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Preferred New Time <span className="text-red-600">*</span>
                </label>
                <input
                  type="time"
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                  value={rescheduleTime}
                  onChange={(e) => setRescheduleTime(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowRescheduleModal(false)}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleReschedule}
                className="flex-1 px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REQUEST EXTRA SESSION MODAL */}
      {showRequestSessionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">Request Extra Session</h3>
            <p className="text-sm text-gray-600 mb-4">
              Request an additional one-on-one session with your mentor. Your mentor will review and approve if capacity allows.
            </p>
            <div className="space-y-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Session Topic <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                  placeholder="e.g., CV Review, Research Statement Discussion"
                  value={sessionRequestTopic}
                  onChange={(e) => setSessionRequestTopic(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Reason for Request <span className="text-red-600">*</span>
                </label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm h-32"
                  placeholder="Explain why you need an extra session and what you hope to achieve..."
                  value={sessionRequestReason}
                  onChange={(e) => setSessionRequestReason(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowRequestSessionModal(false)}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleRequestExtraSession}
                className="flex-1 px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SESSION DETAILS MODAL */}
      {showSessionDetailsModal && selectedSession !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">Session Details</h3>
            {(() => {
              const session = getSessionById(selectedSession);
              if (!session) return null;
              
              return (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">{session.topic}</h4>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(session.date).toLocaleDateString('en-US', { 
                          month: 'long', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {session.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <Video className="w-4 h-4" />
                        {session.duration}
                      </div>
                    </div>
                  </div>

                  {session.notes && (
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        Session Notes
                      </h4>
                      <p className="text-sm text-gray-700">{session.notes}</p>
                    </div>
                  )}

                  {session.actionItems && session.actionItems.length > 0 && (
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Action Items
                      </h4>
                      <ul className="space-y-2">
                        {session.actionItems.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                            <CheckCircle className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedSession === nextSession.id && nextSession.fullAgenda && (
                    <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        Full Agenda
                      </h4>
                      <ul className="space-y-2">
                        {nextSession.fullAgenda.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                            <span className="text-purple-600 font-bold">{index + 1}.</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })()}
            <div className="mt-6">
              <button
                onClick={() => setShowSessionDetailsModal(false)}
                className="w-full px-4 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REPORT ISSUE MODAL */}
      {showReportIssueModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Flag className="w-5 h-5 text-red-600" />
              Report an Issue
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Your report will be reviewed by the admin team confidentially. We take all concerns seriously.
            </p>
            <div className="space-y-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Issue Category <span className="text-red-600">*</span>
                </label>
                <select
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                  value={reportIssueCategory}
                  onChange={(e) => setReportIssueCategory(e.target.value)}
                >
                  <option value="">Select a category</option>
                  <option value="communication">Communication Issues</option>
                  <option value="availability">Availability/Scheduling Conflicts</option>
                  <option value="guidance">Lack of Guidance or Support</option>
                  <option value="unprofessional">Unprofessional Behavior</option>
                  <option value="mismatch">Poor Mentor-Mentee Match</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Describe the Issue <span className="text-red-600">*</span>
                </label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm h-32"
                  placeholder="Please provide details about the issue you're experiencing..."
                  value={reportIssueDescription}
                  onChange={(e) => setReportIssueDescription(e.target.value)}
                />
              </div>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200 mb-4">
              <p className="text-xs text-gray-700">
                All reports are handled confidentially. The admin team will review your concern and contact you within 48 hours.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowReportIssueModal(false)}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleReportIssue}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REQUEST MENTOR CHANGE MODAL */}
      {showChangeMentorModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <UserX className="w-5 h-5 text-orange-600" />
              Request Mentor Change
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Requesting a mentor change is a significant decision. Please provide detailed reasons so the admin team can find the best solution.
            </p>
            <div className="space-y-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Reason for Change Request <span className="text-red-600">*</span>
                </label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm h-40"
                  placeholder="Please explain in detail why you're requesting a mentor change. Include specific concerns, what support you need, and what you're looking for in a mentor..."
                  value={changeMentorReason}
                  onChange={(e) => setChangeMentorReason(e.target.value)}
                />
              </div>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg border border-orange-200 mb-4">
              <p className="text-xs text-gray-700">
                <strong>Important:</strong> Mentor change requests are reviewed carefully by the admin team. They will contact you within 5 business days to discuss your concerns and explore solutions, which may include mediation or reassignment.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowChangeMentorModal(false)}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleRequestMentorChange}
                className="flex-1 px-4 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MENTOR GUIDELINES MODAL */}
      {showGuidelinesModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-600" />
              Mentorship Guidelines
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Please review these guidelines to ensure a productive mentorship experience.
            </p>

            <div className="space-y-6">
              {/* Session Scheduling */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-purple-600" />
                  Session Scheduling
                </h4>
                <ul className="space-y-2 ml-6">
                  {mentorGuidelines.sessionScheduling.map((item, index) => (
                    <li key={index} className="text-sm text-gray-700 list-disc">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Communication */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-purple-600" />
                  Communication
                </h4>
                <ul className="space-y-2 ml-6">
                  {mentorGuidelines.communication.map((item, index) => (
                    <li key={index} className="text-sm text-gray-700 list-disc">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Expectations */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600" />
                  Your Responsibilities
                </h4>
                <ul className="space-y-2 ml-6">
                  {mentorGuidelines.expectations.map((item, index) => (
                    <li key={index} className="text-sm text-gray-700 list-disc">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Boundaries */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-purple-600" />
                  Professional Boundaries
                </h4>
                <ul className="space-y-2 ml-6">
                  {mentorGuidelines.boundaries.map((item, index) => (
                    <li key={index} className="text-sm text-gray-700 list-disc">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => setShowGuidelinesModal(false)}
                className="w-full px-4 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </MenteeLayout>
  );
}
