import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminLayout } from '@/app/components/AdminLayout';
import { directoryAPI } from '@/app/utils/api';
import { Search, Users, Eye, Edit, UserCircle2 } from 'lucide-react';
import { toast } from 'sonner';

interface DirectoryMember {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  area_of_work: string;
  current_role: string;
  organization: string;
  comment: string;
  member_role: 'mentor' | 'mentee' | 'member';
  is_visible: boolean;
  created_at: string;
}

const roleClass: Record<DirectoryMember['member_role'], string> = {
  mentor: 'bg-blue-100 text-blue-700 border-blue-200',
  mentee: 'bg-purple-100 text-purple-700 border-purple-200',
  member: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

function initials(firstName: string, lastName: string) {
  const first = firstName?.trim()?.[0] ?? '';
  const last = lastName?.trim()?.[0] ?? '';
  const value = `${first}${last}`.toUpperCase();
  return value || 'BS';
}

function roleLabel(role: DirectoryMember['member_role']) {
  if (role === 'mentor') return 'Mentor';
  if (role === 'mentee') return 'Mentee';
  return 'Community Member';
}

export default function ScholarDirectoryPage() {
  const navigate = useNavigate();
  const [members, setMembers] = useState<DirectoryMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | DirectoryMember['member_role']>('all');

  useEffect(() => {
    const loadMembers = async () => {
      try {
        const response = await directoryAPI.getMembers({ includeHidden: true, allowMockFallback: false });
        if (response.success) {
          setMembers(response.members || []);
        } else {
          toast.error(response.error || 'Failed to load directory members');
        }
      } catch (error) {
        toast.error('Failed to load directory members');
      } finally {
        setLoading(false);
      }
    };

    void loadMembers();
  }, []);

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      if (roleFilter !== 'all' && member.member_role !== roleFilter) return false;

      if (!searchQuery.trim()) return true;

      const query = searchQuery.toLowerCase();
      const fullName = `${member.first_name} ${member.last_name}`.toLowerCase();

      return (
        fullName.includes(query) ||
        member.email.toLowerCase().includes(query) ||
        (member.current_role || '').toLowerCase().includes(query) ||
        (member.area_of_work || '').toLowerCase().includes(query) ||
        (member.organization || '').toLowerCase().includes(query) ||
        (member.comment || '').toLowerCase().includes(query)
      );
    });
  }, [members, roleFilter, searchQuery]);

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Scholar Directory</h1>
          <p className="text-gray-600">Browse members in grid view and open full profile details or edit directly.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-600">Total</p>
            <p className="text-2xl font-bold text-gray-900">{members.length}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-600">Mentors</p>
            <p className="text-2xl font-bold text-blue-700">{members.filter((m) => m.member_role === 'mentor').length}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-600">Mentees</p>
            <p className="text-2xl font-bold text-purple-700">{members.filter((m) => m.member_role === 'mentee').length}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-600">Community</p>
            <p className="text-2xl font-bold text-emerald-700">{members.filter((m) => m.member_role === 'member').length}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, role, area, organization, or description"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as 'all' | DirectoryMember['member_role'])}
              title="Filter members by role"
              aria-label="Filter members by role"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">All Roles</option>
              <option value="mentor">Mentor</option>
              <option value="mentee">Mentee</option>
              <option value="member">Community Member</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-600">Loading directory...</div>
        ) : filteredMembers.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-700 font-semibold">No members found</p>
            <p className="text-sm text-gray-500">Try changing filters or search keywords.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredMembers.map((member) => {
              const fullName = `${member.first_name || ''} ${member.last_name || ''}`.trim() || 'Unnamed Member';
              return (
                <article key={member.id} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {initials(member.first_name, member.last_name)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-gray-900 truncate">{fullName}</h3>
                        <p className="text-sm text-gray-500 truncate">{member.email}</p>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${roleClass[member.member_role]}`}>
                      {roleLabel(member.member_role)}
                    </span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <p className="text-sm text-gray-800"><span className="font-semibold">Role:</span> {member.current_role || 'Not provided'}</p>
                    <p className="text-sm text-gray-800"><span className="font-semibold">Area:</span> {member.area_of_work || 'Not provided'}</p>
                    <p className="text-sm text-gray-800"><span className="font-semibold">Organization:</span> {member.organization || 'Not provided'}</p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-3 mb-4 min-h-[72px]">
                    <p className="text-sm text-gray-700 line-clamp-3">
                      {member.comment?.trim() || 'No profile description provided yet.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/admin/profile/${member.id}`)}
                      className="flex-1 px-3 py-2.5 bg-white border border-gray-300 text-gray-800 rounded-lg hover:bg-gray-50 font-semibold text-sm flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                    <button
                      onClick={() => navigate(`/admin/profile/${member.id}?mode=edit`)}
                      className="flex-1 px-3 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-semibold text-sm flex items-center justify-center gap-2"
                    >
                      <Edit className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => navigate(`/admin/profile/${member.id}`)}
                      className="px-3 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50"
                      title="Open profile"
                    >
                      <UserCircle2 className="w-4 h-4 text-gray-700" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
