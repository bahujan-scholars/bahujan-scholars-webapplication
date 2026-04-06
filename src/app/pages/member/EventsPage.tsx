import { MemberLayout } from '@/app/components/MemberLayout';
import { Calendar, Clock, MapPin, Users, CheckCircle, X, Plus } from 'lucide-react';
import { useState } from 'react';

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [registeredEvents, setRegisteredEvents] = useState<number[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'upcoming' | 'registered'>('upcoming');

  const upcomingEvents = [
    {
      id: 1,
      title: 'PhD Application Workshop',
      type: 'Workshop',
      date: '2026-01-28',
      time: '6:00 PM EST',
      mode: 'Zoom',
      seatsTotal: 30,
      seatsRemaining: 15,
      duration: '90 min',
      description: 'Comprehensive guide to PhD applications including personal statements, recommendations, and interview prep.',
      facilitator: 'Dr. Anjali Mehta'
    },
    {
      id: 2,
      title: 'Research Statement Writing',
      type: 'Group Session',
      date: '2026-01-30',
      time: '5:00 PM EST',
      mode: 'Zoom',
      seatsTotal: 20,
      seatsRemaining: 8,
      duration: '60 min',
      description: 'Learn how to craft compelling research statements for graduate school applications.',
      facilitator: 'Dr. Rajesh Kumar'
    },
    {
      id: 3,
      title: 'Navigating Graduate Admissions',
      type: 'Workshop',
      date: '2026-02-02',
      time: '4:00 PM EST',
      mode: 'In-person',
      seatsTotal: 30,
      seatsRemaining: 25,
      duration: '75 min',
      description: 'Understanding the graduate admissions process from application to acceptance.',
      facilitator: 'Dr. Priya Sharma'
    },
    {
      id: 4,
      title: 'Fellowship Application Strategies',
      type: 'Workshop',
      date: '2026-02-05',
      time: '6:30 PM EST',
      mode: 'Zoom',
      seatsTotal: 25,
      seatsRemaining: 0,
      duration: '90 min',
      description: 'Learn proven strategies to secure fellowships and funding for graduate education.',
      facilitator: 'Dr. Amit Patel'
    }
  ];

  const handleRegister = (event: any) => {
    if (event.seatsRemaining === 0 || registeredEvents.includes(event.id)) return;
    setSelectedEvent(event);
    setShowRegisterModal(true);
  };

  const confirmRegistration = () => {
    if (selectedEvent) {
      setRegisteredEvents([...registeredEvents, selectedEvent.id]);
      setShowRegisterModal(false);
      setToastMessage(`Successfully registered for "${selectedEvent.title}"`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      setSelectedEvent(null);
    }
  };

  const handleAddToCalendar = (event: any) => {
    setToastMessage(`Calendar event created for "${event.title}"`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const myRegisteredEvents = upcomingEvents.filter(e => registeredEvents.includes(e.id));

  return (
    <MemberLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Events</h1>
          <p className="text-gray-600">
            Join workshops, webinars, and group sessions to advance your academic journey
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 py-3 font-medium text-sm transition-all ${
              activeTab === 'upcoming'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Upcoming Events ({upcomingEvents.length})
          </button>
          <button
            onClick={() => setActiveTab('registered')}
            className={`px-4 py-3 font-medium text-sm transition-all ${
              activeTab === 'registered'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            My Events ({myRegisteredEvents.length})
          </button>
        </div>

        {/* Content */}
        {activeTab === 'upcoming' && (
          <div className="grid md:grid-cols-2 gap-6">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{event.title}</h3>
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                        {event.type}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{event.description}</p>
                    <p className="text-xs text-gray-500">Facilitator: {event.facilitator}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>
                      {new Date(event.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{event.time} • {event.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{event.mode}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span>
                      {event.seatsRemaining > 0
                        ? `${event.seatsRemaining} of ${event.seatsTotal} seats available`
                        : 'Event Full'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {registeredEvents.includes(event.id) ? (
                    <>
                      <div className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium">
                        <CheckCircle className="w-4 h-4" />
                        Registered
                      </div>
                      <button
                        onClick={() => handleAddToCalendar(event)}
                        className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-colors flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Calendar
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => handleRegister(event)}
                      disabled={event.seatsRemaining === 0}
                      className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {event.seatsRemaining === 0 ? 'Event Full' : 'Register'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'registered' && (
          <>
            {myRegisteredEvents.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {myRegisteredEvents.map((event) => (
                  <div
                    key={event.id}
                    className="bg-white rounded-xl border border-green-200 p-6 shadow-sm"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold text-gray-900">{event.title}</h3>
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                            {event.type}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{event.description}</p>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span>
                          {new Date(event.date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>{event.time} • {event.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{event.mode}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium">
                        <CheckCircle className="w-4 h-4" />
                        Registered
                      </div>
                      <button
                        onClick={() => handleAddToCalendar(event)}
                        className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-colors flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Calendar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Registered Events</h3>
                <p className="text-sm text-gray-600 mb-4">
                  You haven't registered for any events yet
                </p>
                <button
                  onClick={() => setActiveTab('upcoming')}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                >
                  Browse Events
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Registration Modal */}
      {showRegisterModal && selectedEvent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5 rounded-t-xl">
              <h2 className="text-xl font-bold text-white mb-1">Confirm Event Registration</h2>
              <p className="text-sm text-blue-100">Review event details before registering</p>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{selectedEvent.title}</h3>
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                  {selectedEvent.type}
                </span>
              </div>

              <p className="text-sm text-gray-600">{selectedEvent.description}</p>

              <div className="space-y-3 py-4 border-t border-b border-gray-200">
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {new Date(selectedEvent.date).toLocaleDateString('en-US', {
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
                    <p className="font-medium text-gray-900">{selectedEvent.time}</p>
                    <p className="text-xs text-gray-500">Duration: {selectedEvent.duration}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{selectedEvent.mode}</p>
                    {selectedEvent.mode === 'Zoom' && (
                      <p className="text-xs text-gray-500">Link will be sent after registration</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Users className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {selectedEvent.seatsRemaining} seats remaining
                    </p>
                    <p className="text-xs text-gray-500">Out of {selectedEvent.seatsTotal} total spots</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-green-900 mb-1">What happens next?</p>
                    <ul className="text-xs text-green-700 space-y-1">
                      <li>• You'll receive a confirmation email</li>
                      <li>• {selectedEvent.mode === 'Zoom' ? 'Join link will be sent 1 hour before' : 'Location details will be shared'}</li>
                      <li>• Event will appear in "My Events"</li>
                      <li>• Calendar invite will be sent automatically</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 px-6 py-4 rounded-b-xl flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  setShowRegisterModal(false);
                  setSelectedEvent(null);
                }}
                className="flex-1 px-4 py-2.5 border border-gray-300 hover:bg-gray-100 text-gray-700 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmRegistration}
                className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
              >
                Confirm Registration
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 z-50 animate-slide-in-right">
          <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5" />
            <p className="font-medium">{toastMessage}</p>
            <button
              onClick={() => setShowToast(false)}
              className="ml-2 p-1 hover:bg-green-700 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </MemberLayout>
  );
}
