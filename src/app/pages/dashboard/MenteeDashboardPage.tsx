import { MenteeLayout } from '@/app/components/MenteeLayout';
import { useAuth } from '@/app/contexts/AuthContext';
import { MessageSquare, Calendar, TrendingUp, Award, Bell, ChevronRight, Clock, CheckCircle, BookOpen, User, Video, FileText, AlertCircle, ExternalLink, Plus, Download, Sparkles, Upload, X, Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

/**
 * MENTEE DASHBOARD
 * Purpose: Action-oriented one-on-one mentoring dashboard
 * Scope: Help mentee understand what to do next
 */
export default function MenteeDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // Modal States
  const [showRequestSessionModal, setShowRequestSessionModal] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showViewAgendaModal, setShowViewAgendaModal] = useState(false);
  const [showMilestoneDetailModal, setShowMilestoneDetailModal] = useState(false);
  const [selectedMilestone, setSelectedMilestone] = useState<number | null>(null);
  
  // Form States
  const [sessionRequestReason, setSessionRequestReason] = useState('');
  const [rescheduleReason, setRescheduleReason] = useState('');
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleTime, setRescheduleTime] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadNotes, setUploadNotes] = useState('');
  const [uploadDescription, setUploadDescription] = useState('');
  
  // UI States
  const [sessionJoined, setSessionJoined] = useState(false);
  const [sessionRequestPending, setSessionRequestPending] = useState(false);
  const [reschedulePending, setReschedulePending] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [calendarAdded, setCalendarAdded] = useState(false);
  const [milestoneSubmitted, setMilestoneSubmitted] = useState(false);
  const [showJoinedTooltip, setShowJoinedTooltip] = useState(false);
  
  // Progress State
  const [progressData, setProgressData] = useState({
    overallProgress: 68,
    currentMilestone: 'Draft Statement of Purpose',
    milestones: [
      { 
        id: 1,
        title: 'Research Graduate Programs', 
        completed: true,
        date: 'Completed Dec 15, 2025',
        notes: '12 programs shortlisted',
        uploads: 2,
        files: ['Programs_List.pdf', 'Research_Notes.docx']
      },
      { 
        id: 2,
        title: 'Draft Statement of Purpose', 
        completed: false,
        date: 'In Progress',
        notes: 'First draft submitted for review',
        uploads: 1,
        current: true,
        files: ['SOP_Draft_v1.pdf']
      },
      { 
        id: 3,
        title: 'Request Recommendation Letters', 
        completed: false,
        date: 'Not Started',
        notes: null,
        uploads: 0,
        files: []
      },
      { 
        id: 4,
        title: 'Finalize Applications', 
        completed: false,
        date: 'Not Started',
        notes: null,
        uploads: 0,
        files: []
      },
    ]
  });

  // Mock mentor data
  const assignedMentor = {
    name: 'Dr. Priya Sharma',
    title: 'Assistant Professor, Computer Science',
    institution: 'MIT',
    photo: null,
    nextSession: '2026-01-27',
    nextSessionTime: '3:00 PM EST',
    lastInteraction: 'Reviewed your Statement of Purpose draft - 2 days ago',
    bio: 'PhD in Computer Science from Stanford. Specializes in helping Bahujan scholars navigate PhD applications.'
  };

  // Upcoming sessions
  const upcomingOneOnOneSession = {
    date: '2026-01-27',
    time: '3:00 PM EST',
    topic: 'Application Essay Review',
    agenda: 'Review SOP feedback, discuss writing strategy, plan next steps',
    meetingLink: 'https://zoom.us/j/example123456',
    fullAgenda: [
      'Review Statement of Purpose feedback (15 mins)',
      'Discuss narrative structure and flow (20 mins)',
      'Identify areas for improvement (10 mins)',
      'Plan revision timeline (10 mins)',
      'Q&A and next steps (5 mins)'
    ]
  };

  const upcomingGroupSession = {
    date: '2026-01-30',
    time: '6:00 PM EST',
    topic: 'Navigating PhD Interviews',
    speaker: 'Dr. Anjali Verma',
    attendees: 45
  };

  // Recent messages from mentor only
  const recentMentorMessages = [
    {
      id: 1,
      from: 'Dr. Priya Sharma',
      preview: 'I\'ve reviewed your SOP draft. Great start! I left detailed comments on structure and narrative flow...',
      time: '2 hours ago',
      unread: true
    },
    {
      id: 2,
      from: 'Dr. Priya Sharma',
      preview: 'For our next session, please bring questions about the programs you\'re considering...',
      time: '2 days ago',
      unread: false
    }
  ];

  // Priority actions - Dynamic based on state
  const priorityActions = [
    {
      type: 'session',
      title: reschedulePending ? 'Reschedule Request Pending' : 'Upcoming Session with Dr. Priya Sharma',
      description: reschedulePending 
        ? 'Your mentor will respond within 24 hours'
        : 'Monday, Jan 27 at 3:00 PM EST • Application Essay Review',
      action: sessionJoined ? 'Joined' : 'Join Meeting',
      secondaryAction: reschedulePending ? 'View Status' : 'Reschedule',
      urgent: !reschedulePending && !sessionJoined,
      icon: Video,
      disabled: sessionJoined || reschedulePending
    },
    {
      type: 'milestone',
      title: uploadSuccess ? 'Document Uploaded Successfully' : 'Milestone Action Required',
      description: uploadSuccess 
        ? 'Your mentor will review it shortly'
        : 'Upload your Statement of Purpose draft for review',
      action: uploadSuccess ? 'Uploaded' : 'Upload Document',
      secondaryAction: 'View Details',
      urgent: !uploadSuccess,
      icon: FileText,
      disabled: uploadSuccess
    }
  ];

  // Handler Functions
  const handleJoinMeeting = () => {
    setSessionJoined(true);
    // Navigate to meeting page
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
    // Simulate mentor notification
    alert('Reschedule request sent to Dr. Priya Sharma. Your mentor will respond within 24 hours.');
  };

  const handleUploadDocument = () => {
    if (!selectedFile) {
      alert('Please select a file to upload');
      return;
    }
    
    // Validate file type
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword'];
    if (!allowedTypes.includes(selectedFile.type)) {
      alert('Please upload a PDF or DOCX file only');
      return;
    }
    
    // Simulate upload
    setUploadSuccess(true);
    setMilestoneSubmitted(true);
    setShowUploadModal(false);
    
    // Update milestone progress
    setProgressData(prev => {
      const updatedMilestones = prev.milestones.map(m => 
        m.id === 2 
          ? { 
              ...m, 
              uploads: m.uploads + 1,
              files: [...m.files, selectedFile.name],
              notes: 'Submitted for Review',
              date: 'Submitted for Review'
            }
          : m
      );
      
      // Calculate new progress - give more credit when submitted for review
      const completedCount = updatedMilestones.filter(m => m.completed).length;
      const inProgressBonus = 0.75; // 75% credit for submitted milestone
      const newProgress = Math.round(((completedCount + inProgressBonus) / updatedMilestones.length) * 100);
      
      return {
        ...prev,
        milestones: updatedMilestones,
        overallProgress: newProgress,
        currentMilestone: 'Request Recommendation Letters' // Move to next milestone
      };
    });
    
    setSelectedFile(null);
    setUploadNotes('');
    setUploadDescription('');
  };

  const handleRequestExtraSession = () => {
    if (!sessionRequestReason.trim()) {
      alert('Please provide a reason for the extra session request');
      return;
    }
    setSessionRequestPending(true);
    setShowRequestSessionModal(false);
    setSessionRequestReason('');
    alert('Extra session request sent to Dr. Priya Sharma');
  };

  const handleAddToCalendar = () => {
    // Create ICS file content
    const event = {
      title: upcomingOneOnOneSession.topic,
      start: new Date('2026-01-27T15:00:00'),
      end: new Date('2026-01-27T16:00:00'),
      description: upcomingOneOnOneSession.agenda,
      location: upcomingOneOnOneSession.meetingLink
    };
    
    // Format dates for ICS
    const formatDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };
    
    // Create ICS content
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Bahujan Scholars//Mentoring Session//EN
BEGIN:VEVENT
UID:${Date.now()}@bahujanscholars.org
DTSTAMP:${formatDate(new Date())}
DTSTART:${formatDate(event.start)}
DTEND:${formatDate(event.end)}
SUMMARY:${event.title}
DESCRIPTION:${event.description}
LOCATION:${event.location}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;
    
    // Create blob and download
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = 'mentoring-session.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setCalendarAdded(true);
    
    // Reset after 3 seconds
    setTimeout(() => setCalendarAdded(false), 3000);
  };

  const handleContinueMilestone = () => {
    const currentMilestone = progressData.milestones.find(m => m.current);
    if (currentMilestone) {
      setSelectedMilestone(currentMilestone.id);
      setShowMilestoneDetailModal(true);
    }
  };

  const handleMilestoneClick = (milestoneId: number) => {
    setSelectedMilestone(milestoneId);
    setShowMilestoneDetailModal(true);
  };

  const handleMessageClick = (messageId: number) => {
    // Navigate to messages with specific thread
    navigate('/mentee/messages/mentor', { state: { threadId: messageId } });
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const getMilestoneById = (id: number) => {
    return progressData.milestones.find(m => m.id === id);
  };

  return (
    <MenteeLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Your Mentoring Dashboard</h1>
          <p className="text-gray-600">
            Welcome back, {user?.name}! Here's what needs your attention.
          </p>
        </div>

        {/* SECTION 1: PRIORITY ACTION BANNER */}
        <div className="mb-8 space-y-3">
          {!milestoneSubmitted && priorityActions.slice(0, 2).map((action, index) => {
            const Icon = action.icon;
            return (
              <div
                key={index}
                className={`${
                  action.urgent 
                    ? 'bg-amber-50 border-amber-300 border-2' 
                    : 'bg-blue-50 border-blue-200 border'
                } rounded-xl p-5 flex items-start gap-4`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  action.urgent ? 'bg-amber-200' : 'bg-blue-200'
                }`}>
                  <Icon className={`w-6 h-6 ${action.urgent ? 'text-amber-900' : 'text-blue-900'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
                      <p className="text-sm text-gray-700">{action.description}</p>
                    </div>
                    {action.urgent && (
                      <span className="px-3 py-1 bg-amber-200 text-amber-900 text-xs font-bold rounded-full whitespace-nowrap">
                        ACTION NEEDED
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    {action.type === 'session' && sessionJoined ? (
                      <div className="relative group">
                        <button
                          className="px-5 py-2 rounded-lg font-medium bg-gray-300 text-gray-500 cursor-not-allowed"
                          disabled
                        >
                          Joined
                        </button>
                        <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block bg-gray-900 text-white text-xs rounded py-1 px-3 whitespace-nowrap z-10">
                          You have already joined this session
                        </div>
                      </div>
                    ) : (
                      <button
                        className={`px-5 py-2 rounded-lg font-medium transition-colors ${
                          action.urgent 
                            ? 'bg-amber-700 text-white hover:bg-amber-800' 
                            : 'bg-blue-900 text-white hover:bg-blue-800'
                        } ${action.disabled && action.type !== 'session' ? 'opacity-50 cursor-not-allowed' : ''}`}
                        disabled={action.disabled && action.type !== 'session'}
                        onClick={action.type === 'session' ? handleJoinMeeting : () => setShowUploadModal(true)}
                      >
                        {action.action}
                      </button>
                    )}
                    <button
                      className="px-4 py-2 text-gray-700 hover:bg-white rounded-lg transition-colors font-medium"
                      onClick={action.type === 'session' ? () => setShowRescheduleModal(true) : () => handleMilestoneClick(2)}
                      disabled={action.type === 'session' && reschedulePending}
                    >
                      {action.secondaryAction}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          
          {/* Show only session card after milestone is submitted */}
          {milestoneSubmitted && (
            <div className="bg-blue-50 border-blue-200 border rounded-xl p-5 flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 bg-blue-200">
                <Video className="w-6 h-6 text-blue-900" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {reschedulePending ? 'Reschedule Request Pending' : 'Upcoming Session with Dr. Priya Sharma'}
                    </h3>
                    <p className="text-sm text-gray-700">
                      {reschedulePending 
                        ? 'Your mentor will respond within 24 hours'
                        : 'Monday, Jan 27 at 3:00 PM EST • Application Essay Review'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-4">
                  {sessionJoined ? (
                    <div className="relative group">
                      <button
                        className="px-5 py-2 rounded-lg font-medium bg-gray-300 text-gray-500 cursor-not-allowed"
                        disabled
                      >
                        Joined
                      </button>
                      <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block bg-gray-900 text-white text-xs rounded py-1 px-3 whitespace-nowrap z-10">
                        You have already joined this session
                      </div>
                    </div>
                  ) : (
                    <button
                      className="px-5 py-2 rounded-lg font-medium transition-colors bg-blue-900 text-white hover:bg-blue-800"
                      onClick={handleJoinMeeting}
                      disabled={reschedulePending}
                    >
                      Join Meeting
                    </button>
                  )}
                  <button
                    className="px-4 py-2 text-gray-700 hover:bg-white rounded-lg transition-colors font-medium"
                    onClick={() => setShowRescheduleModal(true)}
                    disabled={reschedulePending}
                  >
                    {reschedulePending ? 'View Status' : 'Reschedule'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SECTION 2: YOUR MENTOR */}
        <div className="mb-8 bg-white rounded-xl border-2 border-purple-200 shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-5 flex items-center gap-2">
            <User className="w-6 h-6 text-purple-900" />
            Your Mentor
          </h2>

          <div className="flex items-start gap-5 mb-6">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-10 h-10 text-purple-900" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-1">{assignedMentor.name}</h3>
              <p className="text-gray-700 mb-1">{assignedMentor.title}</p>
              <p className="text-gray-600 text-sm mb-3">{assignedMentor.institution}</p>
              <p className="text-sm text-gray-600 italic">{assignedMentor.bio}</p>
            </div>
          </div>

          {/* Mentor Info Grid */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            {/* Next Session */}
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-green-700 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">Next Scheduled Session</p>
                  <p className="text-sm text-gray-700">
                    {new Date(assignedMentor.nextSession).toLocaleDateString('en-US', { 
                      weekday: 'long',
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  <p className="text-sm text-gray-700">{assignedMentor.nextSessionTime}</p>
                </div>
              </div>
            </div>

            {/* Last Interaction */}
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">Last Interaction</p>
                  <p className="text-sm text-gray-700">{assignedMentor.lastInteraction}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <Link
              to="/mentee/messages/mentor"
              className="flex items-center gap-2 px-5 py-2.5 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
            >
              <MessageSquare className="w-4 h-4" />
              Message Mentor
            </Link>
            <Link
              to="/mentee/progress-tracker"
              className="flex items-center gap-2 px-5 py-2.5 border-2 border-purple-900 text-purple-900 rounded-lg hover:bg-purple-50 transition-colors font-medium"
            >
              <TrendingUp className="w-4 h-4" />
              View Mentoring Plan
            </Link>
            <button
              onClick={() => setShowRequestSessionModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              <Plus className="w-4 h-4" />
              Request Extra Session
            </button>
          </div>
        </div>

        {/* SECTION 3: MY APPLICATION PROGRESS */}
        <div className="mb-8 bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-5 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-900" />
            My Application Progress
          </h2>

          {/* Progress Bar */}
          <div className="mb-6 p-5 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <p className="font-semibold text-gray-900">Milestone Completion</p>
              <p className="text-2xl font-bold text-blue-900">{progressData.overallProgress}%</p>
            </div>
            <div className="w-full bg-blue-200 h-4 rounded-full overflow-hidden">
              <div 
                className="bg-blue-900 h-4 rounded-full transition-all duration-500"
                style={{ width: `${progressData.overallProgress}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Current focus: <span className="font-semibold text-gray-900">{progressData.currentMilestone}</span>
            </p>
          </div>

          {/* Milestones List */}
          <div className="space-y-3 mb-6">
            {progressData.milestones.map((milestone) => (
              <button
                key={milestone.id}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  milestone.current
                    ? 'border-blue-300 bg-blue-50 shadow-sm'
                    : milestone.completed
                    ? 'border-green-200 bg-green-50'
                    : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                }`}
                onClick={() => handleMilestoneClick(milestone.id)}
              >
                <div className="flex items-start gap-4">
                  <div className="mt-0.5">
                    {milestone.completed ? (
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                    ) : milestone.current ? (
                      <div className="w-6 h-6 rounded-full border-4 border-blue-600 flex-shrink-0" />
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex-shrink-0" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className={`font-semibold mb-1 ${
                          milestone.completed ? 'text-gray-700' : 'text-gray-900'
                        }`}>
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-1">{milestone.date}</p>
                        {milestone.notes && (
                          <p className="text-sm text-gray-700">{milestone.notes}</p>
                        )}
                      </div>
                      {milestone.uploads > 0 && (
                        <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs font-medium rounded whitespace-nowrap">
                          {milestone.uploads} {milestone.uploads === 1 ? 'file' : 'files'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Primary CTA */}
          <button
            className="w-full py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-semibold flex items-center justify-center gap-2"
            onClick={handleContinueMilestone}
          >
            Continue Current Milestone
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* SECTION 4: UPCOMING SESSIONS */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-5 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-blue-900" />
              Upcoming Sessions
            </h2>

            {/* One-on-One Session */}
            <div className="mb-4 p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="inline-block px-2 py-1 bg-purple-200 text-purple-900 text-xs font-bold rounded mb-2">
                    ONE-ON-ONE
                  </span>
                  <h3 className="font-semibold text-gray-900 mb-1">{upcomingOneOnOneSession.topic}</h3>
                  <p className="text-sm text-gray-600 mb-1">
                    {new Date(upcomingOneOnOneSession.date).toLocaleDateString('en-US', { 
                      weekday: 'short',
                      month: 'short', 
                      day: 'numeric' 
                    })} • {upcomingOneOnOneSession.time}
                  </p>
                  <p className="text-sm text-gray-700 mt-2">{upcomingOneOnOneSession.agenda}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  className="flex items-center gap-2 px-4 py-2 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors text-sm font-medium"
                  onClick={handleJoinMeeting}
                >
                  <Video className="w-4 h-4" />
                  Join
                </button>
                <button
                  className="px-4 py-2 border border-purple-900 text-purple-900 rounded-lg hover:bg-purple-50 transition-colors text-sm font-medium"
                  onClick={() => setShowViewAgendaModal(true)}
                >
                  View Agenda
                </button>
                <button
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                  onClick={handleAddToCalendar}
                >
                  <Download className="w-4 h-4" />
                  Add to Calendar
                </button>
              </div>
            </div>

            {/* Group Session */}
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="inline-block px-2 py-1 bg-blue-200 text-blue-900 text-xs font-bold rounded mb-2">
                    GROUP WEBINAR
                  </span>
                  <h3 className="font-semibold text-gray-900 mb-1">{upcomingGroupSession.topic}</h3>
                  <p className="text-sm text-gray-600 mb-1">
                    {new Date(upcomingGroupSession.date).toLocaleDateString('en-US', { 
                      weekday: 'short',
                      month: 'short', 
                      day: 'numeric' 
                    })} • {upcomingGroupSession.time}
                  </p>
                  <p className="text-sm text-gray-700">
                    Led by {upcomingGroupSession.speaker} • {upcomingGroupSession.attendees} scholars registered
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/mentee/group-sessions/upcoming"
                  className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors text-sm font-medium"
                >
                  View Details
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* SECTION 5: RECENT MESSAGES */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-5 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-blue-900" />
              Recent Messages
            </h2>

            <div className="space-y-3 mb-5">
              {recentMentorMessages.map((message, i) => (
                <Link
                  key={i}
                  to="/mentee/messages/mentor"
                  className="flex items-start gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200"
                  onClick={() => handleMessageClick(message.id)}
                >
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-purple-900" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-gray-900">{message.from}</p>
                      {message.unread && (
                        <span className="w-2.5 h-2.5 bg-blue-600 rounded-full" />
                      )}
                    </div>
                    <p className="text-sm text-gray-700 line-clamp-2">{message.preview}</p>
                    <p className="text-xs text-gray-500 mt-1">{message.time}</p>
                  </div>
                </Link>
              ))}
            </div>

            <Link
              to="/mentee/messages/mentor"
              className="flex items-center justify-center gap-2 w-full px-5 py-2.5 border-2 border-blue-900 text-blue-900 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              View All Messages
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* SECTION 6: SUPPORT LINKS */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-900">Quick Access</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <Link
              to="/mentee/resources/all"
              className="p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all group"
            >
              <BookOpen className="w-7 h-7 text-blue-900 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-gray-900 mb-1">Resources</h3>
              <p className="text-sm text-gray-600">Application guides & templates</p>
            </Link>

            <Link
              to="/mentee/opportunities"
              className="p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all group relative"
            >
              <Sparkles className="w-7 h-7 text-purple-600 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-gray-900 mb-1">Recommended Opportunities</h3>
              <p className="text-sm text-gray-600">Curated for your profile</p>
            </Link>

            <Link
              to="/mentee/group-sessions/recordings"
              className="p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all group"
            >
              <Video className="w-7 h-7 text-blue-900 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-gray-900 mb-1">Session Recordings</h3>
              <p className="text-sm text-gray-600">Watch past group sessions</p>
            </Link>
          </div>
        </div>
      </div>

      {/* Request Extra Session Modal */}
      {showRequestSessionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">Request Extra Session</h3>
            <p className="text-sm text-gray-600 mb-4">
              You can request an additional one-on-one session with your mentor. Please explain why you need extra support.
            </p>
            <textarea
              className="w-full border border-gray-300 rounded-lg p-3 text-sm mb-4 h-32"
              placeholder="Reason for extra session request..."
              value={sessionRequestReason}
              onChange={(e) => setSessionRequestReason(e.target.value)}
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowRequestSessionModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                className="flex-1 px-4 py-2 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
                onClick={handleRequestExtraSession}
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reschedule Session Modal */}
      {showRescheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">Reschedule Session</h3>
            <p className="text-sm text-gray-600 mb-4">
              Please provide a reason for rescheduling your upcoming session with Dr. Priya Sharma.
            </p>
            <textarea
              className="w-full border border-gray-300 rounded-lg p-3 text-sm mb-4 h-32"
              placeholder="Reason for rescheduling..."
              value={rescheduleReason}
              onChange={(e) => setRescheduleReason(e.target.value)}
            />
            <div className="flex flex-wrap gap-3 mb-4">
              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700">New Date</label>
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                  value={rescheduleDate}
                  onChange={(e) => setRescheduleDate(e.target.value)}
                />
              </div>
              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700">New Time</label>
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
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                className="flex-1 px-4 py-2 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
                onClick={handleReschedule}
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Document Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">Upload Document</h3>
            <p className="text-sm text-gray-600 mb-4">
              Upload your Statement of Purpose draft for review by Dr. Priya Sharma.
            </p>
            <div className="flex items-center gap-3 mb-4">
              <Upload className="w-5 h-5 text-gray-500" />
              <input
                type="file"
                className="file-input"
                onChange={handleFileSelect}
              />
            </div>
            <textarea
              className="w-full border border-gray-300 rounded-lg p-3 text-sm mb-4 h-32"
              placeholder="Add notes for your mentor (optional)..."
              value={uploadNotes}
              onChange={(e) => setUploadNotes(e.target.value)}
            />
            <textarea
              className="w-full border border-gray-300 rounded-lg p-3 text-sm mb-4 h-32"
              placeholder="Add description for your mentor (optional)..."
              value={uploadDescription}
              onChange={(e) => setUploadDescription(e.target.value)}
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowUploadModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                className="flex-1 px-4 py-2 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium"
                onClick={handleUploadDocument}
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Agenda Modal */}
      {showViewAgendaModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6">
            <h3 className="text-xl font-bold mb-4">Session Agenda</h3>
            <p className="text-sm text-gray-600 mb-4">
              Agenda for the upcoming one-on-one session with Dr. Priya Sharma.
            </p>
            <ul className="list-disc list-inside mb-4">
              {upcomingOneOnOneSession.fullAgenda.map((item, index) => (
                <li key={index} className="text-sm text-gray-700">
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex gap-3">
              <button
                onClick={() => setShowViewAgendaModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Milestone Detail Modal */}
      {showMilestoneDetailModal && selectedMilestone !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6">
            <h3 className="text-xl font-bold mb-4">Milestone Details</h3>
            <p className="text-sm text-gray-600 mb-4">
              Detailed information about the current milestone in your application process.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 bg-blue-200">
                  <FileText className="w-6 h-6 text-blue-900" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Title</h3>
                  <p className="text-sm text-gray-700">
                    {getMilestoneById(selectedMilestone)?.title}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 bg-gray-200">
                  <Clock className="w-6 h-6 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Status</h3>
                  <p className="text-sm text-gray-700">
                    {getMilestoneById(selectedMilestone)?.completed ? 'Completed' : 'In Progress'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 bg-gray-200">
                  <Calendar className="w-6 h-6 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Date</h3>
                  <p className="text-sm text-gray-700">
                    {getMilestoneById(selectedMilestone)?.date}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 bg-gray-200">
                  <BookOpen className="w-6 h-6 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Notes</h3>
                  <p className="text-sm text-gray-700">
                    {getMilestoneById(selectedMilestone)?.notes}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 bg-gray-200">
                  <Upload className="w-6 h-6 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Files Uploaded</h3>
                  <div className="space-y-1">
                    {getMilestoneById(selectedMilestone)?.files.map((file, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-600" />
                        <p className="text-sm text-gray-700">{file}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setShowMilestoneDetailModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </MenteeLayout>
  );
}