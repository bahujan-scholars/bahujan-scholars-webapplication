// API utility for Bahujan Scholars Platform
// Centralized API calls to backend

const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID || 'etavqyrrlfmhuftuhkfg';
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV0YXZxeXJybGZtaHVmdHVoa2ZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyMjI5NzEsImV4cCI6MjA4ODc5ODk3MX0.c5uw3-0Axm61JDFhdvbFNa4pmKkhIauHoUE-U-hpC_0';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-929e102c`;

// ============================================================================
// MOCK DATA FOR LOCAL FALLBACK
// ============================================================================

const MOCK_DIRECTORY_MEMBERS = [
  {
    id: '1',
    first_name: 'Priya',
    last_name: 'Sharma',
    name: 'Dr. Priya Sharma',
    email: 'priya.sharma@example.com',
    institution: 'Stanford University',
    degree: 'PhD in Computer Science',
    field: 'Artificial Intelligence',
    country: 'United States',
    city: 'Stanford, CA',
    year: '2020',
    linkedIn: 'https://linkedin.com/in/priyasharma',
    member_role: 'mentor',
    is_visible: true
  },
  {
    id: '2',
    first_name: 'Rajesh',
    last_name: 'Kumar',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@example.com',
    institution: 'MIT',
    degree: 'PhD in Economics',
    field: 'Development Economics',
    country: 'United States',
    city: 'Cambridge, MA',
    year: '2019',
    linkedIn: 'https://linkedin.com/in/rajeshkumar',
    member_role: 'mentee',
    is_visible: true
  },
  {
    id: '3',
    first_name: 'Anjali',
    last_name: 'Desai',
    name: 'Dr. Anjali Desai',
    email: 'anjali.desai@example.com',
    institution: 'University of Oxford',
    degree: 'DPhil in Public Policy',
    field: 'Social Policy',
    country: 'United Kingdom',
    city: 'Oxford',
    year: '2021',
    linkedIn: 'https://linkedin.com/in/anjalidesai',
    member_role: 'member',
    is_visible: true
  }
];

const MOCK_ADMIN_STATS = {
  success: true,
  stats: {
    totalUsers: 347,
    pendingMentors: 12,
    pendingMentees: 18,
    approvedMentors: 150,
    approvedMentees: 167,
    directoryMembers: 141
  }
};

const MOCK_PENDING_MENTORS = {
  success: true,
  mentors: [
    {
      id: 'mentor-pending-1',
      name: 'Dr. Amit Patel',
      email: 'amit.patel@example.com',
      institution: 'Harvard University',
      expertise: 'Computer Science',
      appliedDate: '2025-03-15',
      status: 'pending'
    }
  ]
};

const MOCK_PENDING_MENTEES = {
  success: true,
  mentees: [
    {
      id: 'mentee-pending-1',
      name: 'Sneha Reddy',
      email: 'sneha.reddy@example.com',
      currentInstitution: 'University of Delhi',
      targetDegree: 'PhD in Biology',
      appliedDate: '2025-03-20',
      status: 'pending'
    }
  ]
};

const MOCK_ALL_USERS = {
  success: true,
  users: [
    {
      id: 'admin-1',
      name: 'Admin User',
      email: 'bahujanscholars.org@gmail.com',
      role: 'admin',
      status: 'active',
      joinedDate: '2024-01-01'
    },
    {
      id: 'mentor-1',
      name: 'Demo Mentor',
      email: 'mentor@demo.com',
      role: 'mentor',
      status: 'approved',
      joinedDate: '2024-06-15'
    },
    {
      id: 'mentee-1',
      name: 'Demo Mentee',
      email: 'mentee@demo.com',
      role: 'mentee',
      status: 'approved',
      joinedDate: '2024-07-20'
    }
  ]
};

