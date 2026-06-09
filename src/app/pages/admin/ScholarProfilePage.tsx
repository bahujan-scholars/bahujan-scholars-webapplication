import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AdminLayout } from '@/app/components/AdminLayout';
import { directoryAPI } from '@/app/utils/api';
import {
  ArrowLeft, Save, Edit, X, Mail, Briefcase, Building2, GraduationCap,
  MapPin, Globe, BookOpen, Target, Heart, Users, CheckCircle, Clock,
  Calendar, User, Shield
} from 'lucide-react';
import { toast } from 'sonner';

interface DirectoryMember {
  id: string; user_id?: string;
  first_name: string; last_name: string; email: string;
  area_of_work: string; current_role: string; organization: string;
  comment: string; member_role: 'mentor' | 'mentee' | 'member';
  is_visible: boolean; created_at: string;
}
interface UserData {
  id: string; email: string; name: string; first_name: string; last_name: string;
  role: string; created_at: string;
  mentee_application_status: string; mentor_application_status: string;
  mentor_assigned: boolean; is_active: boolean; email_verified: boolean;
}
interface MentorProfile {
  education_level: string; subject_of_degree: string; institution: string;
  occupation: string; has_international_experience: string;
  international_experience_details: string; motivation: string;
  suggested_mentors: string; location: string;
  application_date: string; approved_date: string;
}
interface MenteeProfile {
  education_level: string; discipline: string; area_of_study: string;
  institution: string; career_goals: string; mentorship_needs: string;
  motivation: string; location: string;
  application_date: string; approved_date: string;
}

const roleMeta: Record<string, { label: string; cls: string }> = {
  mentor: { label: 'Mentor', cls: 'bg-blue-100 text-blue-700 border-blue-200' },
  mentee: { label: 'Mentee', cls: 'bg-purple-100 text-purple-700 border-purple-200' },
  member: { label: 'Community Member', cls: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
};
const statusMeta: Record<string, { label: string; cls: string }> = {
  approved: { label: 'Approved', cls: 'bg-green-100 text-green-700 border-green-200' },
  pending:  { label: 'Pending',  cls: 'bg-amber-100 text-amber-700 border-amber-200' },
  rejected: { label: 'Rejected', cls: 'bg-red-100 text-red-700 border-red-200' },
  none:     { label: 'N/A',      cls: 'bg-gray-100 text-gray-500 border-gray-200' },
};

function Avatar({ first, last }: { first: string; last: string }) {
  const initials = `${first?.[0] ?? ''}${last?.[0] ?? ''}`.toUpperCase() || 'BS';
  return (
    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-500 via-cyan-500 to-blue-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg flex-shrink-0">
      {initials}
    </div>
  );
}

function Field({ label, value, icon: Icon }: { label: string; value?: string | null; icon?: any }) {
  return (
    <div className="flex items-start gap-3">
      {Icon && <Icon className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />}
      <div className="min-w-0">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">{label}</p>
        <p className="text-sm text-gray-900 mt-0.5 leading-relaxed">{value?.trim() || <span className="text-gray-400 italic">Not provided</span>}</p>
      </div>
    </div>
  );
}

function Section({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100 bg-gray-50">
        <Icon className="w-4 h-4 text-teal-600" />
        <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">{title}</h2>
      </div>
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">{children}</div>
    </div>
  );
}

function LongField({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="sm:col-span-2">
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">{label}</p>
      <p className="text-sm text-gray-900 leading-relaxed bg-gray-50 rounded-xl p-4 border border-gray-100">
        {value?.trim() || <span className="text-gray-400 italic">Not provided</span>}
      </p>
    </div>
  );
}

function EditInput({ label, value, onChange, type = 'text', id }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; id: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">{label}</label>
      <input id={id} type={type} title={label} value={value} onChange={e => onChange(e.target.value)}
        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent bg-gray-50" />
    </div>
  );
}

