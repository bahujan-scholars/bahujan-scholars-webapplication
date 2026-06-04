import { AdminLayout } from '@/app/components/AdminLayout';
import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { adminAPI } from '@/app/utils/api';
import { toast } from 'sonner';
import {
  Users,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Edit,
  Trash2,
  Mail,
  MapPin,
  Briefcase,
  Clock,
  ChevronDown,
  Eye
} from 'lucide-react';

type UserRole = 'admin' | 'mentor' | 'mentee' | 'member';
type UserStatus = 'active' | 'pending' | 'rejected' | 'inactive';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  location?: string;
  organization?: string;
  joinedDate: string;
  lastActive?: string;
}

function getUserStatus(rawUser: any): UserStatus {
  if (rawUser.is_active === false) return 'inactive';

  if (rawUser.role === 'mentor') {
    const status = rawUser.mentor_application_status;
    if (status === 'approved') return 'active';
    if (status === 'pending' || status === 'rejected') return status;
    return 'pending';
  }

  if (rawUser.role === 'mentee') {
    const status = rawUser.mentee_application_status;
    if (status === 'approved') return 'active';
    if (status === 'pending' || status === 'rejected') return status;
    return 'pending';
  }

  return 'active';
}

function mapUser(rawUser: any): User {
  const fullName = rawUser.name || [rawUser.first_name, rawUser.last_name].filter(Boolean).join(' ');

  return {
    id: rawUser.id,
    name: fullName || rawUser.email,
    email: rawUser.email,
    role: rawUser.role,
    status: getUserStatus(rawUser),
    location: rawUser.location || rawUser.mentor_profiles?.[0]?.location || rawUser.mentee_profiles?.[0]?.location || '',
    organization: rawUser.institution || rawUser.mentor_profiles?.[0]?.institution || rawUser.mentee_profiles?.[0]?.institution || '',
    joinedDate: rawUser.created_at,
    lastActive: rawUser.last_login ? new Date(rawUser.last_login).toLocaleString() : undefined
  };
}

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<UserStatus | 'all'>('all');
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    setError('');

    const response = await adminAPI.getAllUsers();
    if (response.success) {
      setUsers((response.users || []).map(mapUser));
    } else {
      setError(response.error || 'Failed to load users');
      setUsers([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query);
      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [roleFilter, searchQuery, statusFilter, users]);

  const pendingUsers = filteredUsers.filter(u => u.status === 'pending');

  const handleApprove = (user: User) => {
    setSelectedUser(user);
    setShowApprovalModal(true);
  };

  const handleReject = (user: User) => {
    setSelectedUser(user);
    setShowRejectionModal(true);
  };

  const confirmApproval = async () => {
    if (!selectedUser) return;

    setSaving(true);
    const response = selectedUser.role === 'mentor'
      ? await adminAPI.approveMentor(selectedUser.id)
      : await adminAPI.approveMentee(selectedUser.id);

    if (response.success) {
      toast.success(`${selectedUser.name} approved`);
      await fetchUsers();
    } else {
      toast.error(response.error || 'Approval failed');
    }

    setSaving(false);
    setShowApprovalModal(false);
    setSelectedUser(null);
  };

  const confirmRejection = async () => {
    if (!selectedUser) return;

    setSaving(true);
    const response = selectedUser.role === 'mentor'
      ? await adminAPI.rejectMentor(selectedUser.id, rejectionReason)
      : await adminAPI.rejectMentee(selectedUser.id, rejectionReason);

    if (response.success) {
      toast.success(`${selectedUser.name} rejected`);
      await fetchUsers();
    } else {
      toast.error(response.error || 'Rejection failed');
    }

    setSaving(false);
    setShowRejectionModal(false);
    setSelectedUser(null);
    setRejectionReason('');
  };

  const getRoleBadge = (role: UserRole) => {
    const styles = {
      admin: 'bg-red-100 text-red-700 border-red-200',
      mentor: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      mentee: 'bg-blue-100 text-blue-700 border-blue-200',
      member: 'bg-gray-100 text-gray-700 border-gray-200',
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[role]}`}>
        {role.charAt(0).toUpperCase() + role.slice(1)}
      </span>
    );
  };

  const getStatusBadge = (status: UserStatus) => {
    const styles = {
      active: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      pending: 'bg-orange-100 text-orange-700 border-orange-200',
      rejected: 'bg-red-100 text-red-700 border-red-200',
      inactive: 'bg-gray-100 text-gray-700 border-gray-200',
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const stats = {
    total: users.length,
    pending: users.filter(u => u.status === 'pending').length,
    active: users.filter(u => u.status === 'active').length,
    mentors: users.filter(u => u.role === 'mentor').length,
    mentees: users.filter(u => u.role === 'mentee').length,
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link to="/admin" className="hover:text-blue-600">Dashboard</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">User Management</span>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
          <p className="text-gray-600">View, approve, and manage all platform users</p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="text-2xl font-bold text-gray-900">{loading ? '...' : stats.total}</div>
            <div className="text-sm text-gray-600 mt-1">Total Users</div>
          </div>
          <div className="bg-orange-50 rounded-lg border border-orange-200 p-4">
            <div className="text-2xl font-bold text-orange-600">{loading ? '...' : stats.pending}</div>
            <div className="text-sm text-orange-700 mt-1">Pending</div>
          </div>
          <div className="bg-emerald-50 rounded-lg border border-emerald-200 p-4">
            <div className="text-2xl font-bold text-emerald-600">{loading ? '...' : stats.active}</div>
            <div className="text-sm text-emerald-700 mt-1">Active</div>
          </div>
          <div className="bg-blue-50 rounded-lg border border-blue-200 p-4">
            <div className="text-2xl font-bold text-blue-600">{loading ? '...' : stats.mentors}</div>
            <div className="text-sm text-blue-700 mt-1">Mentors</div>
          </div>
          <div className="bg-purple-50 rounded-lg border border-purple-200 p-4">
            <div className="text-2xl font-bold text-purple-600">{loading ? '...' : stats.mentees}</div>
            <div className="text-sm text-purple-700 mt-1">Mentees</div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as UserRole | 'all')}
                className="pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Roles</option>
                <option value="mentor">Mentors</option>
                <option value="mentee">Mentees</option>
                <option value="member">Members</option>
                <option value="admin">Admins</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as UserStatus | 'all')}
                className="pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="active">Active</option>
                <option value="rejected">Rejected</option>
                <option value="inactive">Inactive</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {pendingUsers.length > 0 && (
          <div className="bg-orange-50 rounded-xl border border-orange-200 p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Pending Approvals</h2>
                <p className="text-sm text-gray-600">{pendingUsers.length} users waiting for review</p>
              </div>
            </div>

            <div className="space-y-3">
              {pendingUsers.map((user) => (
                <div key={user.id} className="bg-white rounded-lg border border-orange-200 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{user.name}</h3>
                        {getRoleBadge(user.role)}
                      </div>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          {user.email}
                        </div>
                        {user.location && (
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {user.location}
                          </div>
                        )}
                        {user.organization && (
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4" />
                            {user.organization}
                          </div>
                        )}
                      </div>
                    </div>
                    {(user.role === 'mentor' || user.role === 'mentee') && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(user)}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                        >
                          <CheckCircle className="w-4 h-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(user)}
                          className="px-4 py-2 bg-white hover:bg-gray-50 text-red-600 border border-red-200 rounded-lg font-medium transition-colors flex items-center gap-2"
                        >
                          <XCircle className="w-4 h-4" />
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">All Users</h2>
            <p className="text-sm text-gray-600 mt-0.5">
              {loading ? 'Loading users...' : `${filteredUsers.length} users found`}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Joined</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-semibold text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-600">{user.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">{getRoleBadge(user.role)}</td>
                    <td className="px-6 py-4">{getStatusBadge(user.status)}</td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{user.location || '-'}</div>
                      <div className="text-xs text-gray-500">{user.organization || ''}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {user.joinedDate ? new Date(user.joinedDate).toLocaleDateString() : '-'}
                      </div>
                      {user.lastActive && (
                        <div className="text-xs text-gray-500">Active: {user.lastActive}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View Details">
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Edit User">
                          <Edit className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="Remove User">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {!loading && filteredUsers.length === 0 && (
            <div className="px-6 py-12 text-center">
              <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600">No users found matching your filters</p>
            </div>
          )}
        </div>

        {showApprovalModal && selectedUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                Approve {selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1)}?
              </h3>
              <p className="text-gray-600 text-center mb-6">
                Approve <strong>{selectedUser.name}</strong> as a {selectedUser.role}? They will receive access to the platform.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowApprovalModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  onClick={confirmApproval}
                  className="flex-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
                  disabled={saving}
                >
                  {saving ? 'Approving...' : 'Confirm Approval'}
                </button>
              </div>
            </div>
          </div>
        )}

        {showRejectionModal && selectedUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">Reject Application?</h3>
              <p className="text-gray-600 text-center mb-4">
                Please provide a reason for rejecting <strong>{selectedUser.name}</strong>'s application.
              </p>
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Enter rejection reason..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent mb-4 min-h-[100px]"
              />
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowRejectionModal(false);
                    setRejectionReason('');
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  onClick={confirmRejection}
                  disabled={!rejectionReason.trim() || saving}
                  className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? 'Rejecting...' : 'Confirm Rejection'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
