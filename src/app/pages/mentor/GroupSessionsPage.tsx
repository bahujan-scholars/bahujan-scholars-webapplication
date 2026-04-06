import { DashboardLayout } from '@/app/components/DashboardLayout';
import { Video, Plus, Calendar, Users, Clock, Tag, Edit, Trash2, Eye, X, CheckCircle, AlertCircle, PlayCircle, FileText, Download } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

type SessionStatus = 'scheduled' | 'completed' | 'cancelled';
type SessionCategory = 'phd-applications' | 'research-methods' | 'academic-writing' | 'career-development' | 'fellowship-applications' | 'other';

interface GroupSession {
  id: string;
  title: string;
  description: string;
  category: SessionCategory;
  date: string;
  startTime: string;
  duration: number; // in minutes
  timezone: string;
  maxParticipants: number;
  registeredCount: number;
  status: SessionStatus;
  recordingEnabled: boolean;
  recordingUrl?: string;
  attendees?: number;
  createdAt: string;
}

interface ScheduleFormData {
  title: string;
  description: string;
  category: SessionCategory;
  date: string;
  startTime: string;
  duration: number;
  timezone: string;
  maxParticipants: number;
  recordingEnabled: boolean;
}

export default function GroupSessionsPage() {
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [editingSession, setEditingSession] = useState<GroupSession | null>(null);
  const [selectedSession, setSelectedSession] = useState<GroupSession | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list');

  // Initial form state
  const initialFormData: ScheduleFormData = {
    title: '',
    description: '',
    category: 'phd-applications',
    date: '',
    startTime: '',
    duration: 60,
    timezone: 'America/New_York',
    maxParticipants: 30,
    recordingEnabled: true
  };

  const [formData, setFormData] = useState<ScheduleFormData>(initialFormData);

  // Group Sessions Data
  const [groupSessions, setGroupSessions] = useState<GroupSession[]>([
    {
      id: '1',
      title: 'Crafting a Compelling Statement of Purpose',
      description: 'Learn strategies for writing effective SOPs that showcase your academic journey, research interests, and fit with graduate programs.',
      category: 'phd-applications',
      date: '2026-01-25',
      startTime: '15:00',
      duration: 90,
      timezone: 'America/New_York',
      maxParticipants: 50,
      registeredCount: 42,
      status: 'scheduled',
      recordingEnabled: true,
      createdAt: '2026-01-10'
    },
    {
      id: '2',
      title: 'Navigating Fellowship Applications',
      description: 'A comprehensive session on identifying fellowship opportunities, preparing strong applications, and understanding the review process.',
      category: 'fellowship-applications',
      date: '2026-02-01',
      startTime: '14:00',
      duration: 60,
      timezone: 'America/New_York',
      maxParticipants: 30,
      registeredCount: 18,
      status: 'scheduled',
      recordingEnabled: true,
      createdAt: '2026-01-12'
    },
    {
      id: '3',
      title: 'Research Methodology Fundamentals',
      description: 'Introduction to qualitative and quantitative research methods for graduate-level work.',
      category: 'research-methods',
      date: '2026-02-08',
      startTime: '16:00',
      duration: 75,
      timezone: 'America/New_York',
      maxParticipants: 40,
      registeredCount: 12,
      status: 'scheduled',
      recordingEnabled: true,
      createdAt: '2026-01-15'
    },
    {
      id: '4',
      title: 'PhD Application Strategies for 2025-26',
      description: 'Comprehensive overview of the PhD application process, including timelines, program selection, and preparing strong application materials.',
      category: 'phd-applications',
      date: '2026-01-10',
      startTime: '15:00',
      duration: 90,
      timezone: 'America/New_York',
      maxParticipants: 50,
      registeredCount: 48,
      status: 'completed',
      recordingEnabled: true,
      recordingUrl: 'https://example.com/recordings/session-4',
      attendees: 45,
      createdAt: '2025-12-20'
    },
    {
      id: '5',
      title: 'Academic Writing Workshop',
      description: 'Practical techniques for improving academic writing clarity, structure, and argumentation.',
      category: 'academic-writing',
      date: '2026-01-05',
      startTime: '14:00',
      duration: 60,
      timezone: 'America/New_York',
      maxParticipants: 30,
      registeredCount: 28,
      status: 'completed',
      recordingEnabled: true,
      recordingUrl: 'https://example.com/recordings/session-5',
      attendees: 26,
      createdAt: '2025-12-15'
    },
    {
      id: '6',
      title: 'Building an Academic Career Path',
      description: 'Exploring career options within and beyond academia for graduate degree holders.',
      category: 'career-development',
      date: '2025-12-20',
      startTime: '16:00',
      duration: 75,
      timezone: 'America/New_York',
      maxParticipants: 40,
      registeredCount: 35,
      status: 'completed',
      recordingEnabled: false,
      attendees: 32,
      createdAt: '2025-12-05'
    },
  ]);

  // Filter upcoming and past sessions
  const today = new Date();
  const upcomingSessions = groupSessions
    .filter(s => s.status === 'scheduled' && new Date(s.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const pastSessions = groupSessions
    .filter(s => s.status === 'completed')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Helper functions
  const getCategoryLabel = (category: SessionCategory): string => {
    const labels: Record<SessionCategory, string> = {
      'phd-applications': 'PhD Applications',
      'research-methods': 'Research Methods',
      'academic-writing': 'Academic Writing',
      'career-development': 'Career Development',
      'fellowship-applications': 'Fellowship Applications',
      'other': 'Other'
    };
    return labels[category];
  };

  const getCategoryColor = (category: SessionCategory): string => {
    const colors: Record<SessionCategory, string> = {
      'phd-applications': 'bg-blue-100 text-blue-800 border-blue-200',
      'research-methods': 'bg-purple-100 text-purple-800 border-purple-200',
      'academic-writing': 'bg-green-100 text-green-800 border-green-200',
      'career-development': 'bg-amber-100 text-amber-800 border-amber-200',
      'fellowship-applications': 'bg-maroon-100 text-maroon-800 border-maroon-200',
      'other': 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colors[category];
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const formatTime = (time: string): string => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getRegistrationStatus = (session: GroupSession): { text: string; color: string; icon: React.ComponentType<any> } => {
    const percentFilled = (session.registeredCount / session.maxParticipants) * 100;
    
    if (percentFilled >= 90) {
      return { text: 'Almost Full', color: 'text-red-700 bg-red-50 border-red-200', icon: AlertCircle };
    } else if (percentFilled >= 50) {
      return { text: 'Filling Up', color: 'text-amber-700 bg-amber-50 border-amber-200', icon: Clock };
    } else {
      return { text: 'Open', color: 'text-green-700 bg-green-50 border-green-200', icon: CheckCircle };
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingSession) {
      // Update existing session
      const updatedSessions = groupSessions.map(session => {
        if (session.id === editingSession.id) {
          return {
            ...session,
            ...formData
          };
        }
        return session;
      });
      setGroupSessions(updatedSessions);
      setEditingSession(null);
    } else {
      // Create new session
      const newSession: GroupSession = {
        id: String(groupSessions.length + 1),
        ...formData,
        registeredCount: 0,
        status: 'scheduled',
        createdAt: new Date().toISOString()
      };
      setGroupSessions([newSession, ...groupSessions]);
    }

    setFormData(initialFormData);
    setShowScheduleModal(false);
  };

  const handleEditSession = (session: GroupSession) => {
    setEditingSession(session);
    setFormData({
      title: session.title,
      description: session.description,
      category: session.category,
      date: session.date,
      startTime: session.startTime,
      duration: session.duration,
      timezone: session.timezone,
      maxParticipants: session.maxParticipants,
      recordingEnabled: session.recordingEnabled
    });
    setShowScheduleModal(true);
  };

  const handleCancelSession = (sessionId: string) => {
    if (confirm('Are you sure you want to cancel this session? All registered participants will be notified.')) {
      const updatedSessions = groupSessions.map(session => {
        if (session.id === sessionId) {
          return { ...session, status: 'cancelled' as SessionStatus };
        }
        return session;
      });
      setGroupSessions(updatedSessions);
    }
  };

  const handleViewDetails = (session: GroupSession) => {
    setSelectedSession(session);
    setViewMode('detail');
  };

  // Schedule Form Component
  const ScheduleForm = () => (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Session Title */}
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">
          Session Title <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
          placeholder="e.g., Crafting a Compelling Statement of Purpose"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">
          Description <span className="text-red-600">*</span>
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
          rows={4}
          placeholder="Provide a detailed description of what participants will learn..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
        />
      </div>

      {/* Topic / Category */}
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">
          Topic / Category <span className="text-red-600">*</span>
        </label>
        <select
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value as SessionCategory })}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="phd-applications">PhD Applications</option>
          <option value="fellowship-applications">Fellowship Applications</option>
          <option value="research-methods">Research Methods</option>
          <option value="academic-writing">Academic Writing</option>
          <option value="career-development">Career Development</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Date and Time Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Date <span className="text-red-600">*</span>
          </label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Start Time */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Start Time <span className="text-red-600">*</span>
          </label>
          <input
            type="time"
            value={formData.startTime}
            onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Duration and Timezone Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Duration */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Duration (minutes) <span className="text-red-600">*</span>
          </label>
          <select
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="30">30 minutes</option>
            <option value="45">45 minutes</option>
            <option value="60">60 minutes</option>
            <option value="75">75 minutes</option>
            <option value="90">90 minutes</option>
            <option value="120">120 minutes</option>
          </select>
        </div>

        {/* Time Zone */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Time Zone <span className="text-red-600">*</span>
          </label>
          <select
            value={formData.timezone}
            onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="America/New_York">Eastern Time (ET)</option>
            <option value="America/Chicago">Central Time (CT)</option>
            <option value="America/Denver">Mountain Time (MT)</option>
            <option value="America/Los_Angeles">Pacific Time (PT)</option>
            <option value="Asia/Kolkata">India Standard Time (IST)</option>
            <option value="Europe/London">Greenwich Mean Time (GMT)</option>
            <option value="UTC">Coordinated Universal Time (UTC)</option>
          </select>
        </div>
      </div>

      {/* Max Participants */}
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">
          Max Participants <span className="text-red-600">*</span>
        </label>
        <input
          type="number"
          value={formData.maxParticipants}
          onChange={(e) => setFormData({ ...formData, maxParticipants: parseInt(e.target.value) })}
          required
          min="1"
          max="100"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
        <p className="text-xs text-gray-500 mt-1">Maximum number of participants allowed (1-100)</p>
      </div>

      {/* Enable Recording */}
      <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <input
          type="checkbox"
          id="recordingEnabled"
          checked={formData.recordingEnabled}
          onChange={(e) => setFormData({ ...formData, recordingEnabled: e.target.checked })}
          className="w-5 h-5 text-blue-900 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 mt-0.5"
        />
        <label htmlFor="recordingEnabled" className="flex-1 cursor-pointer">
          <p className="font-medium text-gray-900">Enable Recording</p>
          <p className="text-sm text-gray-600 mt-1">
            Record this session for participants who cannot attend live. Recordings will be available after the session ends.
          </p>
        </label>
      </div>

      {/* Form Actions */}
      <div className="flex gap-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={() => {
            setFormData(initialFormData);
            setEditingSession(null);
            setShowScheduleModal(false);
          }}
          className="flex-1 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium"
        >
          {editingSession ? 'Update Session' : 'Schedule Session'}
        </button>
      </div>
    </form>
  );

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {viewMode === 'list' && (
          <>
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Group Sessions</h1>
                  <p className="text-gray-600">Schedule and host group mentoring sessions</p>
                </div>
                <button
                  onClick={() => setShowScheduleModal(true)}
                  className="flex items-center gap-2 px-5 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium"
                >
                  <Plus className="w-5 h-5" />
                  Schedule Session
                </button>
              </div>
            </div>

            {/* Upcoming Sessions */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Sessions</h2>
              {upcomingSessions.length === 0 ? (
                // Empty State
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12">
                  <div className="text-center max-w-md mx-auto">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calendar className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No upcoming sessions scheduled</h3>
                    <p className="text-gray-600 mb-6">
                      Schedule your first group mentoring session to support multiple scholars.
                    </p>
                    <button
                      onClick={() => setShowScheduleModal(true)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium"
                    >
                      <Plus className="w-5 h-5" />
                      Schedule Your First Session
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {upcomingSessions.map((session) => {
                    const regStatus = getRegistrationStatus(session);
                    const RegStatusIcon = regStatus.icon;

                    return (
                      <div
                        key={session.id}
                        className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start gap-5">
                          {/* Icon */}
                          <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Video className="w-7 h-7 text-blue-900" />
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{session.title}</h3>
                                <p className="text-gray-600 mb-3 line-clamp-2">{session.description}</p>
                              </div>
                            </div>

                            {/* Category Tag */}
                            <div className="mb-4">
                              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border ${getCategoryColor(session.category)}`}>
                                <Tag className="w-3.5 h-3.5" />
                                {getCategoryLabel(session.category)}
                              </span>
                            </div>

                            {/* Session Details Grid */}
                            <div className="grid md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-gray-200">
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Date & Time</p>
                                <div className="flex items-center gap-1.5 text-sm font-medium text-gray-900">
                                  <Calendar className="w-4 h-4 text-gray-500" />
                                  <span>{formatDate(session.date)}</span>
                                </div>
                                <p className="text-sm text-gray-600 ml-5">{formatTime(session.startTime)} {session.timezone.split('/')[1]}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Duration</p>
                                <div className="flex items-center gap-1.5 text-sm font-medium text-gray-900">
                                  <Clock className="w-4 h-4 text-gray-500" />
                                  <span>{session.duration} minutes</span>
                                </div>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Registration</p>
                                <div className="flex items-center gap-1.5 text-sm font-medium text-gray-900">
                                  <Users className="w-4 h-4 text-gray-500" />
                                  <span>{session.registeredCount} / {session.maxParticipants}</span>
                                </div>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Status</p>
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${regStatus.color}`}>
                                  <RegStatusIcon className="w-3.5 h-3.5" />
                                  {regStatus.text}
                                </span>
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-wrap gap-3">
                              <button
                                onClick={() => handleViewDetails(session)}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors text-sm font-medium"
                              >
                                <Eye className="w-4 h-4" />
                                View Details
                              </button>
                              <button
                                onClick={() => handleEditSession(session)}
                                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                              >
                                <Edit className="w-4 h-4" />
                                Edit Session
                              </button>
                              <button
                                onClick={() => handleCancelSession(session.id)}
                                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors text-sm font-medium"
                              >
                                <Trash2 className="w-4 h-4" />
                                Cancel Session
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Past Sessions */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Past Sessions</h2>
              {pastSessions.length === 0 ? (
                // Empty State
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12">
                  <div className="text-center max-w-md mx-auto">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Video className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No past sessions yet</h3>
                    <p className="text-gray-600">Completed sessions will appear here.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {pastSessions.map((session) => (
                    <div
                      key={session.id}
                      className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start gap-5">
                        {/* Icon */}
                        <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-7 h-7 text-green-700" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="text-xl font-bold text-gray-900 mb-2">{session.title}</h3>
                              <p className="text-gray-600 mb-3 line-clamp-2">{session.description}</p>
                            </div>
                          </div>

                          {/* Category Tag */}
                          <div className="mb-4">
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border ${getCategoryColor(session.category)}`}>
                              <Tag className="w-3.5 h-3.5" />
                              {getCategoryLabel(session.category)}
                            </span>
                          </div>

                          {/* Session Details Grid */}
                          <div className="grid md:grid-cols-3 gap-4 mb-4 pb-4 border-b border-gray-200">
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Date Held</p>
                              <div className="flex items-center gap-1.5 text-sm font-medium text-gray-900">
                                <Calendar className="w-4 h-4 text-gray-500" />
                                <span>{formatDate(session.date)}</span>
                              </div>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Total Attendees</p>
                              <div className="flex items-center gap-1.5 text-sm font-medium text-gray-900">
                                <Users className="w-4 h-4 text-gray-500" />
                                <span>{session.attendees} participants</span>
                              </div>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Status</p>
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border bg-green-100 text-green-800 border-green-200">
                                <CheckCircle className="w-3.5 h-3.5" />
                                Completed
                              </span>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex flex-wrap gap-3">
                            <button
                              onClick={() => handleViewDetails(session)}
                              className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors text-sm font-medium"
                            >
                              <FileText className="w-4 h-4" />
                              View Summary
                            </button>
                            {session.recordingUrl && (
                              <button
                                onClick={() => window.open(session.recordingUrl, '_blank')}
                                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                              >
                                <PlayCircle className="w-4 h-4" />
                                View Recording
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* Detail View */}
        {viewMode === 'detail' && selectedSession && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
            <div className="mb-6">
              <button
                onClick={() => {
                  setViewMode('list');
                  setSelectedSession(null);
                }}
                className="text-blue-900 hover:underline mb-4 flex items-center gap-2"
              >
                ← Back to Sessions
              </button>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{selectedSession.title}</h2>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border ${getCategoryColor(selectedSession.category)}`}>
                <Tag className="w-4 h-4" />
                {getCategoryLabel(selectedSession.category)}
              </span>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Description
                </h3>
                <p className="text-gray-900 leading-relaxed">{selectedSession.description}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Session Details
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Date & Time</p>
                        <p className="font-medium text-gray-900">{formatDate(selectedSession.date)} at {formatTime(selectedSession.startTime)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Duration</p>
                        <p className="font-medium text-gray-900">{selectedSession.duration} minutes</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">
                          {selectedSession.status === 'completed' ? 'Attendees' : 'Registration'}
                        </p>
                        <p className="font-medium text-gray-900">
                          {selectedSession.status === 'completed'
                            ? `${selectedSession.attendees} participants attended`
                            : `${selectedSession.registeredCount} / ${selectedSession.maxParticipants} registered`}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Recording
                  </h3>
                  {selectedSession.recordingEnabled ? (
                    selectedSession.status === 'completed' && selectedSession.recordingUrl ? (
                      <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                        <p className="text-sm text-green-800 mb-3">Recording is available</p>
                        <button
                          onClick={() => window.open(selectedSession.recordingUrl, '_blank')}
                          className="flex items-center gap-2 px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors text-sm font-medium"
                        >
                          <PlayCircle className="w-4 h-4" />
                          Watch Recording
                        </button>
                      </div>
                    ) : (
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <p className="text-sm text-blue-800">Recording will be available after the session</p>
                      </div>
                    )
                  ) : (
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-700">Recording is not enabled for this session</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Schedule Session Modal */}
        {showScheduleModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingSession ? 'Edit Group Session' : 'Schedule Group Session'}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    {editingSession ? 'Update session details' : 'Create a new group mentoring session'}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowScheduleModal(false);
                    setEditingSession(null);
                    setFormData(initialFormData);
                  }}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
              <div className="px-8 py-6">
                <ScheduleForm />
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
