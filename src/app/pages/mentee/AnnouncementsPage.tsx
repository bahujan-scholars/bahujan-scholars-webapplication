import { MenteeLayout } from '@/app/components/MenteeLayout';
import { useState } from 'react';
import { 
  Bell,
  Calendar,
  CheckCircle,
  X,
  ExternalLink,
  Info,
  Megaphone,
  GraduationCap,
  Users,
  FileText,
  Award,
  AlertCircle,
  Clock,
  ArrowRight
} from 'lucide-react';

type AnnouncementCategory = 'program' | 'event' | 'deadline' | 'opportunity' | 'resource' | 'general';

interface Announcement {
  id: string;
  category: AnnouncementCategory;
  title: string;
  preview: string;
  fullContent: string;
  timestamp: string;
  read: boolean;
  priority: 'high' | 'medium' | 'low';
  cta?: {
    label: string;
    action: string;
    url?: string;
  };
  additionalInfo?: string[];
}

export default function AnnouncementsPage() {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: 'ann-1',
      category: 'event',
      title: 'Monthly Group Webinar: Navigating PhD Interviews',
      preview: 'Join us for an interactive session on preparing for doctoral program interviews...',
      fullContent: `We're excited to announce our next monthly group webinar focused on PhD interview preparation. This 90-minute session will cover common interview formats, how to discuss your research interests effectively, questions to ask faculty, and strategies for virtual interviews.

Our panelists include recent PhD admits who successfully navigated the interview process, as well as faculty mentors who conduct interviews. You'll have the opportunity to ask questions and participate in mock interview scenarios.

This session is particularly valuable if you're applying for Fall 2026 admission and expect interview invitations in the coming weeks.`,
      timestamp: '2026-01-23 3:00 PM',
      read: false,
      priority: 'high',
      cta: {
        label: 'Register for Webinar',
        action: 'register',
        url: '/mentee/webinars/upcoming'
      },
      additionalInfo: [
        'Date: January 30, 2026',
        'Time: 6:00 PM - 7:30 PM EST',
        'Format: Live interactive webinar',
        'Recording will be available for registered participants'
      ]
    },
    {
      id: 'ann-2',
      category: 'deadline',
      title: 'Reminder: Progress Tracker Update Due',
      preview: 'Please update your progress tracker with recent application milestones by January 31...',
      fullContent: `This is a friendly reminder to update your Progress Tracker with your latest application milestones and activities. Keeping your tracker current helps your mentor provide better guidance and allows us to support you more effectively.

Please update the following sections:
- Applications submitted or in progress
- Recommendation letters requested/received
- Standardized test scores
- Any challenges or questions you're facing

Your mentor will review your updates before your next session. If you have questions about what to include, please reach out to your mentor or the program team.`,
      timestamp: '2026-01-22 10:00 AM',
      read: false,
      priority: 'medium',
      cta: {
        label: 'Update Progress Tracker',
        action: 'navigate',
        url: '/mentee/progress-tracker'
      },
      additionalInfo: [
        'Deadline: January 31, 2026',
        'Estimated time: 15-20 minutes',
        'Your mentor will review before next session'
      ]
    },
    {
      id: 'ann-3',
      category: 'opportunity',
      title: 'New Funding Opportunity: Ford Foundation Fellowship',
      preview: 'Applications now open for the Ford Foundation Predoctoral Fellowship supporting underrepresented scholars...',
      fullContent: `We're pleased to share that applications are now open for the Ford Foundation Predoctoral Fellowship Program. This prestigious fellowship supports individuals from backgrounds underrepresented in the professoriate who are committed to diversity and academic excellence.

The fellowship provides:
- Three years of annual stipend ($27,000 per year)
- Participation in annual conferences
- Mentoring and professional development
- Networking with Ford fellows nationwide

This opportunity is particularly well-suited for scholars whose research addresses issues of social inequality and who are committed to increasing diversity in academia. We strongly encourage eligible mentees to apply.`,
      timestamp: '2026-01-21 9:00 AM',
      read: true,
      priority: 'high',
      cta: {
        label: 'View Full Details',
        action: 'navigate',
        url: '/mentee/opportunities/all'
      },
      additionalInfo: [
        'Application deadline: December 10, 2026',
        'Eligibility: US citizens or nationals',
        'For PhD students or applicants',
        'Research focus on diversity and social justice'
      ]
    },
    {
      id: 'ann-4',
      category: 'resource',
      title: 'New Resource: Graduate Program Comparison Template',
      preview: 'Access our comprehensive template for evaluating and comparing graduate programs...',
      fullContent: `We've added a new resource to the library: a comprehensive Graduate Program Comparison Template. This structured framework helps you systematically evaluate programs across multiple dimensions including faculty expertise, funding packages, program culture, career outcomes, and location factors.

The template includes:
- Evaluation criteria with weighted scoring
- Questions to ask during visits
- Space for notes from conversations with current students
- Financial comparison worksheet

Many mentees find this tool invaluable for making informed decisions when choosing between multiple offers or finalizing their application list.`,
      timestamp: '2026-01-20 2:00 PM',
      read: true,
      priority: 'low',
      cta: {
        label: 'Access Resource Library',
        action: 'navigate',
        url: '/mentee/resources/all'
      },
      additionalInfo: [
        'Format: Excel spreadsheet with formulas',
        'Includes example evaluations',
        'Compatible with Google Sheets'
      ]
    },
    {
      id: 'ann-5',
      category: 'program',
      title: 'Welcome to Bahujan Scholars Mentorship Program!',
      preview: `Welcome to our community! Here's everything you need to know to get started...`,
      fullContent: `Welcome to the Bahujan Scholars Mentorship Program! We're thrilled to have you join our community of scholars committed to accessing and excelling in graduate education.

Here's what to expect:

1. One-to-One Mentorship: You've been matched with a mentor who will provide personalized guidance throughout your journey. Your first session is already scheduled - check your dashboard for details.

2. Group Learning: Participate in monthly webinars on topics like application strategy, funding opportunities, and navigating academia.

3. Resources: Access our curated library of templates, guides, and materials to support your applications.

4. Community: While individual mentorship is our focus, you can explore scholar profiles for inspiration and discuss similar paths with your mentor.

We're here to support you every step of the way. Don't hesitate to reach out if you have questions!`,
      timestamp: '2026-01-15 9:00 AM',
      read: true,
      priority: 'medium',
      cta: {
        label: 'View Getting Started Guide',
        action: 'navigate',
        url: '/mentee'
      },
      additionalInfo: [
        'Check your dashboard for your first session',
        'Complete your profile for better support',
        'Join our upcoming orientation webinar'
      ]
    },
    {
      id: 'ann-6',
      category: 'event',
      title: 'Recorded Webinar Available: Crafting Your Research Statement',
      preview: 'Missed our webinar on research statements? The recording is now available...',
      fullContent: `The recording from our recent webinar 'Crafting Your Research Statement' is now available in the Recordings section. This comprehensive session covers:

- Difference between Statement of Purpose and Research Statement
- How to articulate research questions clearly
- Connecting past experience to future research
- Tailoring statements for different programs
- Common mistakes to avoid

The webinar includes presentations from faculty mentors and recent PhD admits, plus a live Q&A session. We also provide downloadable templates and examples referenced during the presentation.

This is an essential resource for anyone preparing PhD applications.`,
      timestamp: '2026-01-19 11:00 AM',
      read: true,
      priority: 'medium',
      cta: {
        label: 'Watch Recording',
        action: 'navigate',
        url: '/mentee/webinars/recordings'
      },
      additionalInfo: [
        'Duration: 85 minutes',
        'Includes Q&A session',
        'Templates and examples available for download'
      ]
    },
    {
      id: 'ann-7',
      category: 'general',
      title: 'Program Schedule: Upcoming Holidays and Session Breaks',
      preview: 'Please note our program schedule for the upcoming months...',
      fullContent: `Please note the following dates when regular mentorship sessions and group webinars will be on break:

February 15-17: Winter Break
No group webinars or scheduled sessions during this period. Mentors and mentees may arrange sessions at their discretion.

March 25-29: Spring Break
Program activities resume April 1.

During break periods, you can still:
- Access all resources and materials
- Send messages to your mentor (responses may be delayed)
- Work on your applications independently

We encourage you to use break times to make progress on application materials and catch up on webinar recordings.`,
      timestamp: '2026-01-18 4:00 PM',
      read: true,
      priority: 'low',
      additionalInfo: [
        'Winter Break: February 15-17',
        'Spring Break: March 25-29',
        'Message your mentor to coordinate any needed sessions'
      ]
    },
    {
      id: 'ann-8',
      category: 'deadline',
      title: 'Action Required: Complete Mid-Program Survey',
      preview: 'Help us improve the program by completing our brief mid-program survey...',
      fullContent: `We value your feedback! Please take 10 minutes to complete our mid-program survey. Your input helps us improve the mentorship experience and better support future cohorts.

The survey covers:
- Your experience with one-to-one mentorship
- Usefulness of group webinars and resources
- Challenges you're facing
- Suggestions for improvement

Your responses are confidential and will be reviewed only by program administrators. Individual feedback will not be shared with mentors without your permission.

Thank you for helping us create a better experience for all Bahujan scholars!`,
      timestamp: '2026-01-17 1:00 PM',
      read: false,
      priority: 'medium',
      cta: {
        label: 'Complete Survey',
        action: 'external',
        url: 'https://survey.example.com'
      },
      additionalInfo: [
        'Estimated time: 10 minutes',
        'Deadline: January 31, 2026',
        'Responses are confidential',
        'Your feedback shapes program improvements'
      ]
    }
  ]);

  // Filter announcements
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const filteredAnnouncements = announcements.filter(ann => {
    const matchesCategory = filterCategory === 'all' || ann.category === filterCategory;
    const matchesReadStatus = !showUnreadOnly || !ann.read;
    return matchesCategory && matchesReadStatus;
  });

  const unreadCount = announcements.filter(a => !a.read).length;

  // Mark as read
  const markAsRead = (id: string) => {
    setAnnouncements(prev => prev.map(ann => 
      ann.id === id ? { ...ann, read: true } : ann
    ));
  };

  // View details
  const handleViewDetails = (announcement: Announcement) => {
    setSelectedAnnouncement(announcement);
    setShowDetailModal(true);
    markAsRead(announcement.id);
  };

  // Handle CTA
  const handleCTA = (cta: Announcement['cta']) => {
    if (!cta) return;
    
    if (cta.action === 'external' && cta.url) {
      window.open(cta.url, '_blank', 'noopener,noreferrer');
    } else if (cta.action === 'navigate' && cta.url) {
      window.location.href = cta.url;
    } else if (cta.action === 'register') {
      window.location.href = cta.url || '/mentee/webinars/upcoming';
    }
    
    setShowDetailModal(false);
  };

  // Get category info
  const getCategoryInfo = (category: AnnouncementCategory) => {
    const info = {
      'program': { label: 'Program Update', icon: GraduationCap, bg: 'bg-purple-100', text: 'text-purple-800' },
      'event': { label: 'Event', icon: Calendar, bg: 'bg-blue-100', text: 'text-blue-800' },
      'deadline': { label: 'Deadline', icon: Clock, bg: 'bg-orange-100', text: 'text-orange-800' },
      'opportunity': { label: 'Opportunity', icon: Award, bg: 'bg-green-100', text: 'text-green-800' },
      'resource': { label: 'Resource', icon: FileText, bg: 'bg-yellow-100', text: 'text-yellow-800' },
      'general': { label: 'General', icon: Info, bg: 'bg-gray-100', text: 'text-gray-800' }
    };
    return info[category];
  };

  // Get priority badge
  const getPriorityColor = (priority: Announcement['priority']) => {
    const colors = {
      'high': 'bg-red-100 text-red-800 border-red-300',
      'medium': 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'low': 'bg-gray-100 text-gray-600 border-gray-300'
    };
    return colors[priority];
  };

  return (
    <MenteeLayout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Admin Announcements
              </h1>
              <p className="text-gray-600">
                Important updates and information from the Bahujan Scholars team
              </p>
            </div>
            {unreadCount > 0 && (
              <div className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold flex items-center gap-2">
                <Bell className="w-4 h-4" />
                {unreadCount} unread
              </div>
            )}
          </div>
        </div>

        {/* Info Banner */}
        <div className="mb-6 bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-blue-900 font-medium mb-1">
              Read-Only Communication
            </p>
            <p className="text-sm text-blue-800">
              Announcements are one-way communications from program administrators. For questions, please contact your mentor or email support@bahujanscholars.org.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Category:</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="program">Program Updates</option>
                <option value="event">Events</option>
                <option value="deadline">Deadlines</option>
                <option value="opportunity">Opportunities</option>
                <option value="resource">Resources</option>
                <option value="general">General</option>
              </select>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showUnreadOnly}
                onChange={(e) => setShowUnreadOnly(e.target.checked)}
                className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
              />
              <span className="text-sm font-medium text-gray-700">Unread only</span>
            </label>

            <div className="ml-auto text-sm text-gray-600">
              Showing {filteredAnnouncements.length} of {announcements.length} announcements
            </div>
          </div>
        </div>

        {/* Announcements List */}
        {filteredAnnouncements.length > 0 ? (
          <div className="space-y-4">
            {filteredAnnouncements.map((announcement) => {
              const categoryInfo = getCategoryInfo(announcement.category);
              const CategoryIcon = categoryInfo.icon;

              return (
                <div
                  key={announcement.id}
                  className={`bg-white rounded-xl border-2 transition-all cursor-pointer ${
                    announcement.read 
                      ? 'border-gray-200 hover:border-gray-300' 
                      : 'border-blue-300 bg-blue-50/30 hover:border-blue-400'
                  }`}
                  onClick={() => handleViewDetails(announcement)}
                >
                  <div className="p-5">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className={`w-10 h-10 ${categoryInfo.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <CategoryIcon className={`w-5 h-5 ${categoryInfo.text}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className={`px-2.5 py-1 ${categoryInfo.bg} ${categoryInfo.text} rounded-md text-xs font-semibold`}>
                              {categoryInfo.label}
                            </span>
                            {announcement.priority === 'high' && (
                              <span className="px-2.5 py-1 bg-red-100 text-red-800 rounded-md text-xs font-semibold flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" />
                                Important
                              </span>
                            )}
                            {!announcement.read && (
                              <span className="px-2.5 py-1 bg-blue-600 text-white rounded-md text-xs font-semibold">
                                New
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 mb-1">
                            {announcement.title}
                          </h3>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {announcement.preview}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>{announcement.timestamp}</span>
                      </div>
                      <button className="text-purple-700 hover:text-purple-900 font-medium text-sm flex items-center gap-1">
                        Read More
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bell className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No announcements found
              </h3>
              <p className="text-gray-600">
                {showUnreadOnly 
                  ? "You're all caught up! No unread announcements."
                  : 'Check back later for updates from the Bahujan Scholars team.'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedAnnouncement && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-3xl w-full my-8">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-purple-900 to-blue-900 text-white px-6 py-5 rounded-t-xl">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                    {(() => {
                      const categoryInfo = getCategoryInfo(selectedAnnouncement.category);
                      const CategoryIcon = categoryInfo.icon;
                      return <CategoryIcon className={`w-6 h-6 ${categoryInfo.text}`} />;
                    })()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {(() => {
                        const categoryInfo = getCategoryInfo(selectedAnnouncement.category);
                        return (
                          <span className={`px-2.5 py-1 ${categoryInfo.bg} ${categoryInfo.text} rounded-md text-xs font-semibold`}>
                            {categoryInfo.label}
                          </span>
                        );
                      })()}
                      {selectedAnnouncement.priority === 'high' && (
                        <span className="px-2.5 py-1 bg-red-100 text-red-800 rounded-md text-xs font-semibold flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          Important
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl font-bold mb-2">
                      {selectedAnnouncement.title}
                    </h2>
                    <p className="text-purple-100 text-sm flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {selectedAnnouncement.timestamp}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="text-purple-100 hover:text-white p-2"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {/* Main Content */}
              <div className="mb-6">
                <p className="text-gray-800 leading-relaxed whitespace-pre-line">
                  {selectedAnnouncement.fullContent}
                </p>
              </div>

              {/* Additional Info */}
              {selectedAnnouncement.additionalInfo && selectedAnnouncement.additionalInfo.length > 0 && (
                <div className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-xl">
                  <h3 className="font-bold text-purple-900 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5" />
                    Key Details
                  </h3>
                  <ul className="space-y-2">
                    {selectedAnnouncement.additionalInfo.map((info, idx) => (
                      <li key={idx} className="text-sm text-purple-900 flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-purple-600" />
                        <span>{info}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CTA Button */}
              {selectedAnnouncement.cta && (
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
                  <button
                    onClick={() => handleCTA(selectedAnnouncement.cta)}
                    className="w-full px-6 py-3 bg-purple-900 text-white rounded-lg hover:bg-purple-800 transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    <span>{selectedAnnouncement.cta.label}</span>
                    {selectedAnnouncement.cta.action === 'external' ? (
                      <ExternalLink className="w-5 h-5" />
                    ) : (
                      <ArrowRight className="w-5 h-5" />
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 px-6 py-4 rounded-b-xl border-t border-gray-200">
              <button
                onClick={() => setShowDetailModal(false)}
                className="w-full px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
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