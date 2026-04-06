import { AdminLayout } from '@/app/components/AdminLayout';
import { useState } from 'react';
import {
  Calendar, Users, AlertCircle, Plus, Search, Filter, ChevronDown,
  Eye, Edit, UserCheck, Paperclip, XCircle, X, CheckCircle, Clock,
  MapPin, Globe, Video, FileText, Upload, Trash2, Send, Bell,
  Download, ChevronRight, TrendingUp, ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';

type EventType = 'Workshop' | 'Webinar' | 'Talk' | 'Orientation' | 'Q&A Session' | 'Panel Discussion';
type EventAudience = 'All' | 'Mentors' | 'Mentees' | 'Applicants' | 'Community';
type EventStatus = 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';
type PlatformType = 'Zoom' | 'Google Meet' | 'In-Person' | 'YouTube Live' | 'Other';

interface EventResource {
  id: string;
  name: string;
  type: 'PDF' | 'Video' | 'Link' | 'Document';
  url: string;
  uploadedBy: string;
  uploadedDate: string;
}

interface Event {
  id: string;
  title: string;
  type: EventType;
  description: string;
  date: string;
  time: string;
  duration: string;
  audience: EventAudience;
  registrations: number;
  capacity: number;
  status: EventStatus;
  platform: PlatformType;
  platformLink?: string;
  speakers: string[];
  linkedProgram?: string;
  resources: EventResource[];
  announcements: string[];
  needsAttention?: boolean;
  attendanceRate?: number;
}

export default function EventsResourcesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [typeFilter, setTypeFilter] = useState('all');
  const [audienceFilter, setAudienceFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [programFilter, setProgramFilter] = useState('all');

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showRegistrationsModal, setShowRegistrationsModal] = useState(false);
  const [showResourceModal, setShowResourceModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [viewingEventDetail, setViewingEventDetail] = useState<string | null>(null);

  // Form states
  const [eventTitle, setEventTitle] = useState('');
  const [eventType, setEventType] = useState<EventType>('Workshop');
  const [eventDescription, setEventDescription] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [eventDuration, setEventDuration] = useState('');
  const [eventAudience, setEventAudience] = useState<EventAudience>('All');
  const [eventCapacity, setEventCapacity] = useState('');
  const [eventPlatform, setEventPlatform] = useState<PlatformType>('Zoom');
  const [eventPlatformLink, setEventPlatformLink] = useState('');
  const [eventSpeakers, setEventSpeakers] = useState('');
  const [eventLinkedProgram, setEventLinkedProgram] = useState('');

  // Resource upload states
  const [resourceFile, setResourceFile] = useState<File | null>(null);
  const [resourceName, setResourceName] = useState('');
  const [resourceType, setResourceType] = useState<'PDF' | 'Video' | 'Link' | 'Document'>('PDF');
  const [resourceUrl, setResourceUrl] = useState('');

  // Announcement state
  const [announcementText, setAnnouncementText] = useState('');

  // Cancel event state
  const [cancelReason, setCancelReason] = useState('');

  // Toast notification
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Mock data
  const events: Event[] = [
    {
      id: 'e1',
      title: 'PhD Application Workshop',
      type: 'Workshop',
      description: 'Comprehensive workshop on preparing PhD applications for top universities',
      date: '2026-02-05',
      time: '18:00',
      duration: '2 hours',
      audience: 'Mentees',
      registrations: 156,
      capacity: 200,
      status: 'Upcoming',
      platform: 'Zoom',
      platformLink: 'https://zoom.us/j/123456789',
      speakers: ['Dr. Anjali Verma', 'Prof. Rahul Mehta'],
      linkedProgram: 'One-to-One Mentoring',
      resources: [
        {
          id: 'r1',
          name: 'Application Checklist',
          type: 'PDF',
          url: '#',
          uploadedBy: 'Admin',
          uploadedDate: '2026-01-20'
        }
      ],
      announcements: ['Please prepare questions in advance'],
      needsAttention: false,
      attendanceRate: 0
    },
    {
      id: 'e2',
      title: 'New Mentor Orientation',
      type: 'Orientation',
      description: 'Onboarding session for newly approved mentors',
      date: '2026-01-28',
      time: '19:00',
      duration: '1.5 hours',
      audience: 'Mentors',
      registrations: 24,
      capacity: 30,
      status: 'Upcoming',
      platform: 'Google Meet',
      platformLink: 'https://meet.google.com/xyz-abcd-123',
      speakers: ['Admin Team'],
      linkedProgram: 'One-to-One Mentoring',
      resources: [
        {
          id: 'r2',
          name: 'Mentor Handbook',
          type: 'PDF',
          url: '#',
          uploadedBy: 'Admin',
          uploadedDate: '2026-01-15'
        },
        {
          id: 'r3',
          name: 'Platform Demo Video',
          type: 'Video',
          url: '#',
          uploadedBy: 'Admin',
          uploadedDate: '2026-01-15'
        }
      ],
      announcements: [],
      needsAttention: true,
      attendanceRate: 0
    },
    {
      id: 'e3',
      title: 'Research Methodology Webinar',
      type: 'Webinar',
      description: 'Introduction to qualitative and quantitative research methods',
      date: '2026-01-25',
      time: '17:30',
      duration: '90 minutes',
      audience: 'All',
      registrations: 312,
      capacity: 500,
      status: 'Upcoming',
      platform: 'YouTube Live',
      platformLink: 'https://youtube.com/live/abcd123',
      speakers: ['Dr. Priya Sharma', 'Dr. Arun Kumar'],
      linkedProgram: 'Group Mentoring - CS Track',
      resources: [],
      announcements: ['Recording will be available', 'Q&A session at the end'],
      needsAttention: false,
      attendanceRate: 0
    },
    {
      id: 'e4',
      title: 'Career Panel Discussion',
      type: 'Panel Discussion',
      description: 'Industry experts discuss career paths after graduate studies',
      date: '2026-01-20',
      time: '18:00',
      duration: '2 hours',
      audience: 'All',
      registrations: 189,
      capacity: 200,
      status: 'Completed',
      platform: 'Zoom',
      speakers: ['Dr. Kavita Desai', 'Dr. Suresh Iyer', 'Dr. Meera Patel'],
      linkedProgram: 'Group Mentoring - Economics Track',
      resources: [
        {
          id: 'r4',
          name: 'Career Pathways Guide',
          type: 'PDF',
          url: '#',
          uploadedBy: 'Admin',
          uploadedDate: '2026-01-18'
        },
        {
          id: 'r5',
          name: 'Panel Recording',
          type: 'Video',
          url: '#',
          uploadedBy: 'Admin',
          uploadedDate: '2026-01-21'
        }
      ],
      announcements: ['Recording now available!'],
      needsAttention: false,
      attendanceRate: 87
    }
  ];

  const programs = [
    'One-to-One Mentoring',
    'Group Mentoring - CS Track',
    'Group Mentoring - Economics Track',
    'Application Prep Workshop'
  ];

  // Stats
  const stats = {
    upcomingEvents: events.filter(e => e.status === 'Upcoming').length,
    thisMonth: events.filter(e => {
      const eventDate = new Date(e.date);
      const now = new Date();
      return eventDate.getMonth() === now.getMonth() && eventDate.getFullYear() === now.getFullYear();
    }).length,
    totalRegistrations: events.reduce((sum, e) => sum + e.registrations, 0),
    needsAttention: events.filter(e => e.needsAttention).length
  };

  // Filtering logic
  const filteredEvents = events.filter(e => {
    if (typeFilter !== 'all' && e.type !== typeFilter) return false;
    if (audienceFilter !== 'all' && e.audience !== audienceFilter) return false;
    if (statusFilter !== 'all' && e.status !== statusFilter) return false;
    if (programFilter !== 'all' && e.linkedProgram !== programFilter) return false;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        e.title.toLowerCase().includes(query) ||
        e.description.toLowerCase().includes(query) ||
        e.speakers.some(s => s.toLowerCase().includes(query))
      );
    }
    
    return true;
  });

  const getStatusColor = (status: EventStatus) => {
    switch (status) {
      case 'Upcoming':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Ongoing':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Completed':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'Cancelled':
        return 'bg-red-100 text-red-700 border-red-200';
    }
  };

  const getPlatformIcon = (platform: PlatformType) => {
    switch (platform) {
      case 'Zoom':
      case 'Google Meet':
        return <Video className="w-4 h-4" />;
      case 'In-Person':
        return <MapPin className="w-4 h-4" />;
      case 'YouTube Live':
        return <Globe className="w-4 h-4" />;
      default:
        return <Globe className="w-4 h-4" />;
    }
  };

  // Handler functions
  const handleCreateEvent = () => {
    if (!eventTitle || !eventDate || !eventTime || !eventCapacity) {
      showToast('Please fill in all required fields');
      return;
    }
    showToast(`Event "${eventTitle}" created successfully`);
    setShowCreateModal(false);
    resetEventForm();
  };

  const handleEditEvent = () => {
    if (!eventTitle || !eventDate || !eventTime) {
      showToast('Please fill in all required fields');
      return;
    }
    showToast(`Event "${eventTitle}" updated successfully`);
    setShowEditModal(false);
    setSelectedEvent(null);
    resetEventForm();
  };

  const handleAddResource = () => {
    if (!resourceName || (!resourceFile && !resourceUrl)) {
      showToast('Please provide resource name and file/URL');
      return;
    }
    showToast(`Resource "${resourceName}" added successfully`);
    setShowResourceModal(false);
    resetResourceForm();
  };

  const handleSendAnnouncement = () => {
    if (!announcementText.trim()) {
      showToast('Please enter announcement text');
      return;
    }
    showToast('Announcement sent to all registrants');
    setShowAnnouncementModal(false);
    setAnnouncementText('');
  };

  const handleCancelEvent = () => {
    if (!cancelReason.trim()) {
      showToast('Please provide a cancellation reason');
      return;
    }
    showToast(`Event cancelled. Notifications sent to ${selectedEvent?.registrations} registrants`);
    setShowCancelModal(false);
    setCancelReason('');
    setSelectedEvent(null);
  };

  const resetEventForm = () => {
    setEventTitle('');
    setEventType('Workshop');
    setEventDescription('');
    setEventDate('');
    setEventTime('');
    setEventDuration('');
    setEventAudience('All');
    setEventCapacity('');
    setEventPlatform('Zoom');
    setEventPlatformLink('');
    setEventSpeakers('');
    setEventLinkedProgram('');
  };

  const resetResourceForm = () => {
    setResourceFile(null);
    setResourceName('');
    setResourceType('PDF');
    setResourceUrl('');
  };

  const openEditModal = (event: Event) => {
    setSelectedEvent(event);
    setEventTitle(event.title);
    setEventType(event.type);
    setEventDescription(event.description);
    setEventDate(event.date);
    setEventTime(event.time);
    setEventDuration(event.duration);
    setEventAudience(event.audience);
    setEventCapacity(event.capacity.toString());
    setEventPlatform(event.platform);
    setEventPlatformLink(event.platformLink || '');
    setEventSpeakers(event.speakers.join(', '));
    setEventLinkedProgram(event.linkedProgram || '');
    setShowEditModal(true);
  };

  const openResourceModal = (event: Event) => {
    setSelectedEvent(event);
    setShowResourceModal(true);
  };

  const openAnnouncementModal = (event: Event) => {
    setSelectedEvent(event);
    setShowAnnouncementModal(true);
  };

  const openCancelModal = (event: Event) => {
    setSelectedEvent(event);
    setShowCancelModal(true);
  };

  const openRegistrationsModal = (event: Event) => {
    setSelectedEvent(event);
    setShowRegistrationsModal(true);
  };

  // If viewing event detail, show detail page
  if (viewingEventDetail) {
    const event = events.find(e => e.id === viewingEventDetail);
    if (!event) {
      setViewingEventDetail(null);
      return null;
    }

    return (
      <AdminLayout>
        <div className="p-6 max-w-[1400px] mx-auto">
          {/* Toast Notification */}
          {toastMessage && (
            <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
              <CheckCircle className="w-5 h-5" />
              <span>{toastMessage}</span>
            </div>
          )}

          {/* Back Button */}
          <button
            onClick={() => setViewingEventDetail(null)}
            className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            Back to Events
          </button>

          {/* Event Header */}
          <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h1 className="text-3xl font-bold text-gray-900">{event.title}</h1>
                  <span className={`px-3 py-1 text-sm font-semibold rounded-full border ${getStatusColor(event.status)}`}>
                    {event.status}
                  </span>
                </div>
                <p className="text-gray-600 text-lg mb-4">{event.description}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Date</p>
                      <p className="font-semibold">{new Date(event.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-700">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Time</p>
                      <p className="font-semibold">{event.time} ({event.duration})</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-700">
                    {getPlatformIcon(event.platform)}
                    <div>
                      <p className="text-xs text-gray-500">Platform</p>
                      <p className="font-semibold">{event.platform}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-700">
                    <Users className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Audience</p>
                      <p className="font-semibold">{event.audience}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-2 ml-6">
                <button
                  onClick={() => openEditModal(event)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit Event
                </button>
                {event.status === 'Upcoming' && (
                  <button
                    onClick={() => openCancelModal(event)}
                    className="px-4 py-2 border-2 border-red-600 text-red-600 rounded-lg hover:bg-red-50 font-semibold flex items-center gap-2"
                  >
                    <XCircle className="w-4 h-4" />
                    Cancel Event
                  </button>
                )}
              </div>
            </div>

            {/* Speakers */}
            {event.speakers.length > 0 && (
              <div className="pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Speakers</h3>
                <div className="flex flex-wrap gap-2">
                  {event.speakers.map((speaker, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium border border-purple-200">
                      {speaker}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Platform Link */}
            {event.platformLink && event.status === 'Upcoming' && (
              <div className="pt-6 border-t border-gray-200 mt-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Join Link</h3>
                <a
                  href={event.platformLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2"
                >
                  {event.platformLink}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>

          {/* Registration & Attendance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{event.registrations}</p>
              <p className="text-sm font-semibold text-gray-700">Total Registrations</p>
              <p className="text-xs text-gray-500 mt-1">
                {Math.round((event.registrations / event.capacity) * 100)}% of capacity
              </p>
              <div className="mt-3 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${Math.min((event.registrations / event.capacity) * 100, 100)}%` }}
                />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <UserCheck className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">
                {event.status === 'Completed' ? `${event.attendanceRate}%` : '-'}
              </p>
              <p className="text-sm font-semibold text-gray-700">Attendance Rate</p>
              <p className="text-xs text-gray-500 mt-1">
                {event.status === 'Completed' ? 'Event completed' : 'Available after event'}
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Paperclip className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{event.resources.length}</p>
              <p className="text-sm font-semibold text-gray-700">Event Resources</p>
              <button
                onClick={() => openResourceModal(event)}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium mt-2"
              >
                + Add Resource
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button
                onClick={() => openRegistrationsModal(event)}
                className="p-4 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-left group"
              >
                <Users className="w-5 h-5 text-gray-600 group-hover:text-blue-600 mb-2" />
                <p className="font-semibold text-gray-900 group-hover:text-blue-900">Manage Registrations</p>
                <p className="text-xs text-gray-500 mt-1">View & export attendee list</p>
              </button>

              <button
                onClick={() => openResourceModal(event)}
                className="p-4 border-2 border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all text-left group"
              >
                <Paperclip className="w-5 h-5 text-gray-600 group-hover:text-green-600 mb-2" />
                <p className="font-semibold text-gray-900 group-hover:text-green-900">Add Resources</p>
                <p className="text-xs text-gray-500 mt-1">Upload event materials</p>
              </button>

              <button
                onClick={() => openAnnouncementModal(event)}
                className="p-4 border-2 border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all text-left group"
              >
                <Bell className="w-5 h-5 text-gray-600 group-hover:text-purple-600 mb-2" />
                <p className="font-semibold text-gray-900 group-hover:text-purple-900">Send Announcement</p>
                <p className="text-xs text-gray-500 mt-1">Notify all registrants</p>
              </button>

              <button
                onClick={() => openEditModal(event)}
                className="p-4 border-2 border-gray-300 rounded-lg hover:border-amber-500 hover:bg-amber-50 transition-all text-left group"
              >
                <Edit className="w-5 h-5 text-gray-600 group-hover:text-amber-600 mb-2" />
                <p className="font-semibold text-gray-900 group-hover:text-amber-900">Edit Event</p>
                <p className="text-xs text-gray-500 mt-1">Update event details</p>
              </button>
            </div>
          </div>

          {/* Event Resources */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Paperclip className="w-5 h-5" />
                Event Resources
              </h2>
              <button
                onClick={() => openResourceModal(event)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Upload Resource
              </button>
            </div>

            {event.resources.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-900 font-semibold mb-2">No resources yet</p>
                <p className="text-sm text-gray-500 mb-4">Add materials for attendees to access</p>
                <button
                  onClick={() => openResourceModal(event)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold inline-flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Upload First Resource
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {event.resources.map((resource) => (
                  <div key={resource.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        {resource.type === 'Video' ? (
                          <Video className="w-5 h-5 text-blue-600" />
                        ) : (
                          <FileText className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{resource.name}</p>
                        <p className="text-xs text-gray-500">
                          Uploaded by {resource.uploadedBy} on {new Date(resource.uploadedDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => showToast(`Downloading ${resource.name}...`)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="Download"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to delete "${resource.name}"?`)) {
                            showToast(`Resource "${resource.name}" deleted successfully`);
                          }
                        }}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Announcements */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Announcements
              </h2>
              <button
                onClick={() => openAnnouncementModal(event)}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Send Announcement
              </button>
            </div>

            {event.announcements.length === 0 ? (
              <div className="text-center py-12">
                <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-900 font-semibold mb-2">No announcements yet</p>
                <p className="text-sm text-gray-500 mb-4">Send updates to all registrants</p>
              </div>
            ) : (
              <div className="space-y-3">
                {event.announcements.map((announcement, idx) => (
                  <div key={idx} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-gray-900">{announcement}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Modals for Event Detail View */}
          {showEditModal && selectedEvent && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowEditModal(false)}>
              <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">Edit Event</h2>
                    <button onClick={() => setShowEditModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Event Title <span className="text-red-600">*</span></label>
                    <input type="text" value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Event Type</label>
                      <select value={eventType} onChange={(e) => setEventType(e.target.value as EventType)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                        <option value="Workshop">Workshop</option>
                        <option value="Webinar">Webinar</option>
                        <option value="Talk">Talk</option>
                        <option value="Orientation">Orientation</option>
                        <option value="Q&A Session">Q&A Session</option>
                        <option value="Panel Discussion">Panel Discussion</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Audience</label>
                      <select value={eventAudience} onChange={(e) => setEventAudience(e.target.value as EventAudience)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                        <option value="All">All</option>
                        <option value="Mentors">Mentors</option>
                        <option value="Mentees">Mentees</option>
                        <option value="Applicants">Applicants</option>
                        <option value="Community">Community</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                    <textarea value={eventDescription} onChange={(e) => setEventDescription(e.target.value)} rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                      <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Time</label>
                      <input type="time" value={eventTime} onChange={(e) => setEventTime(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Duration</label>
                      <input type="text" value={eventDuration} onChange={(e) => setEventDuration(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                  </div>
                </div>
                <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                  <button onClick={() => setShowEditModal(false)} className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold">Cancel</button>
                  <button onClick={handleEditEvent} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">Save Changes</button>
                </div>
              </div>
            </div>
          )}

          {showResourceModal && selectedEvent && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowResourceModal(false)}>
              <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Add Event Resource</h2>
                      <p className="text-sm text-gray-600 mt-1">{selectedEvent.title}</p>
                    </div>
                    <button onClick={() => setShowResourceModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Resource Type</label>
                    <select value={resourceType} onChange={(e) => setResourceType(e.target.value as 'PDF' | 'Video' | 'Link' | 'Document')} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                      <option value="PDF">PDF Document</option>
                      <option value="Document">Document</option>
                      <option value="Video">Video</option>
                      <option value="Link">External Link</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Resource Name <span className="text-red-600">*</span></label>
                    <input type="text" value={resourceName} onChange={(e) => setResourceName(e.target.value)} placeholder="e.g., Workshop Slides" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                  </div>
                  {resourceType === 'Link' ? (
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">URL <span className="text-red-600">*</span></label>
                      <input type="url" value={resourceUrl} onChange={(e) => setResourceUrl(e.target.value)} placeholder="https://..." className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Upload File <span className="text-red-600">*</span></label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <input type="file" onChange={(e) => { if (e.target.files && e.target.files[0]) { setResourceFile(e.target.files[0]); } }} className="hidden" id="resource-upload-modal" />
                        <label htmlFor="resource-upload-modal" className="cursor-pointer">
                          <span className="text-blue-600 font-medium">Click to upload</span>
                          <span className="text-gray-500"> or drag and drop</span>
                        </label>
                        {resourceFile && (
                          <div className="mt-4 p-3 bg-blue-50 rounded-lg inline-flex items-center gap-2">
                            <FileText className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-medium text-blue-900">{resourceFile.name}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                  <button onClick={() => setShowResourceModal(false)} className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold">Cancel</button>
                  <button onClick={handleAddResource} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">Add Resource</button>
                </div>
              </div>
            </div>
          )}

          {showRegistrationsModal && selectedEvent && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowRegistrationsModal(false)}>
              <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Manage Registrations</h2>
                      <p className="text-sm text-gray-600 mt-1">{selectedEvent.title}</p>
                    </div>
                    <button onClick={() => setShowRegistrationsModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-blue-900">{selectedEvent.registrations}</p>
                        <p className="text-sm text-blue-700">Total Registrations</p>
                      </div>
                      <button onClick={() => showToast('Registration list exported')} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Export List
                      </button>
                    </div>
                  </div>
                  {selectedEvent.registrations === 0 ? (
                    <div className="text-center py-12">
                      <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-900 font-semibold mb-2">No registrations yet</p>
                      <p className="text-sm text-gray-500">Registrations will appear here</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {Array.from({ length: Math.min(selectedEvent.registrations, 5) }).map((_, idx) => (
                        <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                              {String.fromCharCode(65 + idx)}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">Participant {idx + 1}</p>
                              <p className="text-xs text-gray-500">participant{idx + 1}@example.com</p>
                            </div>
                          </div>
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold border border-green-200">Confirmed</span>
                        </div>
                      ))}
                      {selectedEvent.registrations > 5 && (
                        <p className="text-center text-sm text-gray-500 py-2">+ {selectedEvent.registrations - 5} more registrants</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {showAnnouncementModal && selectedEvent && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowAnnouncementModal(false)}>
              <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
                <div className="border-b border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Send Announcement</h2>
                      <p className="text-sm text-gray-600 mt-1">This will notify all {selectedEvent.registrations} registrants</p>
                    </div>
                    <button onClick={() => setShowAnnouncementModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Announcement Message <span className="text-red-600">*</span></label>
                  <textarea value={announcementText} onChange={(e) => setAnnouncementText(e.target.value)} placeholder="Type your announcement here..." rows={6} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                  <button onClick={() => setShowAnnouncementModal(false)} className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold">Cancel</button>
                  <button onClick={handleSendAnnouncement} className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Send Announcement
                  </button>
                </div>
              </div>
            </div>
          )}

          {showCancelModal && selectedEvent && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowCancelModal(false)}>
              <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
                <div className="border-b border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">Cancel Event</h2>
                    <button onClick={() => setShowCancelModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <p className="text-red-900 font-semibold mb-1">⚠️ Warning</p>
                    <p className="text-sm text-red-700">This will cancel "{selectedEvent.title}" and send cancellation notifications to all {selectedEvent.registrations} registrants.</p>
                  </div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Cancellation Reason <span className="text-red-600">*</span></label>
                  <textarea value={cancelReason} onChange={(e) => setCancelReason(e.target.value)} placeholder="Please provide a reason for cancellation..." rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500" />
                </div>
                <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                  <button onClick={() => setShowCancelModal(false)} className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold">Keep Event</button>
                  <button onClick={handleCancelEvent} className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold">Cancel Event</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </AdminLayout>
    );
  }

  // Main Events List Page
  return (
    <AdminLayout>
      <div className="p-6 max-w-[1600px] mx-auto">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
            <CheckCircle className="w-5 h-5" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Events & Resources</h1>
          <p className="text-gray-600">Create and manage academic events, workshops, and webinars</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.upcomingEvents}</p>
            <p className="text-sm font-semibold text-gray-700">Upcoming Events</p>
            <p className="text-xs text-gray-500 mt-1">Scheduled ahead</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.thisMonth}</p>
            <p className="text-sm font-semibold text-gray-700">This Month</p>
            <p className="text-xs text-gray-500 mt-1">January 2026</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.totalRegistrations}</p>
            <p className="text-sm font-semibold text-gray-700">Total Registrations</p>
            <p className="text-xs text-gray-500 mt-1">Across all events</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-amber-100 rounded-lg">
                <AlertCircle className="w-6 h-6 text-amber-600" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.needsAttention}</p>
            <p className="text-sm font-semibold text-gray-700">Needs Attention</p>
            <p className="text-xs text-gray-500 mt-1">Low registrations</p>
          </div>
        </div>

        {/* Action Bar */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Event
          </button>
        </div>

        {/* Filters Bar */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="relative flex-1 min-w-[250px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events by title, description, or speaker..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2.5 rounded-lg border font-medium flex items-center gap-2 transition-colors ${
                showFilters ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Filter className="w-4 h-4" />
              Filters
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {(typeFilter !== 'all' || audienceFilter !== 'all' || statusFilter !== 'all' || programFilter !== 'all' || searchQuery) && (
              <button
                onClick={() => {
                  setTypeFilter('all');
                  setAudienceFilter('all');
                  setStatusFilter('all');
                  setProgramFilter('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
              >
                Clear All
              </button>
            )}
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-200">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Event Type</label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Types</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Webinar">Webinar</option>
                  <option value="Talk">Talk</option>
                  <option value="Orientation">Orientation</option>
                  <option value="Q&A Session">Q&A Session</option>
                  <option value="Panel Discussion">Panel Discussion</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Audience</label>
                <select
                  value={audienceFilter}
                  onChange={(e) => setAudienceFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Audiences</option>
                  <option value="All">All</option>
                  <option value="Mentors">Mentors</option>
                  <option value="Mentees">Mentees</option>
                  <option value="Applicants">Applicants</option>
                  <option value="Community">Community</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="Upcoming">Upcoming</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Program</label>
                <select
                  value={programFilter}
                  onChange={(e) => setProgramFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Programs</option>
                  {programs.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredEvents.length}</span> of <span className="font-semibold text-gray-900">{events.length}</span> events
          </p>
        </div>

        {/* Events List */}
        {filteredEvents.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-16 text-center">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-900 font-semibold mb-2">
              {searchQuery || typeFilter !== 'all' || audienceFilter !== 'all' || statusFilter !== 'all' || programFilter !== 'all'
                ? 'No events found'
                : 'No events yet'}
            </p>
            <p className="text-sm text-gray-500 mb-4">
              {searchQuery || typeFilter !== 'all' || audienceFilter !== 'all' || statusFilter !== 'all' || programFilter !== 'all'
                ? 'Try adjusting your filters or search criteria'
                : 'Create your first event to get started'}
            </p>
            {!searchQuery && typeFilter === 'all' && audienceFilter === 'all' && statusFilter === 'all' && programFilter === 'all' && (
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Create First Event
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
                      {event.needsAttention && (
                        <AlertCircle className="w-5 h-5 text-amber-600" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{event.description}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${getStatusColor(event.status)}`}>
                        {event.status}
                      </span>
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-full border bg-purple-100 text-purple-700 border-purple-200">
                        {event.type}
                      </span>
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-full border bg-blue-100 text-blue-700 border-blue-200">
                        {event.audience}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>{new Date(event.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    {getPlatformIcon(event.platform)}
                    <span>{event.platform}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span>{event.registrations}/{event.capacity}</span>
                  </div>
                </div>

                {event.speakers.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-700 mb-2">Speakers</p>
                    <p className="text-sm text-gray-600">{event.speakers.join(', ')}</p>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewingEventDetail(event.id)}
                    className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-sm flex items-center justify-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    View Event
                  </button>
                  <button
                    onClick={() => openEditModal(event)}
                    className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => openRegistrationsModal(event)}
                    className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    title="Manage Registrations"
                  >
                    <UserCheck className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => openResourceModal(event)}
                    className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    title="Add Resources"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>
                  {event.status === 'Upcoming' && (
                    <button
                      onClick={() => openCancelModal(event)}
                      className="p-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50"
                      title="Cancel Event"
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Create Event Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowCreateModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Create Event</h2>
                  <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Event Title <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    placeholder="e.g., PhD Application Workshop"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Event Type <span className="text-red-600">*</span>
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value as EventType)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Workshop">Workshop</option>
                      <option value="Webinar">Webinar</option>
                      <option value="Talk">Talk</option>
                      <option value="Orientation">Orientation</option>
                      <option value="Q&A Session">Q&A Session</option>
                      <option value="Panel Discussion">Panel Discussion</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Audience <span className="text-red-600">*</span>
                    </label>
                    <select
                      value={eventAudience}
                      onChange={(e) => setEventAudience(e.target.value as EventAudience)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="All">All</option>
                      <option value="Mentors">Mentors</option>
                      <option value="Mentees">Mentees</option>
                      <option value="Applicants">Applicants</option>
                      <option value="Community">Community</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    value={eventDescription}
                    onChange={(e) => setEventDescription(e.target.value)}
                    placeholder="Describe the event..."
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Date <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Time <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="time"
                      value={eventTime}
                      onChange={(e) => setEventTime(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Duration
                    </label>
                    <input
                      type="text"
                      value={eventDuration}
                      onChange={(e) => setEventDuration(e.target.value)}
                      placeholder="e.g., 2 hours"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Platform <span className="text-red-600">*</span>
                    </label>
                    <select
                      value={eventPlatform}
                      onChange={(e) => setEventPlatform(e.target.value as PlatformType)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Zoom">Zoom</option>
                      <option value="Google Meet">Google Meet</option>
                      <option value="YouTube Live">YouTube Live</option>
                      <option value="In-Person">In-Person</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Capacity <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="number"
                      value={eventCapacity}
                      onChange={(e) => setEventCapacity(e.target.value)}
                      placeholder="e.g., 200"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Platform Link
                  </label>
                  <input
                    type="url"
                    value={eventPlatformLink}
                    onChange={(e) => setEventPlatformLink(e.target.value)}
                    placeholder="e.g., https://zoom.us/j/123456789"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Speakers (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={eventSpeakers}
                    onChange={(e) => setEventSpeakers(e.target.value)}
                    placeholder="e.g., Dr. Anjali Verma, Prof. Rahul Mehta"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Link to Program (optional)
                  </label>
                  <select
                    value={eventLinkedProgram}
                    onChange={(e) => setEventLinkedProgram(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">None</option>
                    {programs.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateEvent}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                >
                  Create Event
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Event Modal */}
        {showEditModal && selectedEvent && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowEditModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Edit Event</h2>
                  <button onClick={() => setShowEditModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Event Title <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Event Type</label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value as EventType)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Workshop">Workshop</option>
                      <option value="Webinar">Webinar</option>
                      <option value="Talk">Talk</option>
                      <option value="Orientation">Orientation</option>
                      <option value="Q&A Session">Q&A Session</option>
                      <option value="Panel Discussion">Panel Discussion</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Audience</label>
                    <select
                      value={eventAudience}
                      onChange={(e) => setEventAudience(e.target.value as EventAudience)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="All">All</option>
                      <option value="Mentors">Mentors</option>
                      <option value="Mentees">Mentees</option>
                      <option value="Applicants">Applicants</option>
                      <option value="Community">Community</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                  <textarea
                    value={eventDescription}
                    onChange={(e) => setEventDescription(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Time</label>
                    <input
                      type="time"
                      value={eventTime}
                      onChange={(e) => setEventTime(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Duration</label>
                    <input
                      type="text"
                      value={eventDuration}
                      onChange={(e) => setEventDuration(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Platform</label>
                    <select
                      value={eventPlatform}
                      onChange={(e) => setEventPlatform(e.target.value as PlatformType)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Zoom">Zoom</option>
                      <option value="Google Meet">Google Meet</option>
                      <option value="YouTube Live">YouTube Live</option>
                      <option value="In-Person">In-Person</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Capacity</label>
                    <input
                      type="number"
                      value={eventCapacity}
                      onChange={(e) => setEventCapacity(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Platform Link</label>
                  <input
                    type="url"
                    value={eventPlatformLink}
                    onChange={(e) => setEventPlatformLink(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Speakers</label>
                  <input
                    type="text"
                    value={eventSpeakers}
                    onChange={(e) => setEventSpeakers(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEditEvent}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Manage Registrations Modal */}
        {showRegistrationsModal && selectedEvent && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowRegistrationsModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Manage Registrations</h2>
                    <p className="text-sm text-gray-600 mt-1">{selectedEvent.title}</p>
                  </div>
                  <button onClick={() => setShowRegistrationsModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-blue-900">{selectedEvent.registrations}</p>
                      <p className="text-sm text-blue-700">Total Registrations</p>
                    </div>
                    <button
                      onClick={() => showToast('Registration list exported')}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Export List
                    </button>
                  </div>
                </div>

                {selectedEvent.registrations === 0 ? (
                  <div className="text-center py-12">
                    <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-900 font-semibold mb-2">No registrations yet</p>
                    <p className="text-sm text-gray-500">Registrations will appear here</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* Mock registration list */}
                    {Array.from({ length: Math.min(selectedEvent.registrations, 5) }).map((_, idx) => (
                      <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                            {String.fromCharCode(65 + idx)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Participant {idx + 1}</p>
                            <p className="text-xs text-gray-500">participant{idx + 1}@example.com</p>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold border border-green-200">
                          Confirmed
                        </span>
                      </div>
                    ))}
                    {selectedEvent.registrations > 5 && (
                      <p className="text-center text-sm text-gray-500 py-2">
                        + {selectedEvent.registrations - 5} more registrants
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Add Resource Modal */}
        {showResourceModal && selectedEvent && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowResourceModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Add Event Resource</h2>
                    <p className="text-sm text-gray-600 mt-1">{selectedEvent.title}</p>
                  </div>
                  <button onClick={() => setShowResourceModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Resource Type
                  </label>
                  <select
                    value={resourceType}
                    onChange={(e) => setResourceType(e.target.value as 'PDF' | 'Video' | 'Link' | 'Document')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="PDF">PDF Document</option>
                    <option value="Document">Document</option>
                    <option value="Video">Video</option>
                    <option value="Link">External Link</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Resource Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={resourceName}
                    onChange={(e) => setResourceName(e.target.value)}
                    placeholder="e.g., Workshop Slides"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {resourceType === 'Link' ? (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      URL <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="url"
                      value={resourceUrl}
                      onChange={(e) => setResourceUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Upload File <span className="text-red-600">*</span>
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <input
                        type="file"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setResourceFile(e.target.files[0]);
                          }
                        }}
                        className="hidden"
                        id="resource-upload"
                      />
                      <label htmlFor="resource-upload" className="cursor-pointer">
                        <span className="text-blue-600 font-medium">Click to upload</span>
                        <span className="text-gray-500"> or drag and drop</span>
                      </label>
                      {resourceFile && (
                        <div className="mt-4 p-3 bg-blue-50 rounded-lg inline-flex items-center gap-2">
                          <FileText className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-900">{resourceFile.name}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowResourceModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddResource}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                >
                  Add Resource
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Send Announcement Modal */}
        {showAnnouncementModal && selectedEvent && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowAnnouncementModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Send Announcement</h2>
                    <p className="text-sm text-gray-600 mt-1">
                      This will notify all {selectedEvent.registrations} registrants
                    </p>
                  </div>
                  <button onClick={() => setShowAnnouncementModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Announcement Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  value={announcementText}
                  onChange={(e) => setAnnouncementText(e.target.value)}
                  placeholder="Type your announcement here..."
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowAnnouncementModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendAnnouncement}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Announcement
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Cancel Event Modal */}
        {showCancelModal && selectedEvent && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowCancelModal(false)}>
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Cancel Event</h2>
                  <button onClick={() => setShowCancelModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <p className="text-red-900 font-semibold mb-1">⚠️ Warning</p>
                  <p className="text-sm text-red-700">
                    This will cancel "{selectedEvent.title}" and send cancellation notifications to all {selectedEvent.registrations} registrants.
                  </p>
                </div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Cancellation Reason <span className="text-red-600">*</span>
                </label>
                <textarea
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  placeholder="Please provide a reason for cancellation..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </div>

              <div className="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowCancelModal(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold"
                >
                  Keep Event
                </button>
                <button
                  onClick={handleCancelEvent}
                  className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold"
                >
                  Cancel Event
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
