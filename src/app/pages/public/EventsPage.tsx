import { PublicLayout } from '@/app/components/PublicLayout';
import { Calendar, Users, Clock, Video, Play, MapPin, Bell, Filter, User, ChevronDown, ChevronUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '@/app/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { allPastEvents as pastEvents, upcomingEvents, availableYears, eventsByYear, type MonthlyEvent } from '@/app/data/pastEvents';
import { projectId, publicAnonKey } from '/utils/supabase/info';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from '@/app/components/ui/alert-dialog';

function DrivePosterImage({
  fileId,
  alt,
  className,
  onError,
  onLoad,
}: {
  fileId: string;
  alt: string;
  className?: string;
  onError?: React.ReactEventHandler<HTMLImageElement>;
  onLoad?: React.ReactEventHandler<HTMLImageElement>;
}) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    let objectUrl: string | null = null;

    const loadImage = async () => {
      try {
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/image-proxy/${fileId}`,
          {
            headers: {
              Authorization: `Bearer ${publicAnonKey}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error(`Failed to load image: ${response.status}`);
        }

        const blob = await response.blob();
        objectUrl = URL.createObjectURL(blob);
        if (isActive) {
          setImageSrc(objectUrl);
        }
      } catch (error) {
        console.error('Failed to fetch poster image:', fileId, error);
        if (isActive) {
          setImageSrc(null);
        }
      }
    };

    setImageSrc(null);
    loadImage();

    return () => {
      isActive = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [fileId]);

  if (!imageSrc) {
    return <div className={`${className ?? ''} bg-gray-100`} />;
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={onError}
      onLoad={onLoad}
    />
  );
}

interface Event {
  id: string;
  title: string;
  facilitator: string;
  date: string;
  time: string;
  type: 'Webinar' | 'Workshop' | 'Panel Discussion' | 'Networking';
  capacity?: number;
  registered?: number;
  participants?: number;
  location: string;
  posterUrl?: string;
  description: string;
  youtubeUrl?: string;
  recordingAvailable?: boolean;
  panelists?: { name: string; affiliation: string }[];
}

interface EventPoster {
  id: string;
  name: string;
  imageUrl: string;
  thumbnailUrl: string;
  year: string;
  month: string;
  createdAt: string;
  downloadUrl: string;
}

interface PostersByYear {
  [year: string]: {
    [month: string]: EventPoster[];
  };
}

