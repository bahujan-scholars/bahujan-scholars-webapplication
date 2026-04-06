import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  Users,
  Video,
  FileText,
  Upload,
  Download,
  X,
  CheckCircle,
  Send
} from 'lucide-react';

type ViewMode = 'week' | 'month';

interface CalendarSession {
  id: string;
  groupId: string;
  groupName: string;
  topic: string;
  date: string;
  time: string;
  duration: number;
  mentorRole: 'lead' | 'co-mentor' | 'guest';
  scholars: number;
  type: 'upcoming' | 'past';
  hasNotes?: boolean;
}

export default function SessionCalendarPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('week');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedSession, setSelectedSession] = useState<CalendarSession | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [notesModalOpen, setNotesModalOpen] = useState(false);
  const [resourceModalOpen, setResourceModalOpen] = useState(false);

  // Mock sessions data
  const sessions: CalendarSession[] = [
    {
      id: 's1',
      groupId: '1',
      groupName: 'PhD Application Success Cohort',
      topic: 'Crafting Compelling Personal Statements',
      date: '2026-01-28',
      time: '6:00 PM',
      duration: 90,
      mentorRole: 'lead',
      scholars: 24,
      type: 'upcoming'
    },
    {
      id: 's2',
      groupId: '3',
      groupName: 'Academic Writing & Publishing Circle',
      topic: 'Responding to Reviewer Comments',
      date: '2026-01-30',
      time: '7:00 PM',
      duration: 60,
      mentorRole: 'lead',
      scholars: 12,
      type: 'upcoming'
    },
    {
      id: 's3',
      groupId: '2',
      groupName: 'Research Methods Workshop',
      topic: 'Advanced Statistical Analysis in R',
      date: '2026-02-05',
      time: '5:00 PM',
      duration: 120,
      mentorRole: 'co-mentor',
      scholars: 18,
      type: 'upcoming'
    },
    {
      id: 's4',
      groupId: '4',
      groupName: 'Funding & Fellowship Strategies',
      topic: 'NSF GRFP Application Workshop',
      date: '2026-02-10',
      time: '4:00 PM',
      duration: 90,
      mentorRole: 'guest',
      scholars: 30,
      type: 'upcoming'
    },
    {
      id: 's5',
      groupId: '1',
      groupName: 'PhD Application Success Cohort',
      topic: 'Faculty Outreach & Building Connections',
      date: '2026-02-11',
      time: '6:00 PM',
      duration: 90,
      mentorRole: 'lead',
      scholars: 24,
      type: 'upcoming'
    },
    {
      id: 'ps1',
      groupId: '1',
      groupName: 'PhD Application Success Cohort',
      topic: 'Understanding PhD Program Structures',
      date: '2026-01-14',
      time: '6:00 PM',
      duration: 90,
      mentorRole: 'lead',
      scholars: 24,
      type: 'past',
      hasNotes: true
    },
    {
      id: 'ps2',
      groupId: '3',
      groupName: 'Academic Writing & Publishing Circle',
      topic: 'Structuring Your Research Paper',
      date: '2026-01-16',
      time: '7:00 PM',
      duration: 60,
      mentorRole: 'lead',
      scholars: 12,
      type: 'past',
      hasNotes: true
    },
    {
      id: 'ps3',
      groupId: '2',
      groupName: 'Research Methods Workshop',
      topic: 'Introduction to Qualitative Research',
      date: '2026-01-22',
      time: '5:00 PM',
      duration: 120,
      mentorRole: 'co-mentor',
      scholars: 18,
      type: 'past',
      hasNotes: false
    }
  ];

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'lead':
        return 'bg-blue-100 text-blue-800';
      case 'co-mentor':
        return 'bg-purple-100 text-purple-800';
      case 'guest':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getWeekDays = () => {
    const start = new Date(currentDate);
    start.setDate(start.getDate() - start.getDay()); // Start on Sunday
    const days = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const getMonthDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDay = firstDay.getDay();
    const days = [];

    // Add previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startDay - 1; i >= 0; i--) {
      days.push({
        date: new Date(year, month - 1, prevMonthLastDay - i),
        isCurrentMonth: false
      });
    }

    // Add current month days
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push({
        date: new Date(year, month, i),
        isCurrentMonth: true
      });
    }

    // Add next month days
    const remainingDays = 42 - days.length; // 6 weeks * 7 days
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        date: new Date(year, month + 1, i),
        isCurrentMonth: false
      });
    }

    return days;
  };

  const getSessionsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return sessions.filter(s => s.date === dateStr);
  };

  const navigatePrevious = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() - 7);
    } else {
      newDate.setMonth(newDate.getMonth() - 1);
    }
    setCurrentDate(newDate);
  };

  const navigateNext = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() + 7);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const navigateToday = () => {
    setCurrentDate(new Date());
  };

  const handleSessionClick = (session: CalendarSession) => {
    setSelectedSession(session);
    setDetailModalOpen(true);
  };

  const handleAddNotes = () => {
    setDetailModalOpen(false);
    setNotesModalOpen(true);
  };

  const handleUploadResource = () => {
    setDetailModalOpen(false);
    setResourceModalOpen(true);
  };

  const formatDateHeader = () => {
    if (viewMode === 'week') {
      const weekDays = getWeekDays();
      const start = weekDays[0];
      const end = weekDays[6];
      return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
    } else {
      return currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    }
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Session Calendar</h1>
          <p className="text-gray-600">View and manage all your group mentoring sessions</p>
        </div>

        {/* Calendar Controls */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={navigateToday}
                className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors"
              >
                Today
              </button>
              <button
                onClick={navigatePrevious}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={navigateNext}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
              <h2 className="text-xl font-semibold text-gray-900 ml-2">
                {formatDateHeader()}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Sync Calendar
              </button>
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('week')}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    viewMode === 'week'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Week
                </button>
                <button
                  onClick={() => setViewMode('month')}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    viewMode === 'month'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Month
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Calendar View */}
        <div className="bg-white rounded-xl border border-gray-200">
          {viewMode === 'week' ? (
            <div className="grid grid-cols-7">
              {/* Day Headers */}
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, idx) => (
                <div key={idx} className="border-b border-r border-gray-200 p-3 bg-gray-50 text-center">
                  <p className="text-xs font-medium text-gray-600">{day}</p>
                </div>
              ))}

              {/* Day Cells */}
              {getWeekDays().map((day, idx) => {
                const daySessions = getSessionsForDate(day);
                const today = isToday(day);

                return (
                  <div
                    key={idx}
                    className={`border-r border-gray-200 p-3 min-h-[200px] ${
                      today ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className={`text-sm font-semibold mb-2 ${
                      today ? 'text-blue-600' : 'text-gray-900'
                    }`}>
                      {day.getDate()}
                      {today && <span className="ml-1 text-xs">(Today)</span>}
                    </div>
                    <div className="space-y-2">
                      {daySessions.map((session) => (
                        <button
                          key={session.id}
                          onClick={() => handleSessionClick(session)}
                          className={`w-full text-left p-2 rounded-lg text-xs hover:shadow-md transition-all ${
                            session.type === 'upcoming'
                              ? 'bg-blue-100 border border-blue-200 hover:bg-blue-200'
                              : 'bg-gray-100 border border-gray-200 hover:bg-gray-200'
                          }`}
                        >
                          <p className="font-semibold text-gray-900 mb-1 line-clamp-2">
                            {session.topic}
                          </p>
                          <div className="flex items-center gap-1 text-gray-600 mb-1">
                            <Clock className="w-3 h-3" />
                            <span>{session.time}</span>
                          </div>
                          <div className="flex items-center gap-1 text-gray-600">
                            <Users className="w-3 h-3" />
                            <span>{session.scholars} scholars</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div>
              {/* Month View Header */}
              <div className="grid grid-cols-7 border-b border-gray-200">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 text-center border-r border-gray-200">
                    <p className="text-xs font-medium text-gray-600">{day}</p>
                  </div>
                ))}
              </div>

              {/* Month View Grid */}
              <div className="grid grid-cols-7">
                {getMonthDays().map((dayObj, idx) => {
                  const daySessions = getSessionsForDate(dayObj.date);
                  const today = isToday(dayObj.date);

                  return (
                    <div
                      key={idx}
                      className={`border-r border-b border-gray-200 p-2 min-h-[120px] ${
                        !dayObj.isCurrentMonth ? 'bg-gray-50' : ''
                      } ${today ? 'bg-blue-50' : ''}`}
                    >
                      <div className={`text-sm font-semibold mb-1 ${
                        !dayObj.isCurrentMonth ? 'text-gray-400' :
                        today ? 'text-blue-600' : 'text-gray-900'
                      }`}>
                        {dayObj.date.getDate()}
                      </div>
                      <div className="space-y-1">
                        {daySessions.slice(0, 3).map((session) => (
                          <button
                            key={session.id}
                            onClick={() => handleSessionClick(session)}
                            className={`w-full text-left px-2 py-1 rounded text-xs hover:shadow-sm transition-all ${
                              session.type === 'upcoming'
                                ? 'bg-blue-100 border border-blue-200 hover:bg-blue-200'
                                : 'bg-gray-100 border border-gray-200 hover:bg-gray-200'
                            }`}
                          >
                            <p className="font-medium text-gray-900 line-clamp-1">
                              {session.time}
                            </p>
                            <p className="text-gray-600 line-clamp-1">
                              {session.topic}
                            </p>
                          </button>
                        ))}
                        {daySessions.length > 3 && (
                          <p className="text-xs text-gray-500 pl-2">
                            +{daySessions.length - 3} more
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-100 border border-blue-200 rounded" />
            <span className="text-gray-700">Upcoming Sessions</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-100 border border-gray-200 rounded" />
            <span className="text-gray-700">Past Sessions</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-50 border border-blue-200 rounded" />
            <span className="text-gray-700">Today</span>
          </div>
        </div>
      </div>

      {/* Session Detail Modal */}
      {detailModalOpen && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{selectedSession.topic}</h2>
                <p className="text-sm text-gray-600 mt-1">{selectedSession.groupName}</p>
              </div>
              <button
                onClick={() => setDetailModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {new Date(selectedSession.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-900">
                      {selectedSession.time} ({selectedSession.duration} minutes)
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-900">{selectedSession.scholars} scholars enrolled</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${getRoleColor(selectedSession.mentorRole)}`}>
                    {selectedSession.mentorRole === 'lead' ? 'Lead Mentor' :
                     selectedSession.mentorRole === 'co-mentor' ? 'Co-Mentor' : 'Guest Speaker'}
                  </span>
                  {selectedSession.type === 'past' && selectedSession.hasNotes && (
                    <span className="text-xs px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      Notes Added
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {selectedSession.type === 'upcoming' ? (
                  <>
                    <a
                      href={`/meeting/join?session=${selectedSession.id}`}
                      className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <Video className="w-4 h-4" />
                      Join Session
                    </a>
                    <button
                      onClick={handleUploadResource}
                      className="w-full px-4 py-3 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <Upload className="w-4 h-4" />
                      Upload Session Materials
                    </button>
                  </>
                ) : (
                  <>
                    {!selectedSession.hasNotes && (
                      <button
                        onClick={handleAddNotes}
                        className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                        <FileText className="w-4 h-4" />
                        Add Session Notes
                      </button>
                    )}
                    {selectedSession.hasNotes && (
                      <button className="w-full px-4 py-3 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
                        <FileText className="w-4 h-4" />
                        View Session Notes
                      </button>
                    )}
                    <button
                      onClick={handleUploadResource}
                      className="w-full px-4 py-3 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <Upload className="w-4 h-4" />
                      Upload Additional Resources
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Notes Modal */}
      {notesModalOpen && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Add Session Notes</h2>
                <p className="text-sm text-gray-600 mt-1">{selectedSession.topic}</p>
              </div>
              <button
                onClick={() => setNotesModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Key Discussion Points
                </label>
                <textarea
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Summarize key points discussed during the session..."
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Action Items
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="List any action items or follow-ups for scholars..."
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Attendance ({selectedSession.scholars} scholars)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-700">Present</span>
                    <input
                      type="number"
                      className="w-20 px-3 py-1 border border-gray-300 rounded text-sm"
                      defaultValue={selectedSession.scholars}
                      max={selectedSession.scholars}
                      min={0}
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-700">Absent</span>
                    <input
                      type="number"
                      className="w-20 px-3 py-1 border border-gray-300 rounded text-sm"
                      defaultValue={0}
                      max={selectedSession.scholars}
                      min={0}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setNotesModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setNotesModalOpen(false)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  Save Notes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Resource Modal */}
      {resourceModalOpen && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Upload Resource</h2>
                <p className="text-sm text-gray-600 mt-1">{selectedSession.groupName}</p>
              </div>
              <button
                onClick={() => setResourceModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Resource Title
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter resource title"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe the resource and how scholars should use it..."
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Session Materials</option>
                  <option>Reading Materials</option>
                  <option>Templates & Examples</option>
                  <option>Additional Resources</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  File Upload
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-1">
                    <span className="text-blue-600 font-medium">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">PDF, DOC, PPT, or ZIP (max. 25MB)</p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setResourceModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setResourceModalOpen(false)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Upload Resource
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </MentorLayout>
  );
}