// Helper function to make API requests
async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem('auth_token');
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  } else if (!options.headers?.['Authorization']) {
    headers['Authorization'] = `Bearer ${anonKey}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    // Get the raw text first to debug
    const responseText = await response.text();
    
    // Try to parse as JSON
    let data: any = null;
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch (parseError) {
      // Instead of throwing, log parse error and continue with raw text
      console.warn('❗ JSON Parse Warning:', {
        endpoint,
        statusCode: response.status,
        statusText: response.statusText,
        responseText: responseText.substring(0, 500),
        error: parseError
      });
      data = null;
    }

    if (!response.ok) {
      // Return a structured error object instead of throwing so callers can handle it
      return {
        success: false,
        statusCode: response.status,
        statusText: response.statusText,
        responseText,
        error: data?.error || `Server error: ${response.statusText || response.status}`
      };
    }

    // If we parsed JSON, return it; otherwise return the raw text under `raw` key
    if (data !== null) return data;
    return { success: true, raw: responseText };
  } catch (error) {
    // If backend is not available, throw error for fallback handling
    // Silent fallback - backend unavailable, using local mock data
    console.error('❌ API request failed:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Network error' };
  }
}

// ============================================================================
// AUTH API
// ============================================================================

export const authAPI = {
  // Sign up
  signup: async (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: string;
    [key: string]: any;
  }) => {
    const response = await apiRequest('/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });

    if (response.success && response.access_token) {
      localStorage.setItem('auth_token', response.access_token);
      localStorage.setItem('user', JSON.stringify(response.user));
    }

    return response;
  },

  // Login
  login: async (email: string, password: string) => {
    const response = await apiRequest('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (response.success && response.access_token) {
      localStorage.setItem('auth_token', response.access_token);
      localStorage.setItem('user', JSON.stringify(response.user));
    }

    return response;
  },

  // Sync full signup profile data from auth metadata into profile tables
  syncSignupProfile: async () => {
    try {
      return await apiRequest('/auth/sync-signup-profile', {
        method: 'POST',
      });
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to sync signup profile',
      };
    }
  },

  // Verify token
  verify: async () => {
    return await apiRequest('/verify');
  },

  // Logout
  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  },
};

// ============================================================================
// ADMIN API
// ============================================================================

export const adminAPI = {
  // Get pending mentors
  getPendingMentors: async () => {
    try {
      return await apiRequest('/admin/pending-mentors');
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to load pending mentors',
        mentors: []
      };
    }
  },

  // Get pending mentees
  getPendingMentees: async () => {
    try {
      return await apiRequest('/admin/pending-mentees');
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to load pending mentees',
        mentees: []
      };
    }
  },

  // Approve mentor
  approveMentor: async (userId: string) => {
    try {
      const response = await apiRequest(`/admin/approve-mentor/${userId}`, {
        method: 'POST',
      });
      
      // If approval successful, send approval email
      if (response.success && response.user) {
        try {
          console.log('📧 Sending approval email to approved mentor');
          await apiRequest('/send-approval-email', {
            method: 'POST',
            body: JSON.stringify({
              email: response.user.email,
              name: response.user.name,
              role: 'mentor'
            }),
          });
          console.log('✅ Approval email sent successfully');
        } catch (emailError) {
          console.warn('⚠️ Approval email failed (non-critical):', emailError);
        }
      }
      
      return response;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to approve mentor'
      };
    }
  },

  // Reject mentor
  rejectMentor: async (userId: string, reason: string) => {
    try {
      return await apiRequest(`/admin/reject-mentor/${userId}`, {
        method: 'POST',
        body: JSON.stringify({ reason }),
      });
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to reject mentor'
      };
    }
  },

  // Approve mentee
  approveMentee: async (userId: string) => {
    try {
      const response = await apiRequest(`/admin/approve-mentee/${userId}`, {
        method: 'POST',
      });
      
      // If approval successful, send approval email
      if (response.success && response.user) {
        try {
          console.log('📧 Sending approval email to approved mentee');
          await apiRequest('/send-approval-email', {
            method: 'POST',
            body: JSON.stringify({
              email: response.user.email,
              name: response.user.name,
              role: 'mentee'
            }),
          });
          console.log('✅ Approval email sent successfully');
        } catch (emailError) {
          console.warn('⚠️ Approval email failed (non-critical):', emailError);
        }
      }
      
      return response;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to approve mentee'
      };
    }
  },

  // Reject mentee
  rejectMentee: async (userId: string, reason: string) => {
    try {
      return await apiRequest(`/admin/reject-mentee/${userId}`, {
        method: 'POST',
        body: JSON.stringify({ reason }),
      });
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to reject mentee'
      };
    }
  },

  // Get all users
  getAllUsers: async () => {
    try {
      return await apiRequest('/admin/users');
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to load users',
        users: []
      };
    }
  },

  // Quick add user (auto-approved member) with optional password
  addUser: async (payload: { name: string; email: string; role: 'admin' | 'mentor' | 'mentee' | 'member'; password?: string }) => {
    try {
      return await apiRequest('/admin/users', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to add user',
      };
    }
  },

  // Get single user by id
  getUser: async (userId: string) => {
    try {
      return await apiRequest(`/users/${userId}`);
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Failed to fetch user' };
    }
  },

  // Update user by id
  updateUser: async (userId: string, payload: any) => {
    try {
      return await apiRequest(`/users/${userId}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Failed to update user' };
    }
  },

  // Full update user and role profile details
  updateUserFull: async (userId: string, payload: any) => {
    try {
      return await apiRequest(`/admin/users/${userId}/full`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Failed to update user profile' };
    }
  },

  // Delete user by email (cleanup endpoint)
  deleteUserByEmail: async (email: string) => {
    try {
      return await apiRequest(`/delete-user/${encodeURIComponent(email)}`, { method: 'DELETE' });
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Failed to delete user' };
    }
  },

  // Delete user by id (permanent)
  deleteUserById: async (userId: string) => {
    try {
      return await apiRequest(`/users/${userId}`, { method: 'DELETE' });
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Failed to delete user' };
    }
  },

  // Import directory from CSV
  importDirectory: async (members: any[]) => {
    try {
      return await apiRequest('/admin/import-directory', {
        method: 'POST',
        body: JSON.stringify({ members }),
      });
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to import directory',
        results: { imported: 0, skipped: 0, errors: [] }
      };
    }
  },

  // Import users (create accounts) from CSV / bulk data
  importUsers: async (users: any[]) => {
    try {
      return await apiRequest('/admin/import-users', {
        method: 'POST',
        body: JSON.stringify({ users }),
      });
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to import users',
        results: { created: 0, skipped: 0, errors: [] }
      };
    }
  },

  // Create a new custom field for users table (admin)
  createUserField: async (field: { name: string; type?: string; label?: string }) => {
    try {
      return await apiRequest('/admin/create-user-field', {
        method: 'POST',
        body: JSON.stringify({ field }),
      });
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Failed to create user field' };
    }
  },

  // Create a new custom field for directory members (admin)
  createDirectoryField: async (field: { name: string; type?: string; label?: string }) => {
    try {
      return await apiRequest('/admin/create-directory-field', {
        method: 'POST',
        body: JSON.stringify({ field }),
      });
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Failed to create directory field' };
    }
  },

  // Seed sample directory data
  seedDirectory: async () => {
    try {
      return await apiRequest('/admin/seed-directory', {
        method: 'POST',
      });
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to seed directory'
      };
    }
  },

  // Get admin stats
  getStats: async () => {
    try {
      return await apiRequest('/admin/stats');
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to load admin stats',
        stats: {
          totalUsers: 0,
          pendingMentors: 0,
          pendingMentees: 0,
          approvedMentors: 0,
          approvedMentees: 0,
          communityMembers: 0,
          directoryMembers: 0
        }
      };
    }
  },

  // Get platform settings
  getSettings: async () => {
    try {
      return await apiRequest('/admin/settings');
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to load settings'
      };
    }
  },

  // Update platform settings
  updateSettings: async (settings: Record<string, any>) => {
    try {
      return await apiRequest('/admin/settings', {
        method: 'PUT',
        body: JSON.stringify({ settings }),
      });
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to save settings'
      };
    }
  },
};