export default function EventsPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showRegistrationSuccess, setShowRegistrationSuccess] = useState(false);
  const [emailRegistration, setEmailRegistration] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('past');
  const [selectedYear, setSelectedYear] = useState<string>(availableYears[0] || '2024');
  const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);
  const [fullScreenPosterId, setFullScreenPosterId] = useState<string | null>(null);
  const [eventPosters, setEventPosters] = useState<PostersByYear>({});
  const [loadingPosters, setLoadingPosters] = useState(false);
  const [postersError, setPostersError] = useState<string | null>(null);
  const [driveApiEnabled, setDriveApiEnabled] = useState(true); // Toggle for Drive API
  const [collapsedYears, setCollapsedYears] = useState<Set<string>>(new Set());

  // Fetch event posters from Google Drive
  useEffect(() => {
    const fetchPosters = async () => {
      // Skip if Drive API is disabled by user
      if (!driveApiEnabled) {
        return;
      }

      setLoadingPosters(true);
      setPostersError(null);
      try {
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/event-posters`,
          {
            headers: {
              'Authorization': `Bearer ${publicAnonKey}`,
            },
          }
        );

        if (!response.ok) {
          // Try to get error message from response
          let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
          try {
            const errorText = await response.text();
            if (errorText) {
              // Try to parse as JSON first
              try {
                const errorData = JSON.parse(errorText);
                errorMessage = errorData.error || errorData.message || errorText;
              } catch {
                // If not JSON, use the text as is
                errorMessage = errorText;
              }
            }
          } catch {
            // If reading fails, keep the default error message
          }
          
          // Check if it's the API not enabled error
          if (errorMessage.includes('API has not been used') || errorMessage.includes('SERVICE_DISABLED')) {
            setPostersError('API_NOT_ENABLED');
            setDriveApiEnabled(false);
          } else {
            setPostersError(errorMessage);
          }
          return;
        }

        const data = await response.json();

        if (data.success) {
          setEventPosters(data.postersByYear || {});
          console.log('📸 Event posters loaded:', data.postersByYear);
          console.log('📸 Posters for 2025:', data.postersByYear?.['2025']);
        } else {
          setPostersError(data.error || 'Failed to load posters');
        }
      } catch (error) {
        // Silently handle errors to avoid console spam
        const errorMsg = error instanceof Error ? error.message : 'Failed to load event posters';
        if (errorMsg.includes('API has not been used') || errorMsg.includes('SERVICE_DISABLED')) {
          setPostersError('API_NOT_ENABLED');
          setDriveApiEnabled(false); // Automatically disable
        } else {
          setPostersError(errorMsg);
        }
      } finally {
        setLoadingPosters(false);
      }
    };

    if (activeTab === 'past') {
      fetchPosters();
    }
  }, [activeTab, driveApiEnabled]);

  const handleRegisterClick = (event: Event) => {
    setSelectedEvent(event);
    if (isAuthenticated) {
      setShowRegistrationSuccess(true);
    } else {
      setShowLoginPrompt(true);
    }
  };

  const handleLoginRedirect = () => {
    setShowLoginPrompt(false);
    navigate('/login', { state: { returnTo: '/events' } });
  };

  const handleEmailRegistration = () => {
    if (emailRegistration && selectedEvent) {
      console.log('Email registration:', emailRegistration, 'for event:', selectedEvent.title);
      setShowEmailForm(false);
      setShowLoginPrompt(false);
      setShowRegistrationSuccess(true);
      setEmailRegistration('');
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const toggleYearCollapse = (year: string) => {
    const newCollapsed = new Set(collapsedYears);
    if (newCollapsed.has(year)) {
      newCollapsed.delete(year);
    } else {
      newCollapsed.add(year);
    }
    setCollapsedYears(newCollapsed);
  };

  const getEventTypeColor = (type: Event['type']) => {
    switch (type) {
      case 'Webinar':
        return 'bg-blue-100 text-blue-900 border-blue-200';
      case 'Workshop':
        return 'bg-teal-100 text-teal-900 border-teal-200';
      case 'Panel Discussion':
        return 'bg-purple-100 text-purple-900 border-purple-200';
      case 'Networking':
        return 'bg-amber-100 text-amber-900 border-amber-200';
      default:
        return 'bg-gray-100 text-gray-900 border-gray-200';
    }
  };

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-teal-800 to-blue-900 py-10 lg:py-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-3 left-2 w-16 h-16 bg-white rounded-full blur-lg"></div>
          <div className="absolute bottom-3 right-2 w-20 h-20 bg-teal-300 rounded-full blur-lg"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 backdrop-blur-sm rounded-full mb-4">
              <Calendar className="w-3.5 h-3.5 text-teal-200" />
              <span className="text-teal-100 font-medium text-[12px]">Events & Learning Resources</span>
            </div>
            <h1 className="font-bold text-white mb-4 text-[28px]">
              Join Our Community Events & Watch Past Sessions
            </h1>
            <p className="text-teal-100 mb-6 text-[15px]">
              Participate in webinars, workshops, and panel discussions led by experienced mentors. Access our YouTube channel for recorded sessions anytime.
            </p>
            
            {/* Tab Switcher */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`px-5 py-2.5 rounded-lg font-semibold transition-all ${ activeTab === 'upcoming' ? 'bg-white text-blue-900 shadow-lg' : 'bg-white/10 text-white hover:bg-white/20' } text-[13px]`}
              >
                Upcoming Events
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={`px-5 py-2.5 rounded-lg font-semibold transition-all ${ activeTab === 'past' ? 'bg-white text-blue-900 shadow-lg' : 'bg-white/10 text-white hover:bg-white/20' } text-[13px]`}
              >
                Past Events
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pb-16">
        {/* Upcoming Events Tab */}
        {activeTab === 'upcoming' && (
          <section>
            {/* Section Header */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Upcoming Events</h2>
              
              
            </div>

            {/* Events Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="group bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl hover:border-teal-300 transition-all duration-300"
                >
                  {/* Event Poster */}
                  <div className="relative h-48 bg-gradient-to-br from-blue-900 via-teal-700 to-blue-800 overflow-hidden">
                    {event.posterUrl ? (
                      <ImageWithFallback
                        src={event.posterUrl}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                        onClick={() => setFullScreenImage(event.posterUrl)}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6">
                        <div className="text-center">
                          <Calendar className="w-12 h-12 text-white/80 mx-auto mb-3" />
                          <p className="text-white font-bold text-lg line-clamp-2">{event.title}</p>
                        </div>
                      </div>
                    )}
                    
                    {/* Event Type Badge */}
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1.5 rounded-full text-xs font-bold border ${getEventTypeColor(event.type)}`}>
                        {event.type}
                      </span>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="p-6">
                    <h3 className="font-bold text-xl text-gray-900 mb-2 line-clamp-2">
                      {event.title}
                    </h3>
                    
                    <p className="text-sm text-gray-600 mb-4">
                      with <span className="font-semibold">{event.facilitator}</span>
                    </p>

                    <p className="text-sm text-gray-700 mb-4 line-clamp-2">
                      {event.description}
                    </p>

                    {/* Event Meta */}
                    <div className="space-y-2 mb-6 pb-6 border-b border-gray-200">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Calendar className="w-4 h-4 text-teal-600 flex-shrink-0" />
                        <span className="font-medium">{formatDate(event.date)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Clock className="w-4 h-4 text-teal-600 flex-shrink-0" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <MapPin className="w-4 h-4 text-teal-600 flex-shrink-0" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Users className="w-4 h-4 text-teal-600 flex-shrink-0" />
                        <span>
                          <strong>{event.registered}/{event.capacity}</strong> registered
                        </span>
                      </div>
                    </div>

                    {/* Register Button */}
                    <button
                      onClick={() => handleRegisterClick(event)}
                      className="w-full px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                      <div className="flex items-center justify-center gap-2">
                        <Bell className="w-4 h-4" />
                        Register Now
                      </div>
                    </button>
                    
                    <p className="text-xs text-center text-gray-500 mt-3">
                      Free • Email confirmation sent
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Banner */}
            <div className="bg-gradient-to-r from-blue-50 to-teal-50 border-2 border-teal-200 rounded-2xl p-8 text-center">
              <div className="max-w-2xl mx-auto">
                <Calendar className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Want to Host an Event?
                </h3>
                <p className="text-gray-700 mb-6">
                  Community members and scholars can propose events, workshops, or panel discussions. Share your expertise with the community!
                </p>
                <button
                  onClick={() => navigate('/contact')}
                  className="px-8 py-3 bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-800 hover:to-blue-700 text-white font-semibold rounded-xl shadow-md transition-all"
                >
                  Propose an Event
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Past Events Tab */}
        {activeTab === 'past' && (
          <section>
            {/* Section Header */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Past Events</h2>
              <p className="text-lg text-gray-600 mb-3">
                Explore recordings and resources from our previous events. Access materials and insights from experienced mentors.
              </p>
            </div>

            {/* Event Posters from Google Drive */}
            {loadingPosters ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
                <span className="ml-3 text-gray-600">Loading event posters...</span>
              </div>
            ) : postersError === 'API_NOT_ENABLED' ? (
              <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6 mb-12">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">ℹ</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-blue-900 mb-2">Google Drive Integration Available (Setup Required)</h4>
                    <p className="text-blue-800 text-sm mb-3">
                      Event posters can be automatically loaded from Google Drive after one-time setup.
                    </p>
                    <details className="bg-white rounded-lg p-4 border border-blue-200">
                      <summary className="text-sm text-gray-900 font-semibold cursor-pointer hover:text-blue-900">
                        Click here for setup instructions
                      </summary>
                      <ol className="text-sm text-gray-700 space-y-2 list-decimal list-inside mt-3 mb-3">
                        <li>
                          Visit: <a 
                            href="https://console.developers.google.com/apis/api/drive.googleapis.com/overview?project=758894756553" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-blue-600 hover:underline font-medium break-all"
                          >
                            Google Drive API Console
                          </a>
                        </li>
                        <li>Click the "ENABLE" button</li>
                        <li>Wait 2-3 minutes</li>
                        <li>Share your Drive folder with your service account email</li>
                        <li>Refresh this page</li>
                      </ol>
                      <div className="bg-amber-50 border border-amber-300 rounded p-3 mt-3">
                        <p className="text-xs text-amber-900 font-semibold mb-1">📧 Service Account Email:</p>
                        <p className="text-xs text-amber-800">
                          Find this in your GOOGLE_SHEETS_CREDENTIALS → client_email field
                        </p>
                      </div>
                    </details>
                    <p className="text-xs text-gray-600 mt-3 italic">
                      This message will automatically disappear once setup is complete.
                    </p>
                  </div>
                </div>
              </div>
            ) : postersError ? (
              <div className="bg-red-50 border-2 border-red-300 rounded-xl p-6 mb-12">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">!</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-red-900 mb-2">⚠️ Google Drive API Not Enabled</h4>
                    <p className="text-red-800 text-sm mb-3">
                      The Google Drive API must be enabled in Google Cloud Console before event posters can be displayed.
                    </p>
                    {postersError.includes('API has not been used') || postersError.includes('disabled') || postersError.includes('SERVICE_DISABLED') ? (
                      <div className="bg-white rounded-lg p-4 border border-red-200">
                        <p className="text-sm text-gray-900 font-semibold mb-3">Required Action:</p>
                        <ol className="text-sm text-gray-700 space-y-2 list-decimal list-inside mb-4">
                          <li>Click this link: <a href="https://console.developers.google.com/apis/api/drive.googleapis.com/overview?project=758894756553" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Enable Google Drive API</a></li>
                          <li>Sign in with your Google account that owns the service account</li>
                          <li>Click the <strong>"ENABLE"</strong> button on that page</li>
                          <li>Wait 2-3 minutes for the API to activate</li>
                          <li>Share your Google Drive folder with the service account email</li>
                          <li>Refresh this page</li>
                        </ol>
                        <div className="bg-amber-50 border border-amber-300 rounded p-3">
                          <p className="text-xs text-amber-900 font-semibold mb-1">📧 Note:</p>
                          <p className="text-xs text-amber-800">
                            Check your GOOGLE_SHEETS_CREDENTIALS for the service account email address (client_email field). 
                            You'll need to share the Drive folder with this email.
                          </p>
                        </div>
                      </div>
                    ) : postersError.includes('service account') || postersError.includes('Access denied') || postersError.includes('403') ? (
                      <div className="bg-white rounded-lg p-4 border border-red-200">
                        <p className="text-xs text-gray-700 font-semibold mb-2">To fix this:</p>
                        <ol className="text-xs text-gray-600 space-y-1 list-decimal list-inside">
                          <li>Open your Google Drive folder</li>
                          <li>Click the "Share" button</li>
                          <li>Add the service account email from your credentials</li>
                          <li>Give it "Viewer" permissions</li>
                          <li>Click "Send" and refresh this page</li>
                        </ol>
                      </div>
                    ) : (
                      <div className="bg-white rounded-lg p-4 border border-red-200">
                        <p className="text-xs text-gray-700 font-semibold mb-2">Error Details:</p>
                        <p className="text-xs text-gray-600 font-mono">{postersError}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : Object.keys(eventPosters).length > 0 ? (
              <>
                {/* Loop through all years: 2026, 2025, 2024, 2023 (new to old) */}
                {['2026', '2025', '2024', '2023'].map((year) => {
                  // Check if this year has any posters
                  if (!eventPosters[year] || Object.keys(eventPosters[year]).length === 0) {
                    return null;
                  }

                  // Get all posters for this year
                  const yearPosters = Object.keys(eventPosters[year])
                    .sort((a, b) => {
                      // Sort months chronologically
                      const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
                      return months.indexOf(a) - months.indexOf(b);
                    })
                    .flatMap((month) => eventPosters[year][month])
                    .filter((poster) => {
                      // Filter out screenshots
                      const name = poster.name?.toLowerCase() || '';
                      const isScreenshot = name.includes('screenshot') || name.includes('screen shot');
                      
                      // Filter out "murli phot" from 2024
                      const isMurliPhot = year === '2024' && name.includes('murli');
                      
                      return !isScreenshot && !isMurliPhot;
                    });

                  // Skip if no posters after filtering
                  if (yearPosters.length === 0) {
                    return null;
                  }

                  return (
                    <div key={year} className="mb-12">
                      {/* Year Section Header with Collapse Button */}
                      <div className="border-t border-gray-200 mb-6 pt-8">
                        <button
                          onClick={() => toggleYearCollapse(year)}
                          className="w-full flex items-center justify-between group hover:bg-gray-50 p-4 rounded-lg transition-colors"
                        >
                          <div className="text-left">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                              Event Posters - {year}
                            </h3>
                            <p className="text-gray-600">
                              {collapsedYears.has(year)
                                ? `${yearPosters.length} posters (click to expand)`
                                : 'Click any poster to view full size.'}
                            </p>
                          </div>
                          <div className="text-gray-500 group-hover:text-gray-700 transition-colors">
                            {collapsedYears.has(year) ? (
                              <ChevronDown className="w-8 h-8" />
                            ) : (
                              <ChevronUp className="w-8 h-8" />
                            )}
                          </div>
                        </button>
                      </div>

                      {/* Posters Grid - 5 per row */}
                      {!collapsedYears.has(year) && (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                          {yearPosters.map((poster) => (
                            <div
                              key={poster.id}
                              className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg hover:border-emerald-500 transition-all duration-300 cursor-pointer"
                              onClick={() => {
                                setFullScreenImage(null);
                                setFullScreenPosterId(poster.id);
                              }}
                            >
                              <div className="relative h-48 bg-gray-100 overflow-hidden">
                                <DrivePosterImage
                                  fileId={poster.id}
                                  alt={`Event poster from ${poster.month} ${year}`}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  onError={(e) => {
                                    console.error('Failed to load image:', poster.name, poster.thumbnailUrl);
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = 'none';
                                    const parent = target.parentElement;
                                    if (parent) {
                                      parent.classList.add('flex', 'items-center', 'justify-center', 'bg-gray-200');
                                      const fallbackDiv = document.createElement('div');
                                      fallbackDiv.className = 'text-center text-gray-500 p-4';
                                      fallbackDiv.innerHTML = '<svg class="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg><div class="text-xs">Image unavailable</div>';
                                      parent.appendChild(fallbackDiv);
                                    }
                                  }}
                                  onLoad={() => {
                                    console.log('✅ Successfully loaded:', poster.name);
                                  }}
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </>
            ) : null}

            {/* CTA Banner */}
            <div className="bg-gradient-to-r from-blue-50 to-teal-50 border-2 border-teal-200 rounded-2xl p-8 text-center">
              <div className="max-w-2xl mx-auto">
                <Calendar className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Want to Host an Event?
                </h3>
                <p className="text-gray-700 mb-6">
                  Community members and scholars can propose events, workshops, or panel discussions. Share your expertise with the community!
                </p>
                <button
                  onClick={() => navigate('/contact')}
                  className="px-8 py-3 bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-800 hover:to-blue-700 text-white font-semibold rounded-xl shadow-md transition-all"
                >
                  Propose an Event
                </button>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Login Prompt Dialog */}
      <AlertDialog open={showLoginPrompt} onOpenChange={setShowLoginPrompt}>
        <AlertDialogContent className="sm:max-w-md">
          {!showEmailForm ? (
            <>
              <AlertDialogHeader>
                <AlertDialogTitle>Registration Required</AlertDialogTitle>
                <AlertDialogDescription asChild>
                  <div className="space-y-3">
                    <div>
                      To register for <strong>{selectedEvent?.title}</strong>, please log in to your account 
                      or register with your email.
                    </div>
                    <div className="text-xs text-gray-500">
                      Registration is free and helps us send you event reminders and materials.
                    </div>
                  </div>
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="flex-col sm:flex-col gap-2">
                <AlertDialogAction
                  onClick={handleLoginRedirect}
                  className="w-full bg-blue-900 hover:bg-blue-800"
                >
                  Log In
                </AlertDialogAction>
                <button
                  onClick={() => setShowEmailForm(true)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Register with Email
                </button>
                <AlertDialogCancel className="w-full mt-2">Cancel</AlertDialogCancel>
              </AlertDialogFooter>
            </>
          ) : (
            <>
              <AlertDialogHeader>
                <AlertDialogTitle>Register with Email</AlertDialogTitle>
                <AlertDialogDescription>
                  Enter your email to register for this event. We'll send you a confirmation and event details.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <div className="py-4">
                <label htmlFor="email" className="block text-sm mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={emailRegistration}
                  onChange={(e) => setEmailRegistration(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                />
              </div>
              <AlertDialogFooter className="flex-col sm:flex-col gap-2">
                <button
                  onClick={handleEmailRegistration}
                  disabled={!emailRegistration}
                  className={`w-full px-4 py-2 rounded-lg transition-colors ${
                    emailRegistration
                      ? 'bg-blue-900 text-white hover:bg-blue-800'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Register
                </button>
                <button
                  onClick={() => {
                    setShowEmailForm(false);
                    setEmailRegistration('');
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Back
                </button>
              </AlertDialogFooter>
            </>
          )}
        </AlertDialogContent>
      </AlertDialog>

      {/* Registration Success Dialog */}
      <AlertDialog open={showRegistrationSuccess} onOpenChange={setShowRegistrationSuccess}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <div className="mx-auto mb-4 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <AlertDialogTitle className="text-center">Registration Confirmed</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3 text-center">
                <div>
                  You're registered for <strong>{selectedEvent?.title}</strong>
                </div>
                <div className="text-sm">
                  {formatDate(selectedEvent?.date || '')} at {selectedEvent?.time}
                </div>
                <div className="text-xs text-gray-500">
                  A confirmation email with event details and joining instructions has been sent to your email.
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              onClick={() => setShowRegistrationSuccess(false)}
              className="w-full bg-blue-900 hover:bg-blue-800"
            >
              Done
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Full Screen Image Overlay */}
      {(fullScreenImage || fullScreenPosterId) && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => {
            setFullScreenImage(null);
            setFullScreenPosterId(null);
          }}
        >
          <button
            onClick={() => {
              setFullScreenImage(null);
              setFullScreenPosterId(null);
            }}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          {fullScreenPosterId ? (
            <DrivePosterImage
              fileId={fullScreenPosterId}
              alt="Event Poster"
              className="max-w-full max-h-[90vh] w-auto h-auto object-contain"
              onError={() => {
                console.error('Failed to load fullscreen image:', fullScreenPosterId);
              }}
            />
          ) : (
            <img
              src={fullScreenImage || ''}
              alt="Event Poster"
              className="max-w-full max-h-[90vh] w-auto h-auto object-contain"
              onClick={(e) => e.stopPropagation()}
              onError={() => {
                console.error('Failed to load fullscreen image:', fullScreenImage);
              }}
            />
          )}
        </div>
      )}
    </PublicLayout>
  );
}