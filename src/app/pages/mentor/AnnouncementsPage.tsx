import { MentorLayout } from '@/app/components/MentorLayout';
import { useState } from 'react';
import { 
  Bell, 
  AlertCircle, 
  Info, 
  AlertTriangle,
  X,
  Calendar,
  Filter,
  ChevronDown,
  CheckCircle
} from 'lucide-react';

type Priority = 'info' | 'important' | 'critical';
type Category = 'platform' | 'program' | 'policy' | 'technical' | 'events';

interface Announcement {
  id: string;
  title: string;
  description: string;
  fullContent: string;
  date: string;
  priority: Priority;
  category: Category;
  read: boolean;
  author: string;
}

export default function AnnouncementsPage() {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all');
  const [filterCategory, setFilterCategory] = useState<Category | 'all'>('all');
  const [showPriorityDropdown, setShowPriorityDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: '1',
      title: 'Platform Maintenance Scheduled',
      description: 'The platform will be undergoing scheduled maintenance on January 28th from 2:00 AM to 4:00 AM EST.',
      fullContent: 'Dear Mentors,\n\nWe wanted to inform you that the Bahujan Scholars platform will be undergoing scheduled maintenance on January 28th, 2026, from 2:00 AM to 4:00 AM EST.\n\nDuring this time, the platform will be temporarily unavailable. We apologize for any inconvenience this may cause.\n\nWhat to expect:\n• Platform will be inaccessible during the maintenance window\n• All scheduled sessions will not be affected\n• Messages sent during this time will be queued and delivered after maintenance\n\nPlease plan accordingly and reschedule any critical activities outside this window.\n\nThank you for your understanding.\n\nBest regards,\nBahujan Scholars Admin Team',
      date: '2026-01-24T08:00:00',
      priority: 'important',
      category: 'technical',
      read: false,
      author: 'Platform Admin'
    },
    {
      id: '2',
      title: 'New Session Recording Feature',
      description: 'We have launched a new feature that allows you to record and share one-on-one mentorship sessions with your scholars.',
      fullContent: 'Dear Mentors,\n\nWe are excited to announce a new feature on the Bahujan Scholars platform: Session Recording!\n\nYou can now record your one-on-one mentorship sessions and share them with your scholars for future reference.\n\nKey Features:\n• One-click recording during video sessions\n• Automatic transcription (coming soon)\n• Secure storage with access controls\n• Easy sharing with assigned scholars\n• Download options for offline viewing\n\nHow to use:\n1. Start your video session as usual\n2. Click the "Record" button in the session toolbar\n3. The recording will be automatically saved after the session\n4. Access recordings from "Session Notes & Feedback" section\n\nPrivacy Note: Scholars will be notified when recording starts. Both parties must consent to recording.\n\nWe hope this feature enhances your mentoring experience!\n\nBest regards,\nBahujan Scholars Product Team',
      date: '2026-01-23T10:30:00',
      priority: 'info',
      category: 'platform',
      read: true,
      author: 'Product Team'
    },
    {
      id: '3',
      title: 'Action Required: Submit Mid-Year Progress Reports',
      description: 'All mentors are required to submit mid-year progress reports for their assigned scholars by February 5th.',
      fullContent: 'Dear Mentors,\n\n**ACTION REQUIRED**\n\nAs we approach the mid-point of the mentorship cycle, we kindly request all mentors to submit mid-year progress reports for their assigned scholars.\n\nDeadline: February 5th, 2026\n\nWhat to include:\n• Scholar\'s academic progress and milestones achieved\n• Challenges faced and how they were addressed\n• Goals for the second half of the mentorship period\n• Recommendations for additional support (if needed)\n• Overall assessment of the mentoring relationship\n\nWhere to submit:\nNavigate to "My Scholars" → Select Scholar → Click "Submit Progress Report"\n\nWhy this matters:\n• Helps us track scholar success and program effectiveness\n• Identifies scholars who may need additional support\n• Informs program improvements and resource allocation\n• Required for program compliance and grant reporting\n\nIf you have any questions or need assistance, please contact the program coordinator.\n\nThank you for your dedication to supporting our scholars!\n\nBest regards,\nBahujan Scholars Program Team',
      date: '2026-01-22T09:00:00',
      priority: 'critical',
      category: 'program',
      read: false,
      author: 'Program Coordinator'
    },
    {
      id: '4',
      title: 'Updated Community Guidelines',
      description: 'We have updated our community guidelines to ensure a safe and respectful environment for all members.',
      fullContent: 'Dear Mentors,\n\nWe have updated our Community Guidelines to reflect our commitment to maintaining a safe, inclusive, and respectful environment for all Bahujan Scholars community members.\n\nKey Updates:\n• Expanded definitions of respectful communication\n• Clearer guidance on professional boundaries in mentoring relationships\n• Updated privacy and confidentiality policies\n• New reporting mechanisms for concerns or violations\n• Enhanced support resources for mentors and scholars\n\nAs mentors, you play a crucial role in modeling these values for our scholars. We ask that you:\n1. Review the updated guidelines (link in your email)\n2. Acknowledge your understanding by February 1st\n3. Integrate these principles into your mentoring practice\n\nThe guidelines are designed to:\n• Protect the dignity and privacy of all community members\n• Establish clear expectations for professional conduct\n• Create accountability mechanisms\n• Support healthy mentoring relationships\n\nYou will receive a separate email with a link to the full guidelines and an acknowledgment form.\n\nThank you for your commitment to our community values.\n\nBest regards,\nBahujan Scholars Leadership Team',
      date: '2026-01-20T14:00:00',
      priority: 'important',
      category: 'policy',
      read: true,
      author: 'Leadership Team'
    },
    {
      id: '5',
      title: 'Upcoming Mentor Training Workshop',
      description: 'Join us for a virtual workshop on "Effective Mentoring Strategies for Graduate School Applications" on February 10th.',
      fullContent: 'Dear Mentors,\n\nYou are invited to attend our upcoming virtual workshop:\n\n**"Effective Mentoring Strategies for Graduate School Applications"**\n\nDate: February 10th, 2026\nTime: 6:00 PM - 8:00 PM EST\nFormat: Virtual (Zoom link will be sent)\n\nWorkshop Agenda:\n• Understanding the current graduate admissions landscape\n• Helping scholars craft compelling personal statements\n• Identifying funding opportunities and fellowship applications\n• Supporting scholars through the interview process\n• Q&A with admissions experts\n\nWho should attend:\n• All mentors (especially those working with PhD applicants)\n• Those interested in enhancing their mentoring skills\n• Anyone seeking updated information on graduate admissions\n\nBenefits:\n• Continuing education certificate (2 hours)\n• Access to exclusive resources and templates\n• Networking with fellow mentors\n• Insights from admissions professionals\n\nTo register:\nClick the registration link in your email or visit the "Events" section on the platform.\n\nSpace is limited, so please register by February 5th.\n\nWe look forward to seeing you there!\n\nBest regards,\nBahujan Scholars Professional Development Team',
      date: '2026-01-18T11:00:00',
      priority: 'info',
      category: 'events',
      read: true,
      author: 'Professional Development Team'
    }
  ]);

  const filteredAnnouncements = announcements.filter(ann => {
    const matchesPriority = filterPriority === 'all' || ann.priority === filterPriority;
    const matchesCategory = filterCategory === 'all' || ann.category === filterCategory;
    return matchesPriority && matchesCategory;
  });

  const unreadCount = announcements.filter(ann => !ann.read).length;

  const markAsRead = (id: string) => {
    setAnnouncements(prev =>
      prev.map(ann =>
        ann.id === id ? { ...ann, read: true } : ann
      )
    );
  };

  const handleViewDetails = (announcement: Announcement) => {
    setSelectedAnnouncement(announcement);
    markAsRead(announcement.id);
  };

  const getPriorityStyles = (priority: Priority) => {
    switch (priority) {
      case 'critical':
        return {
          badge: 'bg-red-100 text-red-800 border-red-200',
          icon: AlertTriangle,
          iconColor: 'text-red-600'
        };
      case 'important':
        return {
          badge: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          icon: AlertCircle,
          iconColor: 'text-yellow-600'
        };
      case 'info':
        return {
          badge: 'bg-blue-100 text-blue-800 border-blue-200',
          icon: Info,
          iconColor: 'text-blue-600'
        };
    }
  };

  const getCategoryLabel = (category: Category) => {
    const labels: Record<Category, string> = {
      platform: 'Platform',
      program: 'Program',
      policy: 'Policy',
      technical: 'Technical',
      events: 'Events'
    };
    return labels[category];
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 24) {
      return 'Today';
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      });
    }
  };

  return (
    <MentorLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-gray-900">Admin Announcements</h1>
            {unreadCount > 0 && (
              <span className="px-3 py-1 bg-red-500 text-white text-sm font-bold rounded-full">
                {unreadCount} New
              </span>
            )}
          </div>
          <p className="text-gray-600">Important updates and notifications from the Bahujan Scholars team</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Filter by:</span>
            
            {/* Priority Filter */}
            <div className="relative">
              <button
                onClick={() => setShowPriorityDropdown(!showPriorityDropdown)}
                className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Priority: {filterPriority === 'all' ? 'All' : filterPriority.charAt(0).toUpperCase() + filterPriority.slice(1)}</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showPriorityDropdown && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-10">
                  <button
                    onClick={() => {
                      setFilterPriority('all');
                      setShowPriorityDropdown(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                  >
                    All Priorities
                  </button>
                  <button
                    onClick={() => {
                      setFilterPriority('critical');
                      setShowPriorityDropdown(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex items-center gap-2"
                  >
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    Critical
                  </button>
                  <button
                    onClick={() => {
                      setFilterPriority('important');
                      setShowPriorityDropdown(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                    Important
                  </button>
                  <button
                    onClick={() => {
                      setFilterPriority('info');
                      setShowPriorityDropdown(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex items-center gap-2"
                  >
                    <Info className="w-4 h-4 text-blue-600" />
                    Info
                  </button>
                </div>
              )}
            </div>

            {/* Category Filter */}
            <div className="relative">
              <button
                onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Category: {filterCategory === 'all' ? 'All' : getCategoryLabel(filterCategory)}</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showCategoryDropdown && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-10">
                  <button
                    onClick={() => {
                      setFilterCategory('all');
                      setShowCategoryDropdown(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                  >
                    All Categories
                  </button>
                  {(['platform', 'program', 'policy', 'technical', 'events'] as Category[]).map(cat => (
                    <button
                      key={cat}
                      onClick={() => {
                        setFilterCategory(cat);
                        setShowCategoryDropdown(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
                    >
                      {getCategoryLabel(cat)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Clear Filters */}
            {(filterPriority !== 'all' || filterCategory !== 'all') && (
              <button
                onClick={() => {
                  setFilterPriority('all');
                  setFilterCategory('all');
                }}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Announcements List */}
        <div className="space-y-4">
          {filteredAnnouncements.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 font-medium mb-1">No announcements found</p>
              <p className="text-sm text-gray-500">Try adjusting your filters</p>
            </div>
          ) : (
            filteredAnnouncements.map((announcement) => {
              const priorityStyles = getPriorityStyles(announcement.priority);
              const PriorityIcon = priorityStyles.icon;

              return (
                <div
                  key={announcement.id}
                  className={`bg-white rounded-xl border-2 transition-all duration-200 hover:shadow-md ${
                    !announcement.read 
                      ? 'border-blue-300 bg-blue-50/30' 
                      : 'border-gray-200'
                  }`}
                >
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${priorityStyles.badge}`}>
                        <PriorityIcon className={`w-6 h-6 ${priorityStyles.iconColor}`} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">{announcement.title}</h3>
                              {!announcement.read && (
                                <span className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0" />
                              )}
                            </div>
                            <div className="flex items-center gap-3 mb-3">
                              <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full border font-medium ${priorityStyles.badge}`}>
                                {announcement.priority.charAt(0).toUpperCase() + announcement.priority.slice(1)}
                              </span>
                              <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full font-medium">
                                {getCategoryLabel(announcement.category)}
                              </span>
                              <div className="flex items-center gap-1 text-xs text-gray-500">
                                <Calendar className="w-3 h-3" />
                                {formatDate(announcement.date)}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 mb-4 leading-relaxed">{announcement.description}</p>
                        
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleViewDetails(announcement)}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                          >
                            View Details
                          </button>
                          {!announcement.read && (
                            <button
                              onClick={() => markAsRead(announcement.id)}
                              className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                            >
                              <CheckCircle className="w-4 h-4" />
                              Mark as Read
                            </button>
                          )}
                        </div>

                        <p className="text-xs text-gray-500 mt-3">From: {announcement.author}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedAnnouncement && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{selectedAnnouncement.title}</h2>
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full border font-medium ${getPriorityStyles(selectedAnnouncement.priority).badge}`}>
                      {selectedAnnouncement.priority.charAt(0).toUpperCase() + selectedAnnouncement.priority.slice(1)}
                    </span>
                    <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full font-medium">
                      {getCategoryLabel(selectedAnnouncement.category)}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      {new Date(selectedAnnouncement.date).toLocaleDateString('en-US', { 
                        month: 'long', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedAnnouncement(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto flex-1">
              <div className="prose prose-sm max-w-none">
                {selectedAnnouncement.fullContent.split('\n').map((paragraph, index) => (
                  <p key={index} className="text-gray-700 leading-relaxed mb-3">
                    {paragraph}
                  </p>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  <span className="font-medium">From:</span> {selectedAnnouncement.author}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  <span className="font-medium">Date:</span> {new Date(selectedAnnouncement.date).toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric', 
                    year: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setSelectedAnnouncement(null)}
                className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </MentorLayout>
  );
}
