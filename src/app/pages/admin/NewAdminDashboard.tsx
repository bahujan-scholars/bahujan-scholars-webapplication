import { AdminLayout } from '@/app/components/AdminLayout';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { adminAPI } from '@/app/utils/api';
import {
  Users,
  UserCheck,
  GraduationCap,
  Briefcase,
  Upload,
  Settings,
  TrendingUp,
  Clock
} from 'lucide-react';

interface AdminStats {
  totalUsers: number;
  approvedMentors: number;
  approvedMentees: number;
  communityMembers: number;
  pendingMentors: number;
  pendingMentees: number;
  directoryMembers: number;
}

interface RecentUser {
  id: string;
  name?: string;
  email: string;
  role: string;
  created_at?: string;
}

const emptyStats: AdminStats = {
  totalUsers: 0,
  approvedMentors: 0,
  approvedMentees: 0,
  communityMembers: 0,
  pendingMentors: 0,
  pendingMentees: 0,
  directoryMembers: 0
};

export default function NewAdminDashboard() {
  const [stats, setStats] = useState<AdminStats>(emptyStats);
  const [recentUsers, setRecentUsers] = useState<RecentUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      setError('');

      try {
        const [statsResponse, usersResponse] = await Promise.all([
          adminAPI.getStats(),
          adminAPI.getAllUsers()
        ]);

        if (statsResponse.success) {
          setStats({ ...emptyStats, ...statsResponse.stats });
        } else {
          setError(statsResponse.error || 'Could not load admin statistics');
        }

        if (usersResponse.success) {
          setRecentUsers((usersResponse.users || []).slice(0, 5));
        } else if (!statsResponse.success) {
          setError(usersResponse.error || 'Could not load admin dashboard');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not load admin dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const formatDate = (value?: string) => {
    if (!value) return 'Unknown date';
    return new Date(value).toLocaleDateString();
  };

  const pendingTotal = stats.pendingMentors + stats.pendingMentees;

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage users, approvals, and platform directory</p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Total</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {loading ? '...' : stats.totalUsers}
            </div>
            <p className="text-sm text-gray-600">All Users</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-emerald-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Approved</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {loading ? '...' : stats.approvedMentors}
            </div>
            <p className="text-sm text-gray-600">Mentors</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Approved</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {loading ? '...' : stats.approvedMentees}
            </div>
            <p className="text-sm text-gray-600">Mentees</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-amber-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Community</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {loading ? '...' : stats.communityMembers}
            </div>
            <p className="text-sm text-gray-600">Members</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Pending</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {loading ? '...' : stats.pendingMentors}
            </div>
            <p className="text-sm text-gray-600">Mentor Applications</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-rose-100 flex items-center justify-center">
                <Clock className="w-6 h-6 text-rose-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Pending</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {loading ? '...' : stats.pendingMentees}
            </div>
            <p className="text-sm text-gray-600">Mentee Applications</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Link
            to="/admin/user-management"
            className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 p-6 hover:shadow-lg transition-all hover:scale-[1.02]"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center">
                <Users className="w-7 h-7 text-white" />
              </div>
              {pendingTotal > 0 && (
                <span className="px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full">
                  {pendingTotal} Pending
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">User Management</h3>
            <p className="text-gray-700 mb-4">
              View all users, approve or reject applications, and monitor account status.
            </p>
            <div className="flex items-center text-blue-700 font-semibold">Manage Users</div>
          </Link>

          <Link
            to="/admin/directory-management"
            className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl border border-emerald-200 p-6 hover:shadow-lg transition-all hover:scale-[1.02]"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-xl bg-emerald-600 flex items-center justify-center">
                <Upload className="w-7 h-7 text-white" />
              </div>
              <span className="px-3 py-1 bg-emerald-600 text-white text-xs font-semibold rounded-full">
                {loading ? '...' : stats.directoryMembers} Listed
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Directory Management</h3>
            <p className="text-gray-700 mb-4">
              Upload, review, hide, and remove member directory records.
            </p>
            <div className="flex items-center text-emerald-700 font-semibold">Manage Directory</div>
          </Link>

          <Link
            to="/admin/settings"
            className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all hover:scale-[1.02]"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-xl bg-gray-700 flex items-center justify-center">
                <Settings className="w-7 h-7 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Admin Controls</h3>
            <p className="text-gray-700 mb-4">
              Manage role permissions, approval behavior, and platform settings.
            </p>
            <div className="flex items-center text-gray-700 font-semibold">Configure Settings</div>
          </Link>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-xl bg-purple-600 flex items-center justify-center">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Platform Overview</h3>
            <div className="space-y-3 mt-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Directory Members</span>
                <span className="text-lg font-bold text-purple-600">
                  {loading ? '...' : stats.directoryMembers}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Approved Mentors</span>
                <span className="text-lg font-bold text-purple-600">
                  {loading ? '...' : stats.approvedMentors}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Approved Mentees</span>
                <span className="text-lg font-bold text-purple-600">
                  {loading ? '...' : stats.approvedMentees}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Recent Users</h2>
              <p className="text-sm text-gray-600 mt-0.5">Newest accounts from the database</p>
            </div>
            <Clock className="w-5 h-5 text-gray-400" />
          </div>
          <div className="divide-y divide-gray-100">
            {recentUsers.map((item) => (
              <div key={item.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-blue-100">
                    <UserCheck className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900">{item.name || item.email}</p>
                    <p className="text-sm text-gray-600 capitalize">{item.role}</p>
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap">{formatDate(item.created_at)}</span>
                </div>
              </div>
            ))}
            {!loading && recentUsers.length === 0 && (
              <div className="px-6 py-8 text-center text-sm text-gray-600">
                No users found yet.
              </div>
            )}
          </div>
          <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
            <Link to="/admin/user-management" className="text-sm font-medium text-blue-600 hover:text-blue-700">
              View All Users
            </Link>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