function EditTextarea({ label, value, onChange, id }: {
  label: string; value: string; onChange: (v: string) => void; id: string;
}) {
  return (
    <div className="sm:col-span-2">
      <label htmlFor={id} className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">{label}</label>
      <textarea id={id} title={label} rows={4} value={value} onChange={e => onChange(e.target.value)}
        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent bg-gray-50 resize-none" />
    </div>
  );
}

export default function ScholarProfilePage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const [dir, setDir] = useState<DirectoryMember | null>(null);
  const [user, setUser] = useState<UserData | null>(null);
  const [profile, setProfile] = useState<MentorProfile | MenteeProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState<Partial<DirectoryMember>>({});

  const isEditing = searchParams.get('mode') === 'edit';

  useEffect(() => {
    if (!id) { setLoading(false); return; }
    const load = async () => {
      try {
        const res = await (directoryAPI as any).getMemberFullProfile(id);
        if (!res.success || !res.directoryMember) {
          toast.error('Member not found');
          navigate('/admin/directory-management');
          return;
        }
        setDir(res.directoryMember);
        setDraft(res.directoryMember);
        setUser(res.userData ?? null);
        setProfile(res.profileData ?? null);
      } catch {
        toast.error('Failed to load profile');
        navigate('/admin/directory-management');
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, [id, navigate]);

  const set = (k: keyof DirectoryMember, v: any) => setDraft(p => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!id || !dir) return;
    const payload = {
      first_name: (draft.first_name ?? '').trim(),
      last_name: (draft.last_name ?? '').trim(),
      email: (draft.email ?? '').trim(),
      member_role: draft.member_role ?? dir.member_role,
      current_role: (draft.current_role ?? '').trim(),
      area_of_work: (draft.area_of_work ?? '').trim(),
      organization: (draft.organization ?? '').trim(),
      comment: (draft.comment ?? '').trim(),
      is_visible: Boolean(draft.is_visible),
    };
    if (!payload.first_name || !payload.last_name || !payload.email) {
      toast.error('Name and email are required');
      return;
    }
    setSaving(true);
    try {
      const res = await directoryAPI.updateMember(id, payload);
      if (!res.success) { toast.error((res as any).error ?? 'Failed to save'); return; }
      setDir({ ...dir, ...payload } as DirectoryMember);
      setDraft({ ...dir, ...payload } as DirectoryMember);
      toast.success('Profile updated');
      setSearchParams({});
    } catch { toast.error('Failed to save'); }
    finally { setSaving(false); }
  };

  const cancelEdit = () => { setDraft(dir ?? {}); setSearchParams({}); };

  if (loading) return <AdminLayout><div className="p-10 text-center text-gray-500">Loading profile…</div></AdminLayout>;
  if (!dir) return <AdminLayout><div className="p-10 text-center text-gray-500">Member not found.</div></AdminLayout>;

  const fullName = `${dir.first_name} ${dir.last_name}`.trim() || 'Unnamed Member';
  const rm = roleMeta[dir.member_role] ?? roleMeta.member;
  const appStatus = dir.member_role === 'mentor'
    ? (user?.mentor_application_status ?? 'none')
    : dir.member_role === 'mentee'
    ? (user?.mentee_application_status ?? 'none')
    : 'approved';
  const sm = statusMeta[appStatus] ?? statusMeta.none;
  const mentorProfile = dir.member_role === 'mentor' ? (profile as MentorProfile | null) : null;
  const menteeProfile = dir.member_role === 'mentee' ? (profile as MenteeProfile | null) : null;

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        <button onClick={() => navigate('/admin/directory-management')}
          className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Directory
        </button>

        {/* Hero */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-start gap-4">
              <Avatar first={dir.first_name} last={dir.last_name} />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{fullName}</h1>
                <p className="text-gray-500 text-sm mt-0.5">{dir.email}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${rm.cls}`}>{rm.label}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${sm.cls}`}>{sm.label}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${dir.is_visible ? 'bg-green-100 text-green-700 border-green-200' : 'bg-amber-100 text-amber-700 border-amber-200'}`}>
                    {dir.is_visible ? 'Visible' : 'Hidden'}
                  </span>
                  {user?.email_verified && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold border bg-sky-100 text-sky-700 border-sky-200 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {!isEditing ? (
                <button onClick={() => setSearchParams({ mode: 'edit' })}
                  className="px-4 py-2 bg-teal-600 text-white text-sm font-semibold rounded-xl hover:bg-teal-700 flex items-center gap-2 transition-colors">
                  <Edit className="w-4 h-4" /> Edit Profile
                </button>
              ) : (
                <>
                  <button onClick={cancelEdit}
                    className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-50 flex items-center gap-2">
                    <X className="w-4 h-4" /> Cancel
                  </button>
                  <button onClick={handleSave} disabled={saving}
                    className="px-4 py-2 bg-teal-600 text-white text-sm font-semibold rounded-xl hover:bg-teal-700 disabled:opacity-60 flex items-center gap-2 transition-colors">
                    <Save className="w-4 h-4" /> {saving ? 'Saving…' : 'Save'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Edit panel */}
        {isEditing && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100 bg-gray-50">
              <Edit className="w-4 h-4 text-teal-600" />
              <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Edit Directory Fields</h2>
            </div>
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <EditInput id="fn" label="First Name" value={draft.first_name ?? ''} onChange={v => set('first_name', v)} />
              <EditInput id="ln" label="Last Name" value={draft.last_name ?? ''} onChange={v => set('last_name', v)} />
              <EditInput id="em" label="Email" type="email" value={draft.email ?? ''} onChange={v => set('email', v)} />
              <div>
                <label htmlFor="mr" className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Member Role</label>
                <select id="mr" title="Member role" value={draft.member_role ?? dir.member_role}
                  onChange={e => set('member_role', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-400 bg-gray-50">
                  <option value="mentor">Mentor</option>
                  <option value="mentee">Mentee</option>
                  <option value="member">Community Member</option>
                </select>
              </div>
              <EditInput id="cr" label="Current Role / Position" value={draft.current_role ?? ''} onChange={v => set('current_role', v)} />
              <EditInput id="aw" label="Area of Work" value={draft.area_of_work ?? ''} onChange={v => set('area_of_work', v)} />
              <EditInput id="org" label="Organization" value={draft.organization ?? ''} onChange={v => set('organization', v)} />
              <div className="flex items-center gap-3">
                <input id="vis" type="checkbox" checked={Boolean(draft.is_visible)} onChange={e => set('is_visible', e.target.checked)} className="w-4 h-4 accent-teal-600" />
                <label htmlFor="vis" className="text-sm text-gray-700">Visible in public directory</label>
              </div>
              <EditTextarea id="cmt" label="Profile Description / Bio" value={draft.comment ?? ''} onChange={v => set('comment', v)} />
            </div>
            <p className="px-6 pb-5 text-xs text-gray-400">Signup application fields (education, motivation, etc.) below are read-only.</p>
          </div>
        )}

        {/* Account Info */}
        {user && (
          <Section title="Account Information" icon={Shield}>
            <Field icon={Mail} label="Email" value={user.email} />
            <Field icon={User} label="Full Name" value={user.name} />
            <Field icon={Calendar} label="Joined" value={user.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : undefined} />
            <Field icon={CheckCircle} label="Email Verified" value={user.email_verified ? 'Yes' : 'No'} />
            <Field icon={Clock} label="Account Status" value={user.is_active ? 'Active' : 'Inactive'} />
            {dir.member_role === 'mentee' && <Field icon={Users} label="Mentor Assigned" value={user.mentor_assigned ? 'Yes' : 'No'} />}
          </Section>
        )}

        {/* Directory fields */}
        <Section title="Directory Profile" icon={Briefcase}>
          <Field icon={Briefcase} label="Position / Role" value={dir.current_role} />
          <Field icon={BookOpen} label="Area of Work" value={dir.area_of_work} />
          <Field icon={Building2} label="Organization" value={dir.organization} />
          <Field icon={Globe} label="Directory Visibility" value={dir.is_visible ? 'Public' : 'Hidden'} />
          <LongField label="Bio / Description" value={dir.comment} />
        </Section>

        {/* Mentor sections */}
        {dir.member_role === 'mentor' && (
          <>
            <Section title="Education & Background" icon={GraduationCap}>
              <Field icon={GraduationCap} label="Highest Degree" value={mentorProfile?.education_level} />
              <Field icon={BookOpen} label="Subject of Degree" value={mentorProfile?.subject_of_degree} />
              <Field icon={Building2} label="Institution" value={mentorProfile?.institution} />
              <Field icon={Briefcase} label="Occupation" value={mentorProfile?.occupation} />
              <Field icon={MapPin} label="Location" value={mentorProfile?.location} />
              <Field icon={Globe} label="International Experience" value={
                mentorProfile?.has_international_experience === 'yes' ? 'Yes' :
                mentorProfile?.has_international_experience === 'no' ? 'No' :
                mentorProfile?.has_international_experience
              } />
              {mentorProfile?.international_experience_details && (
                <LongField label="International Experience Details" value={mentorProfile.international_experience_details} />
              )}
            </Section>
            <Section title="Motivation & Application" icon={Heart}>
              <LongField label="Motivation to Mentor" value={mentorProfile?.motivation} />
              <Field icon={Users} label="Suggested Mentors / References" value={mentorProfile?.suggested_mentors} />
              <Field icon={Calendar} label="Application Date" value={mentorProfile?.application_date ? new Date(mentorProfile.application_date).toLocaleDateString() : undefined} />
              <Field icon={CheckCircle} label="Approved Date" value={mentorProfile?.approved_date ? new Date(mentorProfile.approved_date).toLocaleDateString() : undefined} />
            </Section>
          </>
        )}

        {/* Mentee sections */}
        {dir.member_role === 'mentee' && (
          <>
            <Section title="Education" icon={GraduationCap}>
              <Field icon={GraduationCap} label="Highest Degree" value={menteeProfile?.education_level} />
              <Field icon={BookOpen} label="Discipline / Subject" value={menteeProfile?.discipline} />
              <Field icon={BookOpen} label="Area of Study" value={menteeProfile?.area_of_study} />
              <Field icon={Building2} label="Institution" value={menteeProfile?.institution} />
              <Field icon={MapPin} label="Location" value={menteeProfile?.location} />
            </Section>
            <Section title="Goals & Needs" icon={Target}>
              <LongField label="Academic & Career Goals" value={menteeProfile?.career_goals} />
              <LongField label="Mentorship Needs" value={menteeProfile?.mentorship_needs} />
              <LongField label="Motivation" value={menteeProfile?.motivation} />
            </Section>
            <Section title="Application Timeline" icon={Calendar}>
              <Field icon={Calendar} label="Application Date" value={menteeProfile?.application_date ? new Date(menteeProfile.application_date).toLocaleDateString() : undefined} />
              <Field icon={CheckCircle} label="Approved Date" value={menteeProfile?.approved_date ? new Date(menteeProfile.approved_date).toLocaleDateString() : undefined} />
            </Section>
          </>
        )}

        {/* Community sections */}
        {dir.member_role === 'member' && user && (
          <Section title="Membership Details" icon={Users}>
            <Field icon={Briefcase} label="Current Role" value={dir.current_role} />
            <Field icon={BookOpen} label="Area of Work" value={dir.area_of_work} />
            <Field icon={Building2} label="Organization" value={dir.organization} />
            <Field icon={Calendar} label="Member Since" value={new Date(user.created_at).toLocaleDateString()} />
          </Section>
        )}

        {/* Metadata */}
        <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Record Metadata</p>
          <div className="grid sm:grid-cols-2 gap-3 text-xs text-gray-500">
            <div><span className="font-medium text-gray-600">Directory ID:</span> {dir.id}</div>
            {dir.user_id && <div><span className="font-medium text-gray-600">User ID:</span> {dir.user_id}</div>}
            <div><span className="font-medium text-gray-600">Created:</span> {dir.created_at ? new Date(dir.created_at).toLocaleString() : 'N/A'}</div>
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
