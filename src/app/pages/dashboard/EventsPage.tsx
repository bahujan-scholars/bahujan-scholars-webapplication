import { DashboardLayout } from '@/app/components/DashboardLayout';
import { 
  Calendar, Clock, Users, MapPin, Video, BookOpen, 
  Search, Filter, Plus, ExternalLink, Info, Award,
  Download, ArrowRight, CheckCircle, AlertCircle, Radio
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';

type Event = {
  id: number;
  title: string;
  type: 'Webinar' | 'Workshop' | 'Panel';
  speakers: string[];
  speakerAffiliations: string[];
  date: string;
  time: string;
  timezone: string;
  duration: string;
  seatsAvailable: number | null; // null means unlimited
  totalSeats: number | null;
  description: string;
  topic: string;
  status: 'upcoming' | 'live' | 'completed';
  isRegistered?: boolean;
};

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('upcoming');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedEventType, setSelectedEventType] = useState<string>('all');

  const events: Event[] = [
    {
      id: 1,
      title: 'AI in Academic Research: Tools and Best Practices',
      type: 'Webinar',
      speakers: ['Dr. Maya Patel', 'Prof. James Wilson'],
      speakerAffiliations: ['Stanford University', 'MIT'],
      date: '2026-01-25',
      time: '14:00',
      timezone: 'EST',
      duration: '90 min',
      seatsAvailable: null,
      totalSeats: null,
      description: 'Explore how AI tools are transforming academic research. Learn about ethical considerations, practical applications, and emerging trends in AI-assisted research across disciplines.',
      topic: 'Research Skills',
      status: 'live',
      isRegistered: true
    },
    {
      id: 2,
      title: 'PhD Interview Preparation Workshop',
      type: 'Workshop',
      speakers: ['Dr. Anika Sharma'],
      speakerAffiliations: ['Harvard University'],
      date: '2026-01-28',
      time: '16:00',
      timezone: 'EST',
      duration: '120 min',
      seatsAvailable: 12,
      totalSeats: 50,
      description: 'Interactive workshop covering all aspects of PhD interview preparation including common questions, research presentations, handling difficult scenarios, and post-interview follow-up.',
      topic: 'Graduate School',
      status: 'upcoming',
      isRegistered: false
    },
    {
      id: 3,
      title: 'Diversity, Equity & Inclusion in Academia Panel',
      type: 'Panel',
      speakers: ['Dr. Lakshmi Krishnan', 'Prof. Carlos Rodriguez', 'Dr. Fatima Ahmed'],
      speakerAffiliations: ['Columbia University', 'UC Berkeley', 'Yale University'],
      date: '2026-02-02',
      time: '13:00',
      timezone: 'EST',
      duration: '90 min',
      seatsAvailable: null,
      totalSeats: null,
      description: 'Panel discussion on navigating academia as scholars from underrepresented backgrounds. Topics include building support networks, handling microaggressions, and creating inclusive academic spaces.',
      topic: 'Well-being',
      status: 'upcoming',
      isRegistered: true
    },
    {
      id: 4,
      title: 'Grant Writing Masterclass',
      type: 'Workshop',
      speakers: ['Prof. Rajesh Gupta'],
      speakerAffiliations: ['Princeton University'],
      date: '2026-02-05',
      time: '15:00',
      timezone: 'EST',
      duration: '150 min',
      seatsAvailable: 8,
      totalSeats: 30,
      description: 'Hands-on workshop on writing competitive grant proposals. Includes review of successful proposals, common pitfalls, and live editing sessions. Bring your draft proposals for feedback!',
      topic: 'Funding',
      status: 'upcoming',
      isRegistered: false
    },
    {
      id: 5,
      title: 'Navigating the Academic Job Market',
      type: 'Webinar',
      speakers: ['Dr. Priya Deshmukh', 'Prof. Michael Chen'],
      speakerAffiliations: ['Duke University', 'Northwestern University'],
      date: '2026-02-10',
      time: '17:00',
      timezone: 'EST',
      duration: '90 min',
      seatsAvailable: null,
      totalSeats: null,
      description: 'Comprehensive overview of the academic job market including application strategies, job talk preparation, campus interviews, and negotiation tactics for tenure-track positions.',
      topic: 'Career Development',
      status: 'upcoming',
      isRegistered: false
    },
    {
      id: 6,
      title: 'Building Your Academic Network',
      type: 'Workshop',
      speakers: ['Prof. Sunita Kumar'],
      speakerAffiliations: ['University of Chicago'],
      date: '2026-02-15',
      time: '14:30',
      timezone: 'EST',
      duration: '120 min',
      seatsAvailable: 15,
      totalSeats: 40,
      description: 'Learn strategies for building meaningful academic networks through conferences, social media, collaborations, and professional organizations. Includes practical exercises and networking simulation.',
      topic: 'Career Development',
      status: 'upcoming',
      isRegistered: false
    },
    // Past events (limited)
    {
      id: 7,
      title: 'Writing a Compelling Personal Statement',
      type: 'Webinar',
      speakers: ['Dr. Priya Menon'],
      speakerAffiliations: ['Columbia University'],
      date: '2026-01-20',
      time: '14:00',
      timezone: 'EST',
      duration: '95 min',
      seatsAvailable: null,
      totalSeats: null,
      description: 'Learn how to craft a personal statement that stands out and effectively communicates your unique story.',
      topic: 'Graduate School',
      status: 'completed'
    },
    {
      id: 8,
      title: 'Fellowship Funding Strategies',
      type: 'Webinar',
      speakers: ['Prof. Sunita Kumar'],
      speakerAffiliations: ['UC Berkeley'],
      date: '2026-01-10',
      time: '16:00',
      timezone: 'EST',
      duration: '110 min',
      seatsAvailable: null,
      totalSeats: null,
      description: 'Expert session on securing fellowship funding for graduate studies.',
      topic: 'Funding',
      status: 'completed'
    },
    {
      id: 9,
      title: 'Mental Health & Well-being Panel',
      type: 'Panel',
      speakers: ['Dr. Anika Sharma', 'Dr. Karan Singh'],
      speakerAffiliations: ['Northwestern University', 'University of Chicago'],
      date: '2025-11-10',
      time: '13:00',
      timezone: 'EST',
      duration: '75 min',
      seatsAvailable: null,
      totalSeats: null,
      description: 'Panel discussion on mental health challenges in graduate education.',
      topic: 'Well-being',
      status: 'completed'
    },
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = searchQuery === '' || 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.speakers.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = selectedStatus === 'all' || event.status === selectedStatus;
    const matchesTopic = selectedTopic === 'all' || event.topic === selectedTopic;
    const matchesEventType = selectedEventType === 'all' || event.type === selectedEventType;
    
    return matchesSearch && matchesStatus && matchesTopic && matchesEventType;
  });

  const upcomingEvents = filteredEvents.filter(e => e.status === 'upcoming' || e.status === 'live');
  const liveEvents = filteredEvents.filter(e => e.status === 'live');
  const completedEvents = filteredEvents.filter(e => e.status === 'completed').slice(0, 3);

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'Webinar': return 'bg-blue-50 text-blue-900 border-blue-200';
      case 'Workshop': return 'bg-purple-50 text-purple-900 border-purple-200';
      case 'Panel': return 'bg-green-50 text-green-900 border-green-200';
      default: return 'bg-gray-50 text-gray-900 border-gray-200';
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'Webinar': return Video;
      case 'Workshop': return BookOpen;
      case 'Panel': return Users;
      default: return Calendar;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getSeatsStatus = (event: Event) => {
    if (event.seatsAvailable === null) return null;
    const percentage = ((event.totalSeats! - event.seatsAvailable) / event.totalSeats!) * 100;
    if (percentage >= 90) return 'critical';
    if (percentage >= 70) return 'warning';
    return 'available';
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Events</h1>
          <p className="text-gray-600">
            Upcoming webinars and academic events
          </p>
        </div>

        {/* Guidance Microcopy */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg p-4 mb-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-blue-900">
                <strong>Looking for past event materials?</strong> Slides, recordings, and documents from past events are available in Event Resources.
              </p>
            </div>
            <Link to="/event-resources">
              <Button size="sm" variant="outline" className="border-blue-300 text-blue-900 hover:bg-blue-100 flex-shrink-0">
                View Event Resources
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold">Search & Filter Events</h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by event name or speaker..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Status Filter */}
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="upcoming">Upcoming Events</SelectItem>
                <SelectItem value="completed">Past Events</SelectItem>
                <SelectItem value="all">All Events</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Topic Filter */}
            <Select value={selectedTopic} onValueChange={setSelectedTopic}>
              <SelectTrigger>
                <SelectValue placeholder="Topic" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Topics</SelectItem>
                <SelectItem value="Graduate School">Graduate School</SelectItem>
                <SelectItem value="Funding">Funding</SelectItem>
                <SelectItem value="Research Skills">Research Skills</SelectItem>
                <SelectItem value="Career Development">Career Development</SelectItem>
                <SelectItem value="Well-being">Well-being</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Event Type Filter */}
          <div className="mt-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Event Type</p>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedEventType === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedEventType('all')}
                className={selectedEventType === 'all' ? 'bg-blue-900 hover:bg-blue-800' : ''}
              >
                All Types
              </Button>
              <Button
                variant={selectedEventType === 'Webinar' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedEventType('Webinar')}
                className={selectedEventType === 'Webinar' ? 'bg-blue-900 hover:bg-blue-800' : ''}
              >
                <Video className="w-3 h-3 mr-1" />
                Webinars
              </Button>
              <Button
                variant={selectedEventType === 'Workshop' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedEventType('Workshop')}
                className={selectedEventType === 'Workshop' ? 'bg-blue-900 hover:bg-blue-800' : ''}
              >
                <BookOpen className="w-3 h-3 mr-1" />
                Workshops
              </Button>
              <Button
                variant={selectedEventType === 'Panel' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedEventType('Panel')}
                className={selectedEventType === 'Panel' ? 'bg-blue-900 hover:bg-blue-800' : ''}
              >
                <Users className="w-3 h-3 mr-1" />
                Panels
              </Button>
            </div>
          </div>

          {/* Active Filters */}
          {(searchQuery || selectedStatus !== 'upcoming' || selectedTopic !== 'all' || selectedEventType !== 'all') && (
            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <span className="text-sm text-gray-600">Active filters:</span>
              {searchQuery && (
                <Badge variant="secondary" className="gap-1">
                  Search: {searchQuery}
                  <button onClick={() => setSearchQuery('')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedStatus !== 'upcoming' && (
                <Badge variant="secondary" className="gap-1">
                  {selectedStatus === 'all' ? 'All Events' : selectedStatus === 'completed' ? 'Past Events' : 'Upcoming Events'}
                  <button onClick={() => setSelectedStatus('upcoming')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedTopic !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  {selectedTopic}
                  <button onClick={() => setSelectedTopic('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              {selectedEventType !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  {selectedEventType}
                  <button onClick={() => setSelectedEventType('all')} className="ml-1 hover:text-gray-900">×</button>
                </Badge>
              )}
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedStatus('upcoming');
                  setSelectedTopic('all');
                  setSelectedEventType('all');
                }}
                className="text-sm text-blue-900 hover:text-blue-700 underline"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Live Events Alert */}
        {liveEvents.length > 0 && (
          <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="relative flex-shrink-0">
                <Radio className="w-6 h-6 text-red-600" />
                <span className="absolute top-0 right-0 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-red-900">
                  {liveEvents.length} {liveEvents.length === 1 ? 'event is' : 'events are'} live now!
                </p>
                <p className="text-sm text-red-800">Join the session before it ends</p>
              </div>
            </div>
          </div>
        )}

        {/* Upcoming Events Section */}
        {selectedStatus !== 'completed' && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Upcoming Events ({upcomingEvents.length})
              </h2>
            </div>

            {upcomingEvents.length === 0 ? (
              <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">No upcoming events found</h3>
                <p className="text-gray-600 text-sm">Check back soon for new events or adjust your filters</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {upcomingEvents.map((event) => {
                  const EventTypeIcon = getEventTypeIcon(event.type);
                  const seatsStatus = getSeatsStatus(event);
                  const isLive = event.status === 'live';

                  return (
                    <div
                      key={event.id}
                      className={`bg-white rounded-lg border-2 overflow-hidden hover:shadow-lg transition-shadow ${
                        isLive ? 'border-red-300 shadow-md' : 'border-gray-200'
                      }`}
                    >
                      {/* Live Banner */}
                      {isLive && (
                        <div className="bg-red-600 text-white px-4 py-2 flex items-center gap-2">
                          <Radio className="w-4 h-4 animate-pulse" />
                          <span className="font-semibold text-sm">LIVE NOW</span>
                        </div>
                      )}

                      <div className="p-6">
                        {/* Event Type & Topic */}
                        <div className="flex items-center gap-2 mb-3 flex-wrap">
                          <Badge variant="outline" className={getEventTypeColor(event.type)}>
                            <EventTypeIcon className="w-3 h-3 mr-1" />
                            {event.type}
                          </Badge>
                          <Badge variant="outline" className="bg-gray-50 text-gray-900 border-gray-200">
                            {event.topic}
                          </Badge>
                          {event.isRegistered && (
                            <Badge variant="outline" className="bg-green-50 text-green-900 border-green-200">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Registered
                            </Badge>
                          )}
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                          {event.title}
                        </h3>

                        {/* Speakers */}
                        <div className="mb-4">
                          <p className="text-sm text-gray-600">
                            <span className="font-medium text-gray-900">
                              {event.speakers.join(', ')}
                            </span>
                            <br />
                            <span className="text-xs">
                              {event.speakerAffiliations.join(', ')}
                            </span>
                          </p>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-gray-700 mb-4 line-clamp-2">
                          {event.description}
                        </p>

                        {/* Event Details */}
                        <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="w-4 h-4 text-blue-900 flex-shrink-0" />
                            <span className="font-medium">{formatDate(event.date)}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Clock className="w-4 h-4 text-blue-900 flex-shrink-0" />
                            <span>{event.time} {event.timezone} • {event.duration}</span>
                          </div>
                          {event.seatsAvailable !== null && (
                            <div className="flex items-center gap-2 text-sm">
                              <Users className={`w-4 h-4 flex-shrink-0 ${
                                seatsStatus === 'critical' ? 'text-red-600' :
                                seatsStatus === 'warning' ? 'text-orange-600' :
                                'text-blue-900'
                              }`} />
                              <span className={
                                seatsStatus === 'critical' ? 'text-red-600 font-semibold' :
                                seatsStatus === 'warning' ? 'text-orange-600 font-medium' :
                                'text-gray-600'
                              }>
                                {event.seatsAvailable} of {event.totalSeats} seats available
                                {seatsStatus === 'critical' && ' - Almost full!'}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="space-y-2">
                          {isLive ? (
                            <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                              <Radio className="w-4 h-4 mr-2" />
                              Join Live Event
                            </Button>
                          ) : event.isRegistered ? (
                            <Button className="w-full bg-green-600 hover:bg-green-700">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              You're Registered
                            </Button>
                          ) : (
                            <Button className="w-full bg-blue-900 hover:bg-blue-800">
                              <Plus className="w-4 h-4 mr-2" />
                              Register for Event
                            </Button>
                          )}
                          <Button variant="outline" size="sm" className="w-full">
                            <Calendar className="w-3 h-3 mr-2" />
                            Add to Calendar
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Recently Completed Events */}
        {selectedStatus !== 'upcoming' && completedEvents.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Recently Completed Events
              </h2>
              <Link to="/event-resources">
                <Button variant="outline" size="sm">
                  View All Past Events
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-200">
              {completedEvents.map((event) => {
                const EventTypeIcon = getEventTypeIcon(event.type);
                
                return (
                  <div
                    key={event.id}
                    className="p-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <Badge variant="outline" className={getEventTypeColor(event.type)}>
                            <EventTypeIcon className="w-3 h-3 mr-1" />
                            {event.type}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {event.topic}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {event.title}
                        </h3>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(event.date)}
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {event.speakers.join(', ')}
                          </div>
                        </div>
                      </div>
                      <Link to="/event-resources">
                        <Button size="sm" variant="outline">
                          <Download className="w-3 h-3 mr-2" />
                          View Resources
                        </Button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <Calendar className="w-8 h-8 text-blue-900 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              {events.filter(e => e.status === 'upcoming' || e.status === 'live').length}
            </p>
            <p className="text-sm text-gray-600">Upcoming Events</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              {events.filter(e => e.isRegistered && (e.status === 'upcoming' || e.status === 'live')).length}
            </p>
            <p className="text-sm text-gray-600">Your Registrations</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              {events.filter(e => e.status === 'completed').length}
            </p>
            <p className="text-sm text-gray-600">Past Events</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
