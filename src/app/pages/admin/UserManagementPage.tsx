import { AdminLayout } from '@/app/components/AdminLayout';
import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { adminAPI } from '@/app/utils/api';
import { toast } from 'sonner';
import { useAuth } from '@/app/contexts/AuthContext';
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
  phone?: string;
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
    phone: rawUser.phone || rawUser.mentor_profiles?.[0]?.phone || rawUser.mentee_profiles?.[0]?.phone || '',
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
  const [importing, setImporting] = useState(false);
  const [importResults, setImportResults] = useState<any | null>(null);
  const [previewColumns, setPreviewColumns] = useState<string[]>([]);
  const [previewRows, setPreviewRows] = useState<any[]>([]);
  const [parsedFullRows, setParsedFullRows] = useState<any[]>([]);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [mappingTarget, setMappingTarget] = useState<'users' | 'directory' | null>(null);
  const { user: currentUser } = useAuth();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editPayload, setEditPayload] = useState<any>(null);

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

  // Robust CSV parser (handles quoted fields and commas inside quotes)
  const parseCSV = (text: string) => {
    const lines = text.split(/\r?\n/);
    if (lines.length === 0) return { header: [], rows: [] };

    // Helper to split a CSV line respecting quoted fields
    const splitLine = (line: string) => {
      const result: string[] = [];
      let cur = '';
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
          if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
          else inQuotes = !inQuotes;
        } else if (ch === ',' && !inQuotes) {
          result.push(cur);
          cur = '';
        } else {
          cur += ch;
        }
      }
      result.push(cur);
      return result.map(s => s.trim().replace(/^"|"$/g, ''));
    };

    // Find header: first non-empty line
    let headerLineIndex = 0;
    while (headerLineIndex < lines.length && lines[headerLineIndex].trim() === '') headerLineIndex++;
    if (headerLineIndex >= lines.length) return { header: [], rows: [] };
    const header = splitLine(lines[headerLineIndex]).map(h => h.trim()).filter(Boolean);

    const rows: any[] = [];
    for (let i = headerLineIndex + 1; i < lines.length; i++) {
      const raw = lines[i];
      if (raw.trim() === '') continue;
      const cols = splitLine(raw);
      const obj: Record<string, string> = {};
      header.forEach((h, idx) => obj[h] = cols[idx] ?? '');
      rows.push(obj);
    }

    return { header, rows };
  };

  const handleUsersFile = async (file?: File) => {
    if (!file) return;
    setImporting(true);
    setImportResults(null);
    try {
      const text = await file.text();
      const { header, rows } = parseCSV(text);
      setPreviewColumns(header);
      setPreviewRows(rows.slice(0, 10));
      setParsedFullRows(rows);
      setMappingTarget('users');
      setShowPreviewModal(true);
    } catch (error: any) {
      console.error('Import users failed', error);
      toast.error(error?.message || 'Import failed');
      setImporting(false);
    }
  };

  const handleDirectoryFile = async (file?: File) => {
    if (!file) return;
    setImporting(true);
    setImportResults(null);
    try {
      const text = await file.text();
      const { header, rows } = parseCSV(text);
      setPreviewColumns(header);
      setPreviewRows(rows.slice(0, 10));
      setParsedFullRows(rows);
      setMappingTarget('directory');
      setShowPreviewModal(true);
    } catch (error: any) {
      console.error('Import directory failed', error);
      toast.error(error?.message || 'Import failed');
      setImporting(false);
    }
  };

  // Expected fields
  const EXPECTED_USER_FIELDS = ['email','first_name','last_name','name','role','password'];
  const EXPECTED_DIRECTORY_FIELDS = ['name','email','institution','degree','field','country','city','year','linkedIn','member_role','is_visible'];

  // Create missing fields on the server if user approves
  const createMissingFields = async (missing: string[], target: 'users' | 'directory') => {
    if (!missing.length) return { success: true };
    // Limit creation to admin users
    if (!currentUser || currentUser.role !== 'admin') {
      return { success: false, error: 'Admin privileges required to create fields' };
    }

    const results = [] as any[];
    for (const fld of missing) {
      const normalized = fld.replace(/\s+/g, '_').toLowerCase();
      const payload = { name: normalized, label: fld, type: 'text' };
      if (target === 'users') {
        const res = await adminAPI.createUserField(payload);
        results.push(res);
      } else {
        const res = await adminAPI.createDirectoryField(payload);
        results.push(res);
      }
    }
    return { success: true, results };
  };

  // After preview approval, perform import with mapping
  const confirmImport = async (fullRows: any[], selectedCreateFields?: string[]) => {
    if (!mappingTarget) return;
    setImporting(true);
    try {
      const detected = previewColumns;
      // Determine which fields to create: use user selection if provided, else auto-detect missing
      let missing: string[] = [];
      if (selectedCreateFields && selectedCreateFields.length) {
        missing = selectedCreateFields;
      } else {
        missing = detected.filter(c => {
          const key = c.replace(/\s+/g,'_').toLowerCase();
          if (mappingTarget === 'users') return !EXPECTED_USER_FIELDS.includes(key);
          return !EXPECTED_DIRECTORY_FIELDS.includes(key);
        });
      }

      if (missing.length) {
        const createRes = await createMissingFields(missing, mappingTarget);
        if (!createRes.success) {
          toast.error(createRes.error || 'Failed to create fields');
          setImporting(false);
          return;
        }
      }

      if (mappingTarget === 'users') {
        const usersPayload = fullRows.map(r => ({
          email: (r.email || r.Email || '').toLowerCase(),
          first_name: r.first_name || r['First Name'] || r.firstName || '',
          last_name: r.last_name || r['Last Name'] || r.lastName || '',
          name: r.name || `${r.first_name || ''} ${r.last_name || ''}`.trim(),
          role: (r.role || 'member').toLowerCase(),
          password: r.password || ''
        }));
        const res = await adminAPI.importUsers(usersPayload);
        setImportResults(res.results || res);
        if (res.success) {
          toast.success('Users import completed');
          await fetchUsers();
        } else toast.error(res.error || 'Import failed');
      } else {
        const membersPayload = fullRows.map(r => ({
          first_name: r.first_name || r['First Name'] || '',
          last_name: r.last_name || r['Last Name'] || '',
          name: r.name || `${r.first_name || ''} ${r.last_name || ''}`.trim(),
          email: (r.email || r.Email || '').toLowerCase(),
          institution: r.institution || '',
          degree: r.degree || '',
          field: r.field || '',
          country: r.country || '',
          city: r.city || '',
          year: r.year || '',
          linkedIn: r.linkedIn || r.LinkedIn || '',
          member_role: (r.member_role || r.role || 'member').toLowerCase(),
          is_visible: (r.is_visible || 'true').toLowerCase() !== 'false'
        }));
        const res = await adminAPI.importDirectory(membersPayload);
        setImportResults(res.results || res);
        if (res.success) toast.success('Directory import completed'); else toast.error(res.error || 'Import failed');
      }

    } catch (error: any) {
      console.error('Confirm import failed', error);
      toast.error(error?.message || 'Import error');
    } finally {
      setImporting(false);
      setShowPreviewModal(false);
      setMappingTarget(null);
    }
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
      // Log full response for debugging (inspect browser console)
      console.error('Reject API response error:', response);
      // Defensive: re-check server state in case the DB update succeeded but the response failed (e.g., email send error)
      try {
        const usersResp = await adminAPI.getAllUsers();
        if (usersResp.success && Array.isArray(usersResp.users)) {
          const raw = usersResp.users.find((u: any) => u.id === selectedUser.id);
          if (raw) {
            const mapped = mapUser(raw);
            if (mapped.status === 'rejected') {
              // Server-side update succeeded despite the prior error
              toast.success(`${selectedUser.name} rejected`);
              await fetchUsers();
              setSaving(false);
              setShowRejectionModal(false);
              setSelectedUser(null);
              setRejectionReason('');
              return;
            }
          }
        }
      } catch (err) {
        console.error('Error re-checking users after failed reject:', err);
      }

      // Show a more informative toast when possible
      const msg = response?.error || (response?.message ? JSON.stringify(response.message) : 'Rejection failed');
      toast.error(msg);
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

        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Bulk Import</h3>
          <p className="text-sm text-gray-600 mb-4">Import users or directory members from a CSV file. CSV should include a header row with column names (e.g., email, first_name, last_name, role).</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-dashed rounded-lg">
              <div className="text-sm font-medium text-gray-900 mb-2">Import Users (create accounts)</div>
              <input
                type="file"
                accept=".csv,text/csv"
                onChange={(e) => handleUsersFile(e.target.files?.[0])}
                className="w-full"
              />
              <div className="text-xs text-gray-500 mt-2">Optional: include `password` column to set initial password. Missing passwords will generate invites.</div>
            </div>

            <div className="p-4 border border-dashed rounded-lg">
              <div className="text-sm font-medium text-gray-900 mb-2">Import Directory Members</div>
              <input
                type="file"
                accept=".csv,text/csv"
                onChange={(e) => handleDirectoryFile(e.target.files?.[0])}
                className="w-full"
              />
              <div className="text-xs text-gray-500 mt-2">Expected columns: name, email, institution, degree, field, country, city, year, linkedIn, member_role</div>
            </div>
          </div>

          {importing && (
            <div className="mt-3 text-sm text-gray-600">Importing... please wait.</div>
          )}

          {importResults && (
            <div className="mt-3 text-sm">
              <pre className="overflow-auto text-xs bg-gray-50 p-3 rounded border">{JSON.stringify(importResults, null, 2)}</pre>
            </div>
          )}
        </div>

        {showPreviewModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-4xl w-full p-6 overflow-auto">
              <h3 className="text-lg font-bold mb-2">Preview Import ({mappingTarget})</h3>
              <p className="text-sm text-gray-600 mb-4">Detected columns and first few rows. Review mapping and choose whether to create any missing fields.</p>

              <div className="mb-4">
                <div className="text-sm font-medium mb-2">Detected Columns</div>
                <div className="flex flex-wrap gap-2">
                  {previewColumns.map(c => (
                    <span key={c} className="px-2 py-1 bg-gray-100 rounded text-xs">{c}</span>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <div className="text-sm font-medium mb-2">Sample Rows</div>
                <div className="overflow-auto border rounded">
                  <table className="min-w-full text-xs">
                    <thead className="bg-gray-50 text-left">
                      <tr>
                        {previewColumns.map(c => <th key={c} className="px-2 py-1 border">{c}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {previewRows.map((r, idx) => (
                        <tr key={idx} className="odd:bg-white even:bg-gray-50">
                          {previewColumns.map(c => <td key={c} className="px-2 py-1 border">{r[c]}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-sm font-medium mb-2">Missing Fields</div>
                <div className="space-y-2">
                  {previewColumns.filter(c => {
                    const key = c.replace(/\s+/g,'_').toLowerCase();
                    return mappingTarget === 'users'
                      ? !EXPECTED_USER_FIELDS.includes(key)
                      : !EXPECTED_DIRECTORY_FIELDS.includes(key);
                  }).map(c => (
                    <div key={c} className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="w-4 h-4" id={`create-${c}`} />
                      <label htmlFor={`create-${c}`} className="text-sm">Create field "{c}"</label>
                    </div>
                  ))}
                  {previewColumns.filter(c => {
                    const key = c.replace(/\s+/g,'_').toLowerCase();
                    return mappingTarget === 'users'
                      ? !EXPECTED_USER_FIELDS.includes(key)
                      : !EXPECTED_DIRECTORY_FIELDS.includes(key);
                  }).length === 0 && (
                    <div className="text-sm text-gray-600">No missing fields detected.</div>
                  )}
                </div>
              </div>

              <div className="flex gap-3 justify-end">
                <button onClick={() => { setShowPreviewModal(false); setImporting(false); }} className="px-4 py-2 border rounded">Cancel</button>
                <button
                  onClick={async () => {
                    // collect selected new fields
                    const checkboxes = Array.from(document.querySelectorAll('[id^="create-"]')) as HTMLInputElement[];
                    const toCreate = checkboxes.filter(cb => cb.checked).map(cb => cb.id.replace(/^create-/, ''));
                    // Use full parsed rows for import
                    await confirmImport(parsedFullRows.length ? parsedFullRows : previewRows, toCreate);
                  }}
                  className="px-4 py-2 bg-emerald-600 text-white rounded"
                >Import</button>
              </div>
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
                          {user.phone && (
                            <div className="text-xs text-gray-500">{user.phone}</div>
                          )}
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
                        <button onClick={async () => {
                          setSelectedUser(user);
                          // fetch fresh details
                          try {
                            const res = await adminAPI.getUser(user.id);
                            if (res.user) {
                              setSelectedUser(mapUser(res.user));
                              setShowViewModal(true);
                            } else {
                              setSelectedUser(user);
                              setShowViewModal(true);
                            }
                          } catch (err) {
                            console.error('View user failed', err);
                            setShowViewModal(true);
                          }
                        }} className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View Details">
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>

                        <button onClick={async () => {
                          setSelectedUser(user);
                          // prepare edit payload
                          setEditPayload({ name: user.name, email: user.email, role: user.role });
                          setShowEditModal(true);
                        }} className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Edit User">
                          <Edit className="w-4 h-4 text-gray-600" />
                        </button>

                        <button onClick={() => { setSelectedUser(user); setShowDeleteModal(true); }} className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="Remove User">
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

        {showViewModal && selectedUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-400 to-blue-500 flex items-center justify-center text-white text-2xl font-semibold">
                    {((selectedUser.name || '').split(' ').map(n=>n[0]).slice(0,2).join('') || selectedUser.email?.[0] || 'U').toUpperCase()}
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{selectedUser.name}</h3>
                      <div className="text-sm text-gray-500 mt-1">{selectedUser.email}</div>
                      <div className="mt-3 flex items-center gap-2">
                        <span className="px-2 py-1 rounded-full text-xs font-semibold border bg-gray-50">Role: {selectedUser.role}</span>
                        <span className="px-2 py-1 rounded-full text-xs font-semibold border bg-gray-50">Status: {selectedUser.status}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button onClick={() => { setShowViewModal(false); setShowEditModal(true); setEditPayload({ name: selectedUser.name, email: selectedUser.email, role: selectedUser.role }); }} className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md">Edit</button>
                      <button onClick={() => { setShowViewModal(false); setShowDeleteModal(true); }} className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 border rounded-md">Delete</button>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                    <div className="space-y-2">
                      <div className="text-xs text-gray-500">Location</div>
                      <div className="text-gray-900">{selectedUser.location || '-'}</div>

                      <div className="text-xs text-gray-500 mt-3">Organization</div>
                      <div className="text-gray-900">{selectedUser.organization || '-'}</div>

                      <div className="text-xs text-gray-500 mt-3">Joined</div>
                      <div className="text-gray-900">{selectedUser.joinedDate ? new Date(selectedUser.joinedDate).toLocaleString() : '-'}</div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs text-gray-500">Last Active</div>
                      <div className="text-gray-900">{selectedUser.lastActive || '-'}</div>

                      <div className="text-xs text-gray-500 mt-3">Application Status</div>
                      <div className="text-gray-900">{selectedUser.status}</div>

                      <div className="text-xs text-gray-500 mt-3">Phone</div>
                      <div className="text-gray-900">{selectedUser.phone || '-'}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t pt-4 flex items-center justify-end gap-3">
                <button onClick={() => setShowViewModal(false)} className="px-4 py-2 border rounded-md">Close</button>
              </div>
            </div>
          </div>
        )}

        {showEditModal && selectedUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-lg w-full p-6">
              <h3 className="text-xl font-bold mb-2">Edit User</h3>
              <div className="space-y-3 mb-4">
                <label className="text-sm">Name</label>
                <input value={editPayload?.name || ''} onChange={(e) => setEditPayload((p: any) => ({ ...p, name: e.target.value }))} className="w-full px-3 py-2 border rounded" />
                <label className="text-sm">Email</label>
                <input value={editPayload?.email || ''} onChange={(e) => setEditPayload((p: any) => ({ ...p, email: e.target.value }))} className="w-full px-3 py-2 border rounded" />
                <label className="text-sm">Role</label>
                <select value={editPayload?.role || 'member'} onChange={(e) => setEditPayload((p: any) => ({ ...p, role: e.target.value }))} className="w-full px-3 py-2 border rounded">
                  <option value="admin">Admin</option>
                  <option value="mentor">Mentor</option>
                  <option value="mentee">Mentee</option>
                  <option value="member">Member</option>
                </select>
              </div>
              <div className="flex gap-3 justify-end">
                <button onClick={() => setShowEditModal(false)} className="px-4 py-2 border rounded">Cancel</button>
                <button onClick={async () => {
                  if (!selectedUser) return;
                  setSaving(true);
                  try {
                    const resp = await adminAPI.updateUser(selectedUser.id, editPayload);
                    if (resp.user) {
                      toast.success('User updated');
                      await fetchUsers();
                      setShowEditModal(false);
                    } else {
                      toast.error(resp.error || 'Update failed');
                    }
                  } catch (err) {
                    console.error('Update user error', err);
                    toast.error('Update failed');
                  } finally { setSaving(false); }
                }} className="px-4 py-2 bg-emerald-600 text-white rounded">Save</button>
              </div>
            </div>
          </div>
        )}

        {showDeleteModal && selectedUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold mb-2">Confirm Remove User</h3>
              <p className="text-sm text-gray-600 mb-4">Are you sure you want to permanently delete <strong>{selectedUser.name}</strong>? This action is irreversible.</p>
              <div className="flex gap-3 justify-end">
                <button onClick={() => { setShowDeleteModal(false); setSelectedUser(null); }} className="px-4 py-2 border rounded">Cancel</button>
                <button onClick={async () => {
                  if (!selectedUser) return;
                  setSaving(true);
                  try {
                    // Perform permanent delete via server DELETE /users/:id
                    const resp = await adminAPI.deleteUserById(selectedUser.id);
                    if (resp && resp.success) {
                      toast.success('User deleted');
                      await fetchUsers();
                      setShowDeleteModal(false);
                      setSelectedUser(null);
                    } else {
                      console.error('Delete failed', resp);
                      toast.error(resp?.error || 'Remove failed');
                    }
                  } catch (err) {
                    console.error('Remove user error', err);
                    toast.error('Remove failed');
                  } finally { setSaving(false); }
                }} className="px-4 py-2 bg-red-600 text-white rounded">Remove</button>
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
