import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { authAPI } from '@/app/utils/api';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'mentor' | 'mentee' | 'member' | 'admin';
  profileComplete: boolean;
  // Track program enrollment for post-login routing
  hasOneOnOneMentorship?: boolean; // Accepted into 1-on-1 mentoring
  hasEnrolledCourses?: boolean; // Enrolled in any courses
  isGroupMentoringEnrolled?: boolean; // Actively enrolled in group mentoring
  // Approval status
  menteeApplicationStatus?: 'none' | 'pending' | 'approved' | 'rejected'; // Mentee application state
  mentorApplicationStatus?: 'none' | 'pending' | 'approved' | 'rejected'; // Mentor application state
  mentorAssigned?: boolean; // Whether mentee has been assigned a mentor
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (email: string, password: string, role: string, profileData?: Partial<User>) => Promise<void>;
  updateProfile: (data: Partial<User>) => void;
  accessToken: string | null;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Local fallback authentication when backend is unavailable
const LOCAL_USERS = {
  'bahujanscholars.org@gmail.com': {
    password: 'BahujanAdmin@2025',
    user: {
      id: 'admin-1',
      email: 'bahujanscholars.org@gmail.com',
      name: 'Admin User',
      role: 'admin' as const,
      profileComplete: true,
      hasOneOnOneMentorship: false,
      hasEnrolledCourses: false,
      isGroupMentoringEnrolled: false,
      menteeApplicationStatus: 'none' as const,
      mentorApplicationStatus: 'none' as const,
      mentorAssigned: false
    }
  },
  'mentor@demo.com': {
    password: 'DemoMentor123',
    user: {
      id: 'mentor-1',
      email: 'mentor@demo.com',
      name: 'Demo Mentor',
      role: 'mentor' as const,
      profileComplete: true,
      hasOneOnOneMentorship: true,
      hasEnrolledCourses: false,
      isGroupMentoringEnrolled: false,
      menteeApplicationStatus: 'none' as const,
      mentorApplicationStatus: 'approved' as const,
      mentorAssigned: false
    }
  },
  'mentee@demo.com': {
    password: 'DemoMentee123',
    user: {
      id: 'mentee-1',
      email: 'mentee@demo.com',
      name: 'Demo Mentee',
      role: 'mentee' as const,
      profileComplete: true,
      hasOneOnOneMentorship: true,
      hasEnrolledCourses: false,
      isGroupMentoringEnrolled: false,
      menteeApplicationStatus: 'approved' as const,
      mentorApplicationStatus: 'none' as const,
      mentorAssigned: true
    }
  }
};

function localLogin(email: string, password: string) {
  const userConfig = LOCAL_USERS[email as keyof typeof LOCAL_USERS];
  
  if (!userConfig || userConfig.password !== password) {
    throw new Error('Invalid email or password');
  }
  
  const token = `local-token-${Date.now()}-${Math.random().toString(36)}`;
  
  return {
    success: true,
    user: userConfig.user,
    access_token: token
  };
}

