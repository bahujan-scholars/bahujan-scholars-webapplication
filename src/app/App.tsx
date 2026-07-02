import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/app/contexts/AuthContext';
import { ProtectedRoute } from '@/app/components/ProtectedRoute';
import { Toaster } from '@/app/components/ui/sonner';
import { EmailTest } from '@/app/components/EmailTest';
import { ScrollToHash } from '@/app/components/ScrollToHash';
import { AuthStatusBanner } from '@/app/components/AuthStatusBanner';
import { lazy, Suspense } from 'react';

// ── Lazy-loaded pages (code-split into separate chunks) ──────────────────────
const HomePage                   = lazy(() => import('@/app/pages/public/HomePage'));
const TestimonialsPage           = lazy(() => import('@/app/pages/public/TestimonialsPage'));
const AboutPage                  = lazy(() => import('@/app/pages/public/AboutPage'));
const BackgroundPage             = lazy(() => import('@/app/pages/public/BackgroundPage'));
const PublicEventsPage           = lazy(() => import('@/app/pages/public/EventsPage'));
const YouTubePage                = lazy(() => import('@/app/pages/public/YouTubePage'));
const YouTubeDebugPage           = lazy(() => import('@/app/pages/public/YouTubeDebugPage'));
const CoursesPreviewPage         = lazy(() => import('@/app/pages/public/CoursesPreviewPage'));
const GetInvolvedPage            = lazy(() => import('@/app/pages/public/GetInvolvedPage'));
const ContactPage                = lazy(() => import('@/app/pages/public/ContactPage'));
const FAQPage                    = lazy(() => import('@/app/pages/public/FAQPage'));
const LoginPage                  = lazy(() => import('@/app/pages/public/LoginPage'));
const SignUpPage                 = lazy(() => import('@/app/pages/public/SignUpPage'));
const OnboardingPage             = lazy(() => import('@/app/pages/public/OnboardingPage'));
const MentorRegistrationPage     = lazy(() => import('@/app/pages/public/MentorRegistrationPage'));
const BecomeAMentorPage          = lazy(() => import('@/app/pages/public/BecomeAMentorPage'));
const CommunityMemberSignUpPage  = lazy(() => import('@/app/pages/public/CommunityMemberSignUpPage'));
const MenteeInterestFormPage     = lazy(() => import('@/app/pages/public/MenteeInterestFormPage'));
const InterestSubmittedPage      = lazy(() => import('@/app/pages/public/InterestSubmittedPage'));
const PrivacyPolicyPage          = lazy(() => import('@/app/pages/public/PrivacyPolicyPage'));
const ForgotPasswordPage         = lazy(() => import('@/app/pages/public/ForgotPasswordPage'));
const ResetPasswordPage          = lazy(() => import('@/app/pages/public/ResetPasswordPage'));
const CreateNeelaveniPage        = lazy(() => import('@/app/pages/public/CreateNeelaveniPage'));
const DebugAuthPage              = lazy(() => import('@/app/pages/public/DebugAuthPage'));
const ApplicationPendingPage     = lazy(() => import('@/app/pages/public/ApplicationPendingPage'));
const ConfirmEmailSentPage       = lazy(() => import('@/app/pages/public/ConfirmEmailSentPage'));
const AuthConfirmPage            = lazy(() => import('@/app/pages/public/AuthConfirmPage'));
const CompleteProfilePage        = lazy(() => import('@/app/pages/public/CompleteProfilePage'));

// Dashboard
const MenteeDashboardPage         = lazy(() => import('@/app/pages/dashboard/MenteeDashboardPage'));
const MentorDashboardPage         = lazy(() => import('@/app/pages/dashboard/MentorDashboardPage'));
const MemberHomePage              = lazy(() => import('@/app/pages/dashboard/MemberHomePage'));
const MenteeApplicationStatusPage = lazy(() => import('@/app/pages/dashboard/MenteeApplicationStatusPage'));
const ProfilePage                 = lazy(() => import('@/app/pages/dashboard/ProfilePage'));

