import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { adminAPI } from '@/app/utils/api';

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
  logout: () => Promise<void>;
  signup: (email: string, password: string, role: string, profileData?: Partial<User>) => Promise<void>;
  updateProfile: (data: Partial<User>) => void;
  importUsers: (users: any[]) => Promise<any>;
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
      const { data: { session } } = await supabase.auth.getSession();

      if (session) {
        const { data: profile } = await supabase
          .from('users')
          .select('*')
          .eq('id', session.user.id)
          .single();

        if (profile) {
          setUser(normalizeUser(profile));
          setAccessToken(session.access_token);
        }
      } else if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || process.env.NODE_ENV !== 'production')) {
        // Development helper: allow simulating an authenticated session via localStorage
        try {
          const stored = localStorage.getItem('user');
          const token = localStorage.getItem('auth_token');
          if (stored) {
            const parsed = JSON.parse(stored);
            setUser(normalizeUser(parsed));
            if (token) setAccessToken(token);
          }
        } catch (e) {
          // ignore parse errors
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
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw new Error(error.message);

      // Fetch user profile from users table
      const { data: profile, error: profileError } = await supabase
        .from('users')
        .select('*')
        .eq('id', data.user.id)
        .single();

      if (profileError) throw new Error(profileError.message);

      setUser(normalizeUser(profile));
      setAccessToken(data.session.access_token);
    } catch (error) {
      console.error('❌ Login error:', error);
      throw error;
    }
  };

  const importUsers = async (users: any[]) => {
    if (!user || user.role !== 'admin') {
      throw new Error('Unauthorized: admin access required');
    }

    try {
      const response = await adminAPI.importUsers(users);
      return response;
    } catch (error) {
      console.error('❌ importUsers error:', error);
      throw error;
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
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
      const firstName = explicitFirstName || derivedFirstName;
      const lastName = explicitLastName || derivedLastName;
      const name = fullName || `${firstName} ${lastName}`.trim();
      const postConfirmPath = '/application-pending';
      const emailRedirectTo = typeof window !== 'undefined'
        ? `${window.location.origin}/auth/confirm?next=${encodeURIComponent(postConfirmPath)}`
        : undefined;

      // Supabase Auth signup - trigger auto-creates users table row
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo,
          data: {
            name,
            first_name: firstName,
            last_name: lastName,
            role,
            profile_data: profileData || {}
          }
        }
      });

      if (error) throw new Error(error.message);
      if (!data.user) throw new Error('Signup failed');

      // Set user state (email confirmation pending)
      const newUser = {
        id: data.user.id,
        email: email.toLowerCase(),
        name,
        role: role as any,
        profileComplete: role === 'member',
        hasOneOnOneMentorship: false,
        hasEnrolledCourses: false,
        isGroupMentoringEnrolled: false,
        menteeApplicationStatus: role === 'mentee' ? 'pending' : 'none' as any,
        mentorApplicationStatus: role === 'mentor' ? 'pending' : 'none' as any,
        mentorAssigned: false
      };

      if (data.session?.access_token) {
        setUser(normalizeUser(newUser));
        setAccessToken(data.session.access_token);
      } else {
        setUser(null);
        setAccessToken(null);
      }
      console.log('✅ Signup successful');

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
        importUsers,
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
        importUsers: async () => ({ success: false }),
        accessToken: null,
        isLoading: false
      };
    }
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
