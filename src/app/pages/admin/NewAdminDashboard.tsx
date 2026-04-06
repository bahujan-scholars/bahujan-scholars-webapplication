import { AdminLayout } from '@/app/components/AdminLayout';
import { Link } from 'react-router-dom';
import { 
  Users, UserCheck, UserX, GraduationCap, 
  Briefcase, Shield, Upload, Settings,
  TrendingUp, Clock, CheckCircle, XCircle
} from 'lucide-react';

export default function NewAdminDashboard() {
  // Mock user statistics - Replace with real data from your backend/context
  const stats = {
    totalUsers: 156,
    mentors: 42,
    mentees: 68,
    members: 46,
    pendingMentors: 8,
    pendingMentees: 12,
  };

  const recentActions = [
    {
      id: 1,
      action: 'Mentor Approved',
      user: 'Dr. Priya Sharma',
      time: '2 hours ago',
      type: 'approved'
    },
    {
      id: 2,
      action: 'Mentee Approved',
      user: 'Rahul Kumar',
      time: '4 hours ago',
      type: 'approved'
    },
    {
      id: 3,
      action: 'CSV Import Completed',
      user: '23 members added',
      time: '1 day ago',
      type: 'import'
    },
    {
      id: 4,
      action: 'User Profile Updated',
      user: 'Anita Desai',
      time: '2 days ago',
      type: 'update'
    },
  ];

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage users, approvals, and platform directory</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Total Users */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Total</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.totalUsers}</div>
            <p className="text-sm text-gray-600">All Users</p>
          </div>

          {/* Mentors */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-emerald-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Active</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.mentors}</div>
            <p className="text-sm text-gray-600">Mentors</p>
          </div>

          {/* Mentees */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Active</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.mentees}</div>
            <p className="text-sm text-gray-600">Mentees</p>
          </div>

          {/* Members */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-amber-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Community</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.members}</div>
            <p className="text-sm text-gray-600">Members</p>
          </div>

          {/* Pending Mentors */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Pending</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.pendingMentors}</div>
            <p className="text-sm text-gray-600">Mentor Applications</p>
          </div>

          {/* Pending Mentees */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-rose-100 flex items-center justify-center">
                <Clock className="w-6 h-6 text-rose-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Pending</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.pendingMentees}</div>
            <p className="text-sm text-gray-600">Mentee Applications</p>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* User Management */}
          <Link
            to="/admin/user-management"
            className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 p-6 hover:shadow-lg transition-all hover:scale-[1.02]"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center">
                <Users className="w-7 h-7 text-white" />
              </div>
              <div className="flex gap-2">
                {stats.pendingMentors + stats.pendingMentees > 0 && (
                  <span className="px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full">
                    {stats.pendingMentors + stats.pendingMentees} Pending
                  </span>
                )}
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">User Management</h3>
            <p className="text-gray-700 mb-4">
              View all users, approve/reject mentor & mentee applications, and manage user roles
            </p>
            <div className="flex items-center text-blue-700 font-semibold">
              Manage Users
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          {/* Directory Management */}
          <Link
            to="/admin/directory-management"
            className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl border border-emerald-200 p-6 hover:shadow-lg transition-all hover:scale-[1.02]"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-xl bg-emerald-600 flex items-center justify-center">
                <Upload className="w-7 h-7 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Directory Management</h3>
            <p className="text-gray-700 mb-4">
              Upload and manage member directory via CSV/Excel import with bulk operations
            </p>
            <div className="flex items-center text-emerald-700 font-semibold">
              Import Members
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          {/* Settings */}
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
              Manage role-based permissions and basic platform settings
            </p>
            <div className="flex items-center text-gray-700 font-semibold">
              Configure Settings
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          {/* Platform Analytics */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-xl bg-purple-600 flex items-center justify-center">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Platform Overview</h3>
            <div className="space-y-3 mt-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Growth Rate</span>
                <span className="text-lg font-bold text-purple-600">+24%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Active This Week</span>
                <span className="text-lg font-bold text-purple-600">89</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Approval Rate</span>
                <span className="text-lg font-bold text-purple-600">87%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
              <p className="text-sm text-gray-600 mt-0.5">Latest admin actions and updates</p>
            </div>
            <Clock className="w-5 h-5 text-gray-400" />
          </div>
          <div className="divide-y divide-gray-100">
            {recentActions.map((item) => (
              <div key={item.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    item.type === 'approved' ? 'bg-emerald-100' :
                    item.type === 'import' ? 'bg-blue-100' :
                    'bg-gray-100'
                  }`}>
                    {item.type === 'approved' ? (
                      <CheckCircle className={`w-5 h-5 text-emerald-600`} />
                    ) : item.type === 'import' ? (
                      <Upload className={`w-5 h-5 text-blue-600`} />
                    ) : (
                      <UserCheck className={`w-5 h-5 text-gray-600`} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900">{item.action}</p>
                    <p className="text-sm text-gray-600">{item.user}</p>
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
              View All Activity →
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
