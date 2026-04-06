import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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

  useEffect(() => {
    if (!isAuthenticated) {
      // Not logged in, redirect to login
      navigate('/login');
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
  }, [isAuthenticated, user, requiresProgram, navigate]);

  return <>{children}</>;
}