// Mentee
const MyMentorPage                = lazy(() => import('@/app/pages/mentee/MyMentorPage'));
const UpcomingSessionsPage        = lazy(() => import('@/app/pages/mentee/UpcomingSessionsPage'));
const PastSessionsPage            = lazy(() => import('@/app/pages/mentee/PastSessionsPage'));
const UpcomingWebinarsPage        = lazy(() => import('@/app/pages/mentee/UpcomingWebinarsPage'));
const RecordingsPage              = lazy(() => import('@/app/pages/mentee/RecordingsPage'));
const MenteeProgressTrackerPage   = lazy(() => import('@/app/pages/mentee/ProgressTrackerPage'));
const MenteeResourcesPage         = lazy(() => import('@/app/pages/mentee/ResourcesPage'));
const MenteeOpportunitiesPage     = lazy(() => import('@/app/pages/mentee/OpportunitiesPage'));
const MenteeScholarDirectoryPage  = lazy(() => import('@/app/pages/mentee/ScholarDirectoryPage'));
const MenteeMentorMessagesPage    = lazy(() => import('@/app/pages/mentee/MentorMessagesPage'));
const MenteeAnnouncementsPage     = lazy(() => import('@/app/pages/mentee/AnnouncementsPage'));

// Mentorship
const MentorshipApplicationPage  = lazy(() => import('@/app/pages/mentorship/MentorshipApplicationPage'));
const MentorMatchingPage         = lazy(() => import('@/app/pages/mentorship/MentorMatchingPage'));
const MentorshipDashboardPage    = lazy(() => import('@/app/pages/mentorship/MentorshipDashboardPage'));
const ProgressTrackerPage        = lazy(() => import('@/app/pages/mentorship/ProgressTrackerPage'));
const GroupSessionsPage          = lazy(() => import('@/app/pages/mentorship/GroupSessionsPage'));
const GroupRecordingsPage        = lazy(() => import('@/app/pages/mentorship/GroupRecordingsPage'));

// Meeting
const ZoomMeetingPage = lazy(() => import('@/app/pages/meeting/ZoomMeetingPage'));

// Admin
const AdminDashboardPage         = lazy(() => import('@/app/pages/admin/AdminDashboardPage'));
const NewAdminDashboard          = lazy(() => import('@/app/pages/admin/NewAdminDashboard'));
const CreateUserPage             = lazy(() => import('@/app/pages/admin/CreateUserPage'));
const UserManagementPage         = lazy(() => import('@/app/pages/admin/UserManagementPage'));
const AdminSettingsPage          = lazy(() => import('@/app/pages/admin/AdminSettingsPage'));
const MentorshipMonitoringPage   = lazy(() => import('@/app/pages/admin/MentorshipMonitoringPage'));
const ContentManagementPage      = lazy(() => import('@/app/pages/admin/ContentManagementPage'));
const PendingMentorsPage         = lazy(() => import('@/app/pages/admin/PendingMentorsPage'));
const PendingMenteesPage         = lazy(() => import('@/app/pages/admin/PendingMenteesPage'));
const MatchingSystemPage         = lazy(() => import('@/app/pages/admin/MatchingSystemPage'));
const ActiveMentorshipsPage      = lazy(() => import('@/app/pages/admin/ActiveMentorshipsPage'));
const CommunityMembersPage       = lazy(() => import('@/app/pages/admin/CommunityMembersPage'));
const ProgressTrackingPage       = lazy(() => import('@/app/pages/admin/ProgressTrackingPage'));
const MentorsManagementPage      = lazy(() => import('@/app/pages/admin/MentorsManagementPage'));
const MenteesManagementPage      = lazy(() => import('@/app/pages/admin/MenteesManagementPage'));
const GroupMentoringAdminPage    = lazy(() => import('@/app/pages/admin/GroupMentoringAdminPage'));
const CreateGroupMentoringPage   = lazy(() => import('@/app/pages/admin/CreateGroupMentoringPage'));
const GroupMentoringViewPage     = lazy(() => import('@/app/pages/admin/GroupMentoringViewPage'));
const OneToOneMentoringPage      = lazy(() => import('@/app/pages/admin/OneToOneMentoringPage'));
const MentorshipDetailsPage      = lazy(() => import('@/app/pages/admin/MentorshipDetailsPage'));
const RepositoryManagementPage   = lazy(() => import('@/app/pages/admin/RepositoryManagementPage'));
const EventsResourcesPage        = lazy(() => import('@/app/pages/admin/EventsResourcesPage'));
const CoursesManagementPage      = lazy(() => import('@/app/pages/admin/CoursesManagementPage'));
const CourseProposalsPage        = lazy(() => import('@/app/pages/admin/CourseProposalsPage'));
const CommunityOpportunitiesPage = lazy(() => import('@/app/pages/admin/CommunityOpportunitiesPage'));
const AdminScholarDirectoryPage  = lazy(() => import('@/app/pages/admin/ScholarDirectoryPage'));
const ScholarProfilePage         = lazy(() => import('@/app/pages/admin/ScholarProfilePage'));
const AdminMessagesPage          = lazy(() => import('@/app/pages/admin/MessagesPage'));
const ReportsAnalyticsPage       = lazy(() => import('@/app/pages/admin/ReportsAnalyticsPage'));
const SettingsPage               = lazy(() => import('@/app/pages/admin/SettingsPage'));
const BusinessSettingsPage       = lazy(() => import('@/app/pages/admin/BusinessSettingsPage'));