// ============================================================================
// DIRECTORY API
// ============================================================================

export const directoryAPI = {
  // Get all directory members
  getMembers: async (options: { includeHidden?: boolean; allowMockFallback?: boolean } = {}) => {
    try {
      return await apiRequest(options.includeHidden ? '/admin/directory' : '/directory');
    } catch (error) {
      if (options.allowMockFallback === false) {
        return {
          success: false,
          error: error instanceof Error ? error.message : 'Failed to load directory members',
          members: []
        };
      }

      console.log('Using mock directory members');
      return { success: true, members: MOCK_DIRECTORY_MEMBERS };
    }
  },

  // Get single member
  getMember: async (memberId: string) => {
    try {
      return await apiRequest(`/directory/${memberId}`);
    } catch (error) {
      console.log('Using mock member data');
      const member = MOCK_DIRECTORY_MEMBERS.find(m => m.id === memberId);
      return { success: true, member: member || null };
    }
  },

  // Get full profile (directory + users + mentor/mentee profile)
  getMemberFullProfile: async (directoryMemberId: string) => {
    try {
      return await apiRequest(`/admin/member-profile/${directoryMemberId}`);
    } catch (error) {
      return { success: false, error: 'Failed to load full profile', directoryMember: null, userData: null, profileData: null };
    }
  },

  // Update member (admin only)
  updateMember: async (memberId: string, data: any) => {
    try {
      return await apiRequest(`/admin/directory/${memberId}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.log('Mock: Member updated locally');
      return { success: true, message: 'Member updated (local mode)' };
    }
  },

  // Delete member (admin only)
  deleteMember: async (memberId: string) => {
    try {
      return await apiRequest(`/admin/directory/${memberId}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.log('Mock: Member deleted locally');
      return { success: true, message: 'Member deleted (local mode)' };
    }
  },
};

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

export const getAuthToken = () => localStorage.getItem('auth_token');
export const getUser = () => {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};
export const isAuthenticated = () => !!getAuthToken();
