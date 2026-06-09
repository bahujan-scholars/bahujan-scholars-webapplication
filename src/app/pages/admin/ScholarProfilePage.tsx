import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AdminLayout } from '@/app/components/AdminLayout';
import { directoryAPI } from '@/app/utils/api';
import { ArrowLeft, Save, Edit, X, UserCircle2, Mail, Briefcase, Building2, Calendar, Eye } from 'lucide-react';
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

function roleLabel(role: DirectoryMember['member_role']) {
  if (role === 'mentor') return 'Mentor';
  if (role === 'mentee') return 'Mentee';
  return 'Community Member';
}

function initials(firstName: string, lastName: string) {
  const first = firstName?.trim()?.[0] ?? '';
  const last = lastName?.trim()?.[0] ?? '';
  return (`${first}${last}`.toUpperCase() || 'BS');
}

export default function ScholarProfilePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const [member, setMember] = useState<DirectoryMember | null>(null);
  const [draft, setDraft] = useState<Partial<DirectoryMember>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const isEditing = searchParams.get('mode') === 'edit';

  useEffect(() => {
    const fetchMember = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        const response = await directoryAPI.getMember(id);
        if (!response.success || !response.member) {
          toast.error('Member not found');
          navigate('/admin/directory');
          return;
        }

        setMember(response.member);
        setDraft(response.member);
      } catch (error) {
        toast.error('Failed to load member profile');
        navigate('/admin/directory');
      } finally {
        setLoading(false);
      }
    };

    void fetchMember();
  }, [id, navigate]);

  const fullName = useMemo(() => {
    if (!member) return '';
    return `${member.first_name || ''} ${member.last_name || ''}`.trim() || 'Unnamed Member';
  }, [member]);

  const updateField = <K extends keyof DirectoryMember>(key: K, value: DirectoryMember[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!id || !member) return;

    const payload: Partial<DirectoryMember> = {
      first_name: draft.first_name?.trim() || '',
      last_name: draft.last_name?.trim() || '',
      email: draft.email?.trim() || '',
      member_role: (draft.member_role || member.member_role) as DirectoryMember['member_role'],
      current_role: draft.current_role?.trim() || '',
      area_of_work: draft.area_of_work?.trim() || '',
      organization: draft.organization?.trim() || '',
      comment: draft.comment?.trim() || '',
      is_visible: Boolean(draft.is_visible),
    };

    if (!payload.first_name || !payload.last_name || !payload.email) {
      toast.error('First name, last name, and email are required');
      return;
    }

    setSaving(true);
    try {
      const response = await directoryAPI.updateMember(id, payload);
      if (!response.success) {
        toast.error(response.error || 'Failed to update profile');
        return;
      }

      const updatedMember = { ...member, ...payload } as DirectoryMember;
      setMember(updatedMember);
      setDraft(updatedMember);
      toast.success('Profile updated successfully');
      setSearchParams({});
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    if (!member) return;
    setDraft(member);
    setSearchParams({});
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-600">Loading profile...</div>
        </div>
      </AdminLayout>
    );
  }

  if (!member) {
    return (
      <AdminLayout>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-600">Profile not found.</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate('/admin/directory')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 font-semibold"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Directory
        </button>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="flex items-start gap-4 min-w-0">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
                {initials(member.first_name, member.last_name)}
              </div>
              <div className="min-w-0">
                <h1 className="text-2xl font-bold text-gray-900 truncate">{fullName}</h1>
                <p className="text-gray-600 truncate">{member.email}</p>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${roleClass[member.member_role]}`}>
                    {roleLabel(member.member_role)}
                  </span>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${member.is_visible ? 'bg-green-100 text-green-700 border-green-200' : 'bg-amber-100 text-amber-700 border-amber-200'}`}>
                    {member.is_visible ? 'Visible' : 'Hidden'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!isEditing ? (
                <>
                  <button
                    onClick={() => setSearchParams({ mode: 'edit' })}
                    className="px-4 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-semibold flex items-center gap-2"
                  >
                    <Edit className="w-4 h-4" />
                    Edit Profile
                  </button>
                  <button
                    onClick={() => navigate(`/admin/profile/${member.id}`)}
                    className="px-4 py-2.5 bg-white border border-gray-300 text-gray-800 rounded-lg hover:bg-gray-50 font-semibold flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    View Mode
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleCancelEdit}
                    className="px-4 py-2.5 bg-white border border-gray-300 text-gray-800 rounded-lg hover:bg-gray-50 font-semibold flex items-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="px-4 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-60 font-semibold flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <UserCircle2 className="w-5 h-5" />
              Basic Information
            </h2>

            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label htmlFor="member-first-name" className="block text-sm font-semibold text-gray-700 mb-1">First Name</label>
                  <input
                    id="member-first-name"
                    title="First name"
                    value={draft.first_name || ''}
                    onChange={(e) => updateField('first_name', e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label htmlFor="member-last-name" className="block text-sm font-semibold text-gray-700 mb-1">Last Name</label>
                  <input
                    id="member-last-name"
                    title="Last name"
                    value={draft.last_name || ''}
                    onChange={(e) => updateField('last_name', e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label htmlFor="member-email" className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                  <input
                    id="member-email"
                    title="Email"
                    type="email"
                    value={draft.email || ''}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label htmlFor="member-role" className="block text-sm font-semibold text-gray-700 mb-1">Member Role</label>
                  <select
                    id="member-role"
                    title="Member role"
                    value={draft.member_role || member.member_role}
                    onChange={(e) => updateField('member_role', e.target.value as DirectoryMember['member_role'])}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="mentor">Mentor</option>
                    <option value="mentee">Mentee</option>
                    <option value="member">Community Member</option>
                  </select>
                </div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <input
                    type="checkbox"
                    checked={Boolean(draft.is_visible)}
                    onChange={(e) => updateField('is_visible', e.target.checked)}
                    className="w-4 h-4"
                  />
                  Visible in directory
                </label>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-500">First Name</p>
                  <p className="text-sm font-medium text-gray-900">{member.first_name || 'Not provided'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Last Name</p>
                  <p className="text-sm font-medium text-gray-900">{member.last_name || 'Not provided'}</p>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="text-sm font-medium text-gray-900">{member.email}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Member Role</p>
                  <p className="text-sm font-medium text-gray-900">{roleLabel(member.member_role)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Visibility</p>
                  <p className="text-sm font-medium text-gray-900">{member.is_visible ? 'Visible' : 'Hidden'}</p>
                </div>
              </div>
            )}
          </section>

          <section className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5" />
              Professional Details
            </h2>

            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label htmlFor="member-current-role" className="block text-sm font-semibold text-gray-700 mb-1">Current Role</label>
                  <input
                    id="member-current-role"
                    title="Current role"
                    value={draft.current_role || ''}
                    onChange={(e) => updateField('current_role', e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label htmlFor="member-area-of-work" className="block text-sm font-semibold text-gray-700 mb-1">Area of Work</label>
                  <input
                    id="member-area-of-work"
                    title="Area of work"
                    value={draft.area_of_work || ''}
                    onChange={(e) => updateField('area_of_work', e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label htmlFor="member-organization" className="block text-sm font-semibold text-gray-700 mb-1">Organization</label>
                  <input
                    id="member-organization"
                    title="Organization"
                    value={draft.organization || ''}
                    onChange={(e) => updateField('organization', e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <Briefcase className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500">Current Role</p>
                    <p className="text-sm font-medium text-gray-900">{member.current_role || 'Not provided'}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Area of Work</p>
                  <p className="text-sm font-medium text-gray-900">{member.area_of_work || 'Not provided'}</p>
                </div>
                <div className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500">Organization</p>
                    <p className="text-sm font-medium text-gray-900">{member.organization || 'Not provided'}</p>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>

        <section className="bg-white rounded-xl border border-gray-200 p-6 mt-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Profile Description</h2>
          {isEditing ? (
            <textarea
              value={draft.comment || ''}
              onChange={(e) => updateField('comment', e.target.value)}
              rows={5}
              placeholder="Add a short profile summary"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          ) : (
            <p className="text-gray-700 leading-relaxed">{member.comment || 'No description provided.'}</p>
          )}
        </section>

        <section className="bg-white rounded-xl border border-gray-200 p-6 mt-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Record Metadata</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-gray-500">Created At</p>
                <p className="text-gray-900 font-medium">
                  {member.created_at ? new Date(member.created_at).toLocaleString() : 'Not available'}
                </p>
              </div>
            </div>
            <div>
              <p className="text-gray-500">Directory Member ID</p>
              <p className="text-gray-900 font-medium break-all">{member.id}</p>
            </div>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