// Member
const MemberEventsPage                    = lazy(() => import('@/app/pages/member/EventsPage'));
const MemberGroupMentoringUpcomingPage    = lazy(() => import('@/app/pages/member/GroupMentoringUpcomingPage'));
const MemberSessionRecordingsPage         = lazy(() => import('@/app/pages/member/SessionRecordingsPage'));
const MemberResourcesPage                 = lazy(() => import('@/app/pages/member/MemberResourcesPage'));
const MemberOpportunitiesPage             = lazy(() => import('@/app/pages/member/OpportunitiesPage'));
const MemberScholarDirectoryPage          = lazy(() => import('@/app/pages/member/ScholarDirectoryPage'));
const ApplyForMentorshipPage              = lazy(() => import('@/app/pages/member/ApplyForMentorshipPage'));
const MemberProfilePage                   = lazy(() => import('@/app/pages/member/MemberProfilePage'));
const VideoViewerPage                     = lazy(() => import('@/app/pages/member/VideoViewerPage'));

// Mentor
const MentorHomePage         = lazy(() => import('@/app/pages/mentor/MentorHomePage'));
const MentorDirectoryPage    = lazy(() => import('@/app/pages/mentor/DirectoryPage'));
const MentorOpportunitiesPage = lazy(() => import('@/app/pages/mentor/OpportunitiesPage'));
const MentorConsultationPage = lazy(() => import('@/app/pages/mentor/ConsultationPage'));
const MentorEventResourcesPage = lazy(() => import('@/app/pages/mentor/EventResourcesPage'));
const MentorRepositoryPage   = lazy(() => import('@/app/pages/mentor/RepositoryPage'));
const MentorCoursesPage      = lazy(() => import('@/app/pages/mentor/CoursesPage'));
const MentorProfilePage      = lazy(() => import('@/app/pages/mentor/ProfilePage'));
const ProposeCoursePage      = lazy(() => import('@/app/pages/mentor/ProposeCoursePage'));

// Directory
const DirectoryWelcomePage       = lazy(() => import('@/app/pages/directory/DirectoryWelcomePage'));
const MembersDirectoryPage       = lazy(() => import('@/app/pages/directory/MembersDirectoryPage'));
const MemberProfileDetailPage    = lazy(() => import('@/app/pages/directory/MemberProfilePage'));
const AdminDirectoryManagementPage = lazy(() => import('@/app/pages/admin/DirectoryManagementPage'));

