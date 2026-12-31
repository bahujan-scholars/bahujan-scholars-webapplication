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
const ComingSoonPage         = lazy(() => import('@/app/pages/mentee/ComingSoonPage'));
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
const MenteeMentorMessagesPage    = lazy(() => import('@/app/pages/mentee/MentorMessagesPage'));
const MenteeAnnouncementsPage     = lazy(() => import('@/app/pages/mentee/AnnouncementsPage'));

// Mentorship

// Meeting
const ZoomMeetingPage = lazy(() => import('@/app/pages/meeting/ZoomMeetingPage'));

// Admin
const NewAdminDashboard          = lazy(() => import('@/app/pages/admin/NewAdminDashboard'));
const CreateUserPage             = lazy(() => import('@/app/pages/admin/CreateUserPage'));
const UserManagementPage         = lazy(() => import('@/app/pages/admin/UserManagementPage'));
const AdminSettingsPage          = lazy(() => import('@/app/pages/admin/AdminSettingsPage'));
const PendingMentorsPage         = lazy(() => import('@/app/pages/admin/PendingMentorsPage'));
const PendingMenteesPage         = lazy(() => import('@/app/pages/admin/PendingMenteesPage'));
const ScholarProfilePage         = lazy(() => import('@/app/pages/admin/ScholarProfilePage'));
const AdminMessagesPage          = lazy(() => import('@/app/pages/admin/MessagesPage'));
const SettingsPage               = lazy(() => import('@/app/pages/admin/SettingsPage'));

// Member
const MemberProfilePage                   = lazy(() => import('@/app/pages/member/MemberProfilePage'));

// Mentor
const MentorProfilePage      = lazy(() => import('@/app/pages/mentor/ProfilePage'));

// Directory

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
          <Route path="/mentor-dashboard" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/member-home" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee-application-status" element={<ProtectedRoute><MenteeApplicationStatusPage /></ProtectedRoute>} />
          
          {/* Mentee-Specific Routes */}
          <Route path="/mentee" element={<ProtectedRoute><MenteeDashboardPage /></ProtectedRoute>} />
          <Route path="/mentee/my-mentor" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee/sessions/upcoming" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee/sessions/past" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee/webinars/upcoming" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee/webinars/recordings" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee/progress-tracker" element={<ProtectedRoute requiresProgram><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee/group-sessions/upcoming" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee/group-sessions/recordings" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee/resources/all" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee/resources/saved" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee/opportunities" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee/directory" element={<Navigate to="/" replace />} />
          <Route path="/mentee/messages/mentor" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee/messages/announcements" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentee/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/mentee/settings" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          
          {/* Meeting Route */}
          <Route path="/meeting/join" element={<ProtectedRoute><ZoomMeetingPage /></ProtectedRoute>} />
          
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

          {/* Mentorship Routes */}
          <Route path="/mentorship/apply" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentorship/matching" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentorship/dashboard" element={<ProtectedRoute requiresProgram><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentorship/progress" element={<ProtectedRoute requiresProgram><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentorship/group-sessions" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/mentorship/group-recordings" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} /> 
          
          {/* Redirect old routes to new ones */}
          <Route path="/group-sessions" element={<Navigate to="/mentorship/group-sessions" replace />} />
          <Route path="/group-recordings" element={<Navigate to="/mentorship/group-recordings" replace />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute><NewAdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/old-dashboard" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/create-user" element={<ProtectedRoute><CreateUserPage /></ProtectedRoute>} />
          <Route path="/admin/user-management" element={<ProtectedRoute><UserManagementPage /></ProtectedRoute>} />
          <Route path="/admin/settings" element={<ProtectedRoute><AdminSettingsPage /></ProtectedRoute>} />
          <Route path="/admin/monitoring" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/content" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/pending-mentors" element={<ProtectedRoute><PendingMentorsPage /></ProtectedRoute>} />
          <Route path="/admin/pending-mentees" element={<ProtectedRoute><PendingMenteesPage /></ProtectedRoute>} />
          <Route path="/admin/matching-system" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/active-mentorships" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/community-members" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/progress-tracking" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/mentors-management" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/mentees-management" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/group-mentoring" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/group-mentoring/create" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/group-mentoring/:id" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/group-mentoring/:id/edit" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/create-group-mentoring" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/one-to-one-mentoring" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/one-to-one-mentoring/:id" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/repository-management" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/events-resources" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/courses-management" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/course-proposals" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/opportunities" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/directory" element={<Navigate to="/" replace />} />
          <Route path="/admin/profile/:id" element={<ProtectedRoute><ScholarProfilePage /></ProtectedRoute>} />
          <Route path="/admin/messages" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/reports-analytics" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />
          <Route path="/admin/business-settings" element={<ProtectedRoute><ComingSoonPage /></ProtectedRoute>} />

          {/* Member Routes (Community Member Experience) */}
          <Route path="/member" element={<ComingSoonPage />} />
          <Route path="/member/events" element={<ComingSoonPage />} />
          <Route path="/member/group-mentoring/upcoming" element={<ComingSoonPage />} />
          <Route path="/member/recordings" element={<ComingSoonPage />} />
          <Route path="/member/resources/articles" element={<ComingSoonPage />} />
          <Route path="/member/opportunities/fellowships" element={<ComingSoonPage />} />
          <Route path="/member/directory" element={<Navigate to="/" replace />} />
          <Route path="/member/apply/mentoring" element={<ComingSoonPage />} />
          <Route path="/member/apply/scholar" element={<ComingSoonPage />} />
          <Route path="/member/profile" element={<MemberProfilePage />} />
          <Route path="/member/settings" element={<MemberProfilePage />} />
          <Route path="/member/video-viewer" element={<ComingSoonPage />} />

          {/* Mentor Routes */}
          <Route path="/mentor" element={<ComingSoonPage />} />
          <Route path="/mentor/directory" element={<Navigate to="/" replace />} />
          <Route path="/mentor/opportunities" element={<ComingSoonPage />} />
          <Route path="/mentor/consultation" element={<ComingSoonPage />} />
          <Route path="/mentor/event-resources" element={<ComingSoonPage />} />
          <Route path="/mentor/repository" element={<ComingSoonPage />} />
          <Route path="/mentor/courses" element={<ComingSoonPage />} />
          <Route path="/mentor/profile" element={<MentorProfilePage />} />
          <Route path="/mentor/propose-course" element={<ComingSoonPage />} />
          
          {/* Directory Routes */}
          <Route path="/directory" element={<Navigate to="/" replace />} />
          <Route path="/directory/members" element={<Navigate to="/" replace />} />
          <Route path="/directory/member/:id" element={<Navigate to="/" replace />} />
          <Route path="/admin/directory-management" element={<Navigate to="/" replace />} />
          
          {/* Catch-all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}