import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/app/contexts/AuthContext';
import { ProtectedRoute } from '@/app/components/ProtectedRoute';
import { Toaster } from '@/app/components/ui/sonner';
import { EmailTest } from '@/app/components/EmailTest';
import { ScrollToHash } from '@/app/components/ScrollToHash';
import { AuthStatusBanner } from '@/app/components/AuthStatusBanner';

// Public Pages
import HomePage from '@/app/pages/public/HomePage';
import TestimonialsPage from '@/app/pages/public/TestimonialsPage';
import AboutPage from '@/app/pages/public/AboutPage';
import BackgroundPage from '@/app/pages/public/BackgroundPage';
import PublicEventsPage from '@/app/pages/public/EventsPage';
import YouTubePage from '@/app/pages/public/YouTubePage';
import YouTubeDebugPage from '@/app/pages/public/YouTubeDebugPage';
import CoursesPreviewPage from '@/app/pages/public/CoursesPreviewPage';
import GetInvolvedPage from '@/app/pages/public/GetInvolvedPage';
import ContactPage from '@/app/pages/public/ContactPage';
import FAQPage from '@/app/pages/public/FAQPage';
import LoginPage from '@/app/pages/public/LoginPage';
import SignUpPage from '@/app/pages/public/SignUpPage';
import OnboardingPage from '@/app/pages/public/OnboardingPage';
import MentorRegistrationPage from '@/app/pages/public/MentorRegistrationPage';
import BecomeAMentorPage from '@/app/pages/public/BecomeAMentorPage';
import CommunityMemberSignUpPage from '@/app/pages/public/CommunityMemberSignUpPage';
import MenteeInterestFormPage from '@/app/pages/public/MenteeInterestFormPage';
import InterestSubmittedPage from '@/app/pages/public/InterestSubmittedPage';
import PrivacyPolicyPage from '@/app/pages/public/PrivacyPolicyPage';
import ForgotPasswordPage from '@/app/pages/public/ForgotPasswordPage';
import ResetPasswordPage from '@/app/pages/public/ResetPasswordPage';
import CreateNeelaveniPage from '@/app/pages/public/CreateNeelaveniPage';
import DebugAuthPage from '@/app/pages/public/DebugAuthPage';
import ApplicationPendingPage from '@/app/pages/public/ApplicationPendingPage';
import ConfirmEmailSentPage from '@/app/pages/public/ConfirmEmailSentPage';
import AuthConfirmPage from '@/app/pages/public/AuthConfirmPage';

// Dashboard Pages
import MenteeDashboardPage from '@/app/pages/dashboard/MenteeDashboardPage';
import MentorDashboardPage from '@/app/pages/dashboard/MentorDashboardPage';
import MemberHomePage from '@/app/pages/dashboard/MemberHomePage';
import MenteeApplicationStatusPage from '@/app/pages/dashboard/MenteeApplicationStatusPage';
import ProfilePage from '@/app/pages/dashboard/ProfilePage';

// Mentee Pages
import MyMentorPage from '@/app/pages/mentee/MyMentorPage';
import UpcomingSessionsPage from '@/app/pages/mentee/UpcomingSessionsPage';
import PastSessionsPage from '@/app/pages/mentee/PastSessionsPage';
import UpcomingWebinarsPage from '@/app/pages/mentee/UpcomingWebinarsPage';
import RecordingsPage from '@/app/pages/mentee/RecordingsPage';
import MenteeProgressTrackerPage from '@/app/pages/mentee/ProgressTrackerPage';
import MenteeResourcesPage from '@/app/pages/mentee/ResourcesPage';
import MenteeOpportunitiesPage from '@/app/pages/mentee/OpportunitiesPage';
import MenteeScholarDirectoryPage from '@/app/pages/mentee/ScholarDirectoryPage';
import MenteeMentorMessagesPage from '@/app/pages/mentee/MentorMessagesPage';
import MenteeAnnouncementsPage from '@/app/pages/mentee/AnnouncementsPage';

// Mentorship Pages
import MentorshipApplicationPage from '@/app/pages/mentorship/MentorshipApplicationPage';
import MentorMatchingPage from '@/app/pages/mentorship/MentorMatchingPage';
import MentorshipDashboardPage from '@/app/pages/mentorship/MentorshipDashboardPage';
import ProgressTrackerPage from '@/app/pages/mentorship/ProgressTrackerPage';
import GroupSessionsPage from '@/app/pages/mentorship/GroupSessionsPage';
import GroupRecordingsPage from '@/app/pages/mentorship/GroupRecordingsPage';

// Meeting Pages
import ZoomMeetingPage from '@/app/pages/meeting/ZoomMeetingPage';

