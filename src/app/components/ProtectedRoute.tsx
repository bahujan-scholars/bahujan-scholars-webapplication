import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiresProgram?: boolean; // Requires 1-on-1 mentoring or course enrollment
}

/**
 * ProtectedRoute - Guards routes based on enrollment status
 * 
 * If requiresProgram is true:
 * - Only users with hasOneOnOneMentorship OR hasEnrolledCourses can access
 * - Mentors and admins always have access
 * - Others are redirected to Group Mentoring Hub
 */
export function ProtectedRoute({ children, requiresProgram = false }: ProtectedRouteProps) {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated) {
      // Not logged in, redirect to login
      navigate('/login');
      return;
    }

    const needsCompletion = Boolean(
      user &&
      !user.profileComplete &&
      (
        user.role === 'member' ||
        (user.role === 'mentor' && user.mentorApplicationStatus === 'approved') ||
        (user.role === 'mentee' && user.menteeApplicationStatus === 'approved')
      )
    );

    if (needsCompletion && location.pathname !== '/complete-profile') {
      navigate('/complete-profile');
      return;
    }

    if (requiresProgram) {
      // Check if user has program access
      const hasProgramAccess = 
        user?.hasOneOnOneMentorship || 
        user?.hasEnrolledCourses || 
        user?.role === 'mentor' || 
        user?.role === 'admin';

      if (!hasProgramAccess) {
        // User doesn't have program access, redirect to Group Mentoring Hub
        navigate('/group-mentoring-hub');
      }
    }
  }, [isAuthenticated, user, requiresProgram, navigate, location.pathname]);

  return <>{children}</>;
}
