import { DashboardLayout } from '@/app/components/DashboardLayout';
import { Calendar, Video, FileText, BookOpen, Users, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function GroupMentoringHubPage() {
  // Mock data for upcoming events
  const upcomingEvents = [
    {
      id: '1',
      title: 'Graduate School Applications 101',
      date: '2026-02-15',
      time: '7:00 PM IST',
      speaker: 'Dr. Priya Sharma',
      registered: 32,
      capacity: 50
    },
    {
      id: '2',
      title: 'Fellowship Funding Strategies',
      date: '2026-02-22',
      time: '6:30 PM IST',
      speaker: 'Prof. Raj Kumar',
      registered: 18,
      capacity: 30
    },
    {
      id: '3',
      title: 'Writing Strong Research Statements',
      date: '2026-03-01',
      time: '7:00 PM IST',
      speaker: 'Dr. Anita Patel',
      registered: 45,
      capacity: 60
    }
  ];

  // Mock data for past recordings
  const pastRecordings = [
    {
      id: 'r1',
      title: 'Navigating PhD Programs in Europe',
      speaker: 'Dr. Vikram Singh',
      date: '2026-01-15',
      views: 234,
      duration: '1h 15m'
    },
    {
      id: 'r2',
      title: 'Building Your Academic CV',
      speaker: 'Prof. Meera Iyer',
      date: '2026-01-08',
      views: 189,
      duration: '58m'
    },
    {
      id: 'r3',
      title: 'Understanding Research Methodologies',
      speaker: 'Dr. Anjali Desai',
      date: '2025-12-18',
      views: 312,
      duration: '1h 32m'
    }
  ];

  // Mock data for shared resources
  const sharedResources = [
    {
      id: 's1',
      title: 'Graduate Application Checklist',
      type: 'Template',
      category: 'Applications',
      downloads: 145
    },
    {
      id: 's2',
      title: 'Personal Statement Writing Guide',
      type: 'Guide',
      category: 'Writing',
      downloads: 203
    },
    {
      id: 's3',
      title: 'Funding Sources Database',
      type: 'Resource',
      category: 'Funding',
      downloads: 178
    },
    {
      id: 's4',
      title: 'PhD Program Comparison Sheet',
      type: 'Template',
      category: 'Research',
      downloads: 156
    }
  ];

  // Mock announcements
  const announcements = [
    {
      id: 'a1',
      title: 'New Monthly Series: PhD Journey Stories',
      date: '2 days ago',
      content: 'Join us for personal narratives from scholars who\'ve successfully navigated the PhD application process.'
    },
    {
      id: 'a2',
      title: 'Resource Library Updated',
      date: '1 week ago',
      content: 'New templates and guides added to the Funding category. Check them out!'
    }
  ];

  return (
    <DashboardLayout>
      <div className="p-6 sm:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2">Group Mentoring Hub</h1>
          <p className="text-gray-600">
            Your community space for events, recordings, and shared learning resources
          </p>
        </div>

        {/* Announcements (Optional) */}
        <div className="mb-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h2 className="mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-900" />
            Community Announcements
          </h2>
          <div className="space-y-4">
            {announcements.map((announcement) => (
              <div key={announcement.id} className="bg-white p-4 rounded-lg border border-blue-100">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-sm">{announcement.title}</h3>
                  <span className="text-xs text-gray-500">{announcement.date}</span>
                </div>
                <p className="text-sm text-gray-700">{announcement.content}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - 2/3 width */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Group Events */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-900" />
                  Upcoming Group Events
                </h2>
                <Link 
                  to="/events-upcoming" 
                  className="text-sm text-blue-900 hover:underline"
                >
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">{event.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">
                          with {event.speaker}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(event.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </span>
                          <span>{event.time}</span>
                        </div>
                      </div>
                      <Link
                        to="/events-upcoming"
                        className="px-4 py-2 bg-blue-900 text-white text-sm rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
                      >
                        Register
                      </Link>
                    </div>
                    <div className="text-xs text-gray-500">
                      {event.registered}/{event.capacity} registered
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Past Session Recordings */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="flex items-center gap-2">
                  <Video className="w-5 h-5 text-blue-900" />
                  Past Session Recordings
                </h2>
                <Link 
                  to="/mentorship/group-recordings" 
                  className="text-sm text-blue-900 hover:underline"
                >
                  View all
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {pastRecordings.map((recording) => (
                  <div key={recording.id} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-2 mb-3">
                      <Play className="w-4 h-4 text-blue-900" />
                      <span className="text-xs text-gray-500">{recording.duration}</span>
                    </div>
                    <h3 className="font-semibold text-sm mb-2">{recording.title}</h3>
                    <p className="text-xs text-gray-600 mb-3">{recording.speaker}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {new Date(recording.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </span>
                      <button className="text-sm text-blue-900 hover:underline">
                        Watch
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar - 1/3 width */}
          <div className="space-y-8">
            {/* Shared Resources */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-900" />
                  Shared Resources
                </h2>
              </div>
              <div className="space-y-3">
                {sharedResources.map((resource) => (
                  <div key={resource.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-blue-900" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm mb-1 line-clamp-2">{resource.title}</h3>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span>{resource.type}</span>
                          <span>•</span>
                          <span>{resource.category}</span>
                        </div>
                      </div>
                    </div>
                    <button className="text-xs text-blue-900 hover:underline mt-2 ml-13">
                      Download
                    </button>
                  </div>
                ))}
              </div>
              <Link 
                to="/resources" 
                className="block text-center text-sm text-blue-900 hover:underline mt-4"
              >
                Browse all resources
              </Link>
            </section>

            {/* Quick Links */}
            <section className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="space-y-3 text-sm">
                <Link to="/events-upcoming" className="flex items-center gap-2 text-gray-700 hover:text-blue-900">
                  <Calendar className="w-4 h-4" />
                  View All Events
                </Link>
                <Link to="/mentorship/group-recordings" className="flex items-center gap-2 text-gray-700 hover:text-blue-900">
                  <Video className="w-4 h-4" />
                  All Recordings
                </Link>
                <Link to="/resources" className="flex items-center gap-2 text-gray-700 hover:text-blue-900">
                  <BookOpen className="w-4 h-4" />
                  Resource Library
                </Link>
                <Link to="/directory" className="flex items-center gap-2 text-gray-700 hover:text-blue-900">
                  <Users className="w-4 h-4" />
                  Scholar Directory
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