// Admin Pages
import AdminDashboardPage from '@/app/pages/admin/AdminDashboardPage';
import NewAdminDashboard from '@/app/pages/admin/NewAdminDashboard';
import CreateUserPage from '@/app/pages/admin/CreateUserPage';
import UserManagementPage from '@/app/pages/admin/UserManagementPage';
import AdminSettingsPage from '@/app/pages/admin/AdminSettingsPage';
import MentorshipMonitoringPage from '@/app/pages/admin/MentorshipMonitoringPage';
import ContentManagementPage from '@/app/pages/admin/ContentManagementPage';
import PendingMentorsPage from '@/app/pages/admin/PendingMentorsPage';
import PendingMenteesPage from '@/app/pages/admin/PendingMenteesPage';
import MatchingSystemPage from '@/app/pages/admin/MatchingSystemPage';
import ActiveMentorshipsPage from '@/app/pages/admin/ActiveMentorshipsPage';
import CommunityMembersPage from '@/app/pages/admin/CommunityMembersPage';
import ProgressTrackingPage from '@/app/pages/admin/ProgressTrackingPage';
import MentorsManagementPage from '@/app/pages/admin/MentorsManagementPage';
import MenteesManagementPage from '@/app/pages/admin/MenteesManagementPage';
import GroupMentoringAdminPage from '@/app/pages/admin/GroupMentoringAdminPage';
import CreateGroupMentoringPage from '@/app/pages/admin/CreateGroupMentoringPage';
import GroupMentoringViewPage from '@/app/pages/admin/GroupMentoringViewPage';
import OneToOneMentoringPage from '@/app/pages/admin/OneToOneMentoringPage';
import MentorshipDetailsPage from '@/app/pages/admin/MentorshipDetailsPage';
import RepositoryManagementPage from '@/app/pages/admin/RepositoryManagementPage';
import EventsResourcesPage from '@/app/pages/admin/EventsResourcesPage';
import CoursesManagementPage from '@/app/pages/admin/CoursesManagementPage';
import CourseProposalsPage from '@/app/pages/admin/CourseProposalsPage';
import CommunityOpportunitiesPage from '@/app/pages/admin/CommunityOpportunitiesPage';
import AdminScholarDirectoryPage from '@/app/pages/admin/ScholarDirectoryPage';
import ScholarProfilePage from '@/app/pages/admin/ScholarProfilePage';
import AdminMessagesPage from '@/app/pages/admin/MessagesPage';
import ReportsAnalyticsPage from '@/app/pages/admin/ReportsAnalyticsPage';
import SettingsPage from '@/app/pages/admin/SettingsPage';
import BusinessSettingsPage from '@/app/pages/admin/BusinessSettingsPage';

// Member Pages
import MemberEventsPage from '@/app/pages/member/EventsPage';
import MemberGroupMentoringUpcomingPage from '@/app/pages/member/GroupMentoringUpcomingPage';
import MemberSessionRecordingsPage from '@/app/pages/member/SessionRecordingsPage';
import MemberResourcesPage from '@/app/pages/member/MemberResourcesPage';
import MemberOpportunitiesPage from '@/app/pages/member/OpportunitiesPage';
import MemberScholarDirectoryPage from '@/app/pages/member/ScholarDirectoryPage';
import ApplyForMentorshipPage from '@/app/pages/member/ApplyForMentorshipPage';
import MemberProfilePage from '@/app/pages/member/MemberProfilePage';
import VideoViewerPage from '@/app/pages/member/VideoViewerPage';

// Mentor Pages
import MentorHomePage from '@/app/pages/mentor/MentorHomePage';
import MentorDirectoryPage from '@/app/pages/mentor/DirectoryPage';
import MentorOpportunitiesPage from '@/app/pages/mentor/OpportunitiesPage';
import MentorConsultationPage from '@/app/pages/mentor/ConsultationPage';
import MentorEventResourcesPage from '@/app/pages/mentor/EventResourcesPage';
import MentorRepositoryPage from '@/app/pages/mentor/RepositoryPage';
import MentorCoursesPage from '@/app/pages/mentor/CoursesPage';
import MentorProfilePage from '@/app/pages/mentor/ProfilePage';
import ProposeCoursePage from '@/app/pages/mentor/ProposeCoursePage';

// Directory Pages
import DirectoryWelcomePage from '@/app/pages/directory/DirectoryWelcomePage';
import MembersDirectoryPage from '@/app/pages/directory/MembersDirectoryPage';
import MemberProfileDetailPage from '@/app/pages/directory/MemberProfilePage';
import AdminDirectoryManagementPage from '@/app/pages/admin/DirectoryManagementPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToHash />
        <Toaster />
        <AuthStatusBanner />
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
      </AuthProvider>
    </BrowserRouter>
  );
}