// Shared fallback shown while lazy chunks load
function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToHash />
        <Toaster />
        <AuthStatusBanner />
        <Suspense fallback={<PageLoader />}>
          <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/background" element={<BackgroundPage />} />
          <Route path="/events" element={<PublicEventsPage />} />
          <Route path="/youtube" element={<YouTubePage />} />
          <Route path="/youtube-debug" element={<YouTubeDebugPage />} />
          <Route path="/courses" element={<CoursesPreviewPage />} />
          <Route path="/get-involved" element={<GetInvolvedPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/register-mentor" element={<MentorRegistrationPage />} />
          <Route path="/become-a-mentor" element={<BecomeAMentorPage />} />
          <Route path="/signup-community-member" element={<CommunityMemberSignUpPage />} />
          <Route path="/mentee-interest-form" element={<MenteeInterestFormPage />} />
          <Route path="/interest-submitted" element={<InterestSubmittedPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/create-neelaveni" element={<CreateNeelaveniPage />} />
          <Route path="/debug-auth" element={<DebugAuthPage />} />
          <Route path="/application-pending" element={<ApplicationPendingPage />} />
          <Route path="/confirm-email-sent" element={<ConfirmEmailSentPage />} />
          <Route path="/auth/confirm" element={<AuthConfirmPage />} />
          <Route path="/complete-profile" element={<ProtectedRoute><CompleteProfilePage /></ProtectedRoute>} />
          
          {/* Email Test Route - For Testing Email System */}
          <Route path="/test-email" element={<EmailTest />} />

          {/* Authenticated Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><MenteeDashboardPage /></ProtectedRoute>} />
          <Route path="/mentor-dashboard" element={<ProtectedRoute><MentorDashboardPage /></ProtectedRoute>} />
          <Route path="/member-home" element={<ProtectedRoute><MemberHomePage /></ProtectedRoute>} />
          <Route path="/mentee-application-status" element={<ProtectedRoute><MenteeApplicationStatusPage /></ProtectedRoute>} />
          
          {/* Mentee-Specific Routes */}
          <Route path="/mentee" element={<ProtectedRoute><MenteeDashboardPage /></ProtectedRoute>} />
          <Route path="/mentee/my-mentor" element={<ProtectedRoute><MyMentorPage /></ProtectedRoute>} />
          <Route path="/mentee/sessions/upcoming" element={<ProtectedRoute><UpcomingSessionsPage /></ProtectedRoute>} />
          <Route path="/mentee/sessions/past" element={<ProtectedRoute><PastSessionsPage /></ProtectedRoute>} />
          <Route path="/mentee/webinars/upcoming" element={<ProtectedRoute><UpcomingWebinarsPage /></ProtectedRoute>} />
          <Route path="/mentee/webinars/recordings" element={<ProtectedRoute><RecordingsPage /></ProtectedRoute>} />
          <Route path="/mentee/progress-tracker" element={<ProtectedRoute requiresProgram><MenteeProgressTrackerPage /></ProtectedRoute>} />
          <Route path="/mentee/group-sessions/upcoming" element={<ProtectedRoute><GroupSessionsPage /></ProtectedRoute>} />
          <Route path="/mentee/group-sessions/recordings" element={<ProtectedRoute><GroupRecordingsPage /></ProtectedRoute>} />
          <Route path="/mentee/resources/all" element={<ProtectedRoute><MenteeResourcesPage /></ProtectedRoute>} />
          <Route path="/mentee/resources/saved" element={<ProtectedRoute><MenteeResourcesPage /></ProtectedRoute>} />
          <Route path="/mentee/opportunities" element={<ProtectedRoute><MenteeOpportunitiesPage /></ProtectedRoute>} />
          <Route path="/mentee/directory" element={<ProtectedRoute><MenteeScholarDirectoryPage /></ProtectedRoute>} />
          <Route path="/mentee/messages/mentor" element={<ProtectedRoute><MenteeMentorMessagesPage /></ProtectedRoute>} />
          <Route path="/mentee/messages/announcements" element={<ProtectedRoute><MenteeAnnouncementsPage /></ProtectedRoute>} />
          <Route path="/mentee/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/mentee/settings" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          
          {/* Meeting Route */}
          <Route path="/meeting/join" element={<ProtectedRoute><ZoomMeetingPage /></ProtectedRoute>} />
          
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

          {/* Mentorship Routes */}
          <Route path="/mentorship/apply" element={<ProtectedRoute><MentorshipApplicationPage /></ProtectedRoute>} />
          <Route path="/mentorship/matching" element={<ProtectedRoute><MentorMatchingPage /></ProtectedRoute>} />
          <Route path="/mentorship/dashboard" element={<ProtectedRoute requiresProgram><MentorshipDashboardPage /></ProtectedRoute>} />
          <Route path="/mentorship/progress" element={<ProtectedRoute requiresProgram><ProgressTrackerPage /></ProtectedRoute>} />
          <Route path="/mentorship/group-sessions" element={<ProtectedRoute><GroupSessionsPage /></ProtectedRoute>} />
          <Route path="/mentorship/group-recordings" element={<ProtectedRoute><GroupRecordingsPage /></ProtectedRoute>} /> 
          
          {/* Redirect old routes to new ones */}
          <Route path="/group-sessions" element={<Navigate to="/mentorship/group-sessions" replace />} />
          <Route path="/group-recordings" element={<Navigate to="/mentorship/group-recordings" replace />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute><NewAdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/old-dashboard" element={<ProtectedRoute><AdminDashboardPage /></ProtectedRoute>} />
          <Route path="/admin/create-user" element={<ProtectedRoute><CreateUserPage /></ProtectedRoute>} />
          <Route path="/admin/user-management" element={<ProtectedRoute><UserManagementPage /></ProtectedRoute>} />
          <Route path="/admin/settings" element={<ProtectedRoute><AdminSettingsPage /></ProtectedRoute>} />
          <Route path="/admin/monitoring" element={<ProtectedRoute><MentorshipMonitoringPage /></ProtectedRoute>} />
          <Route path="/admin/content" element={<ProtectedRoute><ContentManagementPage /></ProtectedRoute>} />
          <Route path="/admin/pending-mentors" element={<ProtectedRoute><PendingMentorsPage /></ProtectedRoute>} />
          <Route path="/admin/pending-mentees" element={<ProtectedRoute><PendingMenteesPage /></ProtectedRoute>} />
          <Route path="/admin/matching-system" element={<ProtectedRoute><MatchingSystemPage /></ProtectedRoute>} />
          <Route path="/admin/active-mentorships" element={<ProtectedRoute><ActiveMentorshipsPage /></ProtectedRoute>} />
          <Route path="/admin/community-members" element={<ProtectedRoute><CommunityMembersPage /></ProtectedRoute>} />
          <Route path="/admin/progress-tracking" element={<ProtectedRoute><ProgressTrackingPage /></ProtectedRoute>} />
          <Route path="/admin/mentors-management" element={<ProtectedRoute><MentorsManagementPage /></ProtectedRoute>} />
          <Route path="/admin/mentees-management" element={<ProtectedRoute><MenteesManagementPage /></ProtectedRoute>} />
          <Route path="/admin/group-mentoring" element={<ProtectedRoute><GroupMentoringAdminPage /></ProtectedRoute>} />
          <Route path="/admin/group-mentoring/create" element={<ProtectedRoute><CreateGroupMentoringPage /></ProtectedRoute>} />
          <Route path="/admin/group-mentoring/:id" element={<ProtectedRoute><GroupMentoringViewPage /></ProtectedRoute>} />
          <Route path="/admin/group-mentoring/:id/edit" element={<ProtectedRoute><CreateGroupMentoringPage /></ProtectedRoute>} />
          <Route path="/admin/create-group-mentoring" element={<ProtectedRoute><CreateGroupMentoringPage /></ProtectedRoute>} />
          <Route path="/admin/one-to-one-mentoring" element={<ProtectedRoute><OneToOneMentoringPage /></ProtectedRoute>} />
          <Route path="/admin/one-to-one-mentoring/:id" element={<ProtectedRoute><MentorshipDetailsPage /></ProtectedRoute>} />
          <Route path="/admin/repository-management" element={<ProtectedRoute><RepositoryManagementPage /></ProtectedRoute>} />
          <Route path="/admin/events-resources" element={<ProtectedRoute><EventsResourcesPage /></ProtectedRoute>} />
          <Route path="/admin/courses-management" element={<ProtectedRoute><CoursesManagementPage /></ProtectedRoute>} />
          <Route path="/admin/course-proposals" element={<ProtectedRoute><CourseProposalsPage /></ProtectedRoute>} />
          <Route path="/admin/opportunities" element={<ProtectedRoute><CommunityOpportunitiesPage /></ProtectedRoute>} />
          <Route path="/admin/directory" element={<ProtectedRoute><AdminScholarDirectoryPage /></ProtectedRoute>} />
          <Route path="/admin/profile/:id" element={<ProtectedRoute><ScholarProfilePage /></ProtectedRoute>} />
          <Route path="/admin/messages" element={<ProtectedRoute><AdminMessagesPage /></ProtectedRoute>} />
          <Route path="/admin/reports-analytics" element={<ProtectedRoute><ReportsAnalyticsPage /></ProtectedRoute>} />
          <Route path="/admin/business-settings" element={<ProtectedRoute><BusinessSettingsPage /></ProtectedRoute>} />

          {/* Member Routes (Community Member Experience) */}
          <Route path="/member" element={<MemberHomePage />} />
          <Route path="/member/events" element={<MemberEventsPage />} />
          <Route path="/member/group-mentoring/upcoming" element={<MemberGroupMentoringUpcomingPage />} />
          <Route path="/member/recordings" element={<MemberSessionRecordingsPage />} />
          <Route path="/member/resources/articles" element={<MemberResourcesPage />} />
          <Route path="/member/opportunities/fellowships" element={<MemberOpportunitiesPage />} />
          <Route path="/member/directory" element={<MemberScholarDirectoryPage />} />
          <Route path="/member/apply/mentoring" element={<ApplyForMentorshipPage />} />
          <Route path="/member/apply/scholar" element={<ApplyForMentorshipPage />} />
          <Route path="/member/profile" element={<MemberProfilePage />} />
          <Route path="/member/settings" element={<MemberProfilePage />} />
          <Route path="/member/video-viewer" element={<VideoViewerPage />} />

          {/* Mentor Routes */}
          <Route path="/mentor" element={<MentorHomePage />} />
          <Route path="/mentor/directory" element={<MentorDirectoryPage />} />
          <Route path="/mentor/opportunities" element={<MentorOpportunitiesPage />} />
          <Route path="/mentor/consultation" element={<MentorConsultationPage />} />
          <Route path="/mentor/event-resources" element={<MentorEventResourcesPage />} />
          <Route path="/mentor/repository" element={<MentorRepositoryPage />} />
          <Route path="/mentor/courses" element={<MentorCoursesPage />} />
          <Route path="/mentor/profile" element={<MentorProfilePage />} />
          <Route path="/mentor/propose-course" element={<ProposeCoursePage />} />
          
          {/* Directory Routes */}
          <Route path="/directory" element={<DirectoryWelcomePage />} />
          <Route path="/directory/members" element={<MembersDirectoryPage />} />
          <Route path="/directory/member/:id" element={<MemberProfileDetailPage />} />
          <Route path="/admin/directory-management" element={<ProtectedRoute><AdminDirectoryManagementPage /></ProtectedRoute>} />
          
          {/* Catch-all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}