function normalizeUser(rawUser: any): User {
  const fullName = rawUser.name || [rawUser.first_name, rawUser.last_name]
    .filter(Boolean)
    .join(' ');

  return {
    id: rawUser.id,
    email: rawUser.email,
    name: fullName || rawUser.email,
    role: rawUser.role,
    profileComplete: rawUser.profileComplete ?? rawUser.profile_complete ?? false,
    hasOneOnOneMentorship: rawUser.hasOneOnOneMentorship ?? rawUser.has_one_on_one_mentorship ?? false,
    hasEnrolledCourses: rawUser.hasEnrolledCourses ?? rawUser.has_enrolled_courses ?? false,
    isGroupMentoringEnrolled: rawUser.isGroupMentoringEnrolled ?? rawUser.is_group_mentoring_enrolled ?? false,
    menteeApplicationStatus: rawUser.menteeApplicationStatus ?? rawUser.mentee_application_status ?? 'none',
    mentorApplicationStatus: rawUser.mentorApplicationStatus ?? rawUser.mentor_application_status ?? 'none',
    mentorAssigned: rawUser.mentorAssigned ?? rawUser.mentor_assigned ?? false
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load persisted user and verify token on mount
  useEffect(() => {
    const initAuth = async () => {
      const savedToken = localStorage.getItem('auth_token');
      const savedUser = localStorage.getItem('user');
      
      if (savedToken && savedUser) {
        try {
          // Verify token with backend
          const response = await authAPI.verify();
          if (response.success) {
            setUser(normalizeUser(response.user));
            setAccessToken(savedToken);
          } else {
            // Token invalid, clear storage
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
          }
        } catch (error) {
          // Backend verification failed, using local session if available
          // If backend is unavailable but we have a local token, trust it
          if (savedToken.startsWith('local-token-')) {
            try {
              const userData = JSON.parse(savedUser);
              setUser(normalizeUser(userData));
              setAccessToken(savedToken);
              console.log('✅ Local session restored');
            } catch (parseError) {
              console.error('Failed to parse saved user:', parseError);
              localStorage.removeItem('auth_token');
              localStorage.removeItem('user');
            }
          } else {
            // Backend token but backend is down - clear it
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
          }
        }
      }
      
      setIsLoading(false);
    };

    initAuth();
  }, []);

  // Persist user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  // Persist access token
  useEffect(() => {
    if (accessToken) {
      localStorage.setItem('auth_token', accessToken);
    } else {
      localStorage.removeItem('auth_token');
    }
  }, [accessToken]);

  const login = async (email: string, password: string) => {
    try {
      // Try backend first
      try {
        const response = await authAPI.login(email, password);
        if (!response.success) {
          throw new Error(response.error || 'Login failed');
        }

        setUser(normalizeUser(response.user));
        setAccessToken(response.access_token);
        console.log('✅ Backend login successful');
        return;
      } catch (backendError) {
        // Silently fall back to local authentication
        // Continue to local fallback
      }
      
      // Fallback to local authentication
      const localResponse = localLogin(email, password);
      setUser(normalizeUser(localResponse.user));
      setAccessToken(localResponse.access_token);
      console.log('✅ Local login successful');
    } catch (error) {
      console.error('❌ Login error:', error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setAccessToken(null);
  };

  const signup = async (email: string, password: string, role: string, profileData?: any) => {
    try {
      const explicitFirstName = profileData?.firstName?.trim();
      const explicitLastName = profileData?.lastName?.trim();
      const fullName = profileData?.name?.trim() || '';
      const [derivedFirstName = '', ...restNameParts] = fullName.split(' ').filter(Boolean);
      const derivedLastName = restNameParts.join(' ');

      // Try backend signup first
      try {
        const response = await authAPI.signup({
          email,
          password,
          name: profileData?.name || '',
          firstName: explicitFirstName || derivedFirstName,
          lastName: explicitLastName || derivedLastName,
          role,
          ...profileData
        });

        if (!response.success) {
          throw new Error(response.error || 'Signup failed');
        }

        setUser(normalizeUser(response.user));
        setAccessToken(response.access_token || null);

        // Persist registered user list locally for dev/local fallback
        try {
          const registered = JSON.parse(localStorage.getItem('registered_users') || '[]');
          const exists = registered.some((u: any) => u.email && u.email.toLowerCase() === response.user.email.toLowerCase());
          if (!exists) {
            registered.push({ email: response.user.email, role: response.user.role, id: response.user.id });
            localStorage.setItem('registered_users', JSON.stringify(registered));
          }
        } catch (e) {
          console.warn('Could not persist registered_users:', e);
        }

        console.log('✅ Backend signup successful');
        return;
      } catch (backendError) {
        console.warn('⚠️ Backend signup failed, using local fallback:', backendError);
        // Continue to local fallback
      }

      // Fallback to local signup (when backend is unavailable)
      console.log('💾 Using local signup fallback');
      const localUser = {
        id: `local-user-${Date.now()}`,
        email: email.toLowerCase(),
        name: `${explicitFirstName || derivedFirstName} ${explicitLastName || derivedLastName}`.trim(),
        role: role as any,
        profileComplete: role === 'member',
        hasOneOnOneMentorship: false,
        hasEnrolledCourses: false,
        isGroupMentoringEnrolled: false,
        menteeApplicationStatus: role === 'mentee' ? 'pending' : 'none' as any,
        mentorApplicationStatus: role === 'mentor' ? 'pending' : 'none' as any,
        mentorAssigned: false,
        ...profileData
      };

      const token = `local-token-${Date.now()}-${Math.random().toString(36)}`;
      setUser(normalizeUser(localUser));
      setAccessToken(token);

      // Persist registered user locally
      try {
        const registered = JSON.parse(localStorage.getItem('registered_users') || '[]');
        const exists = registered.some((u: any) => u.email && u.email.toLowerCase() === localUser.email.toLowerCase());
        if (!exists) {
          registered.push({ email: localUser.email, role: localUser.role, id: localUser.id });
          localStorage.setItem('registered_users', JSON.stringify(registered));
        }
      } catch (e) {
        console.warn('Could not persist registered_users (local):', e);
      }

      console.log('✅ Local signup successful (demo mode)');

    } catch (error) {
      console.error('❌ Signup error:', error);
      throw error;
    }
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        signup,
        updateProfile,
        accessToken,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    // In development/preview mode, provide a mock context instead of throwing
    if (typeof window !== 'undefined' && window.location.hostname.includes('figma')) {
      // Silent mock auth for preview mode
      return {
        user: {
          id: '1',
          email: 'preview@example.com',
          name: 'Preview User',
          role: 'member' as const,
          profileComplete: true,
          hasOneOnOneMentorship: false,
          hasEnrolledCourses: false,
          isGroupMentoringEnrolled: false,
          menteeApplicationStatus: 'none' as const,
          mentorApplicationStatus: 'none' as const,
          mentorAssigned: false
        },
        isAuthenticated: true,
        login: async () => {},
        logout: () => {},
        signup: async () => {},
        updateProfile: () => {},
        accessToken: null,
        isLoading: false
      };
    }
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
