import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AdminLayout } from '@/app/components/AdminLayout';
import { directoryAPI } from '@/app/utils/api';
import {
  ArrowLeft,
  Save,
  Edit,
  X,
  Mail,
  Briefcase,
  Building2,
  GraduationCap,
  MapPin,
  Globe,
  BookOpen,
  Target,
  Heart,
  Users,
  CheckCircle,
  Clock,
  Calendar,
  User,
  Shield,
  AlertCircle,
} from 'lucide-react';
import { toast } from 'sonner';

interface DirectoryMember {
  id: string;
  user_id?: string;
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

interface UserData {
  id: string;
  email: string;
  name: string;
  first_name: string;
  last_name: string;
  role: string;
  created_at: string;
  mentee_application_status: string;
  mentor_application_status: string;
  mentor_assigned: boolean;
  is_active: boolean;
  email_verified: boolean;
}

interface MentorProfile {
  education_level: string;
  subject_of_degree: string;
  institution: string;
  occupation: string;
  has_international_experience: string;
  international_experience_details: string;
  motivation: string;
  suggested_mentors: string;
  location: string;
  application_date: string;
  approved_date: string;
}

interface MenteeProfile {
  education_level: string;
  discipline: string;
  area_of_study: string;
  institution: string;
  career_goals: string;
  mentorship_needs: string;
  motivation: string;
  location: string;
  phone: string;
  city: string;
  country: string;
  social_engagement: string;
  currently_pursuing: string;
  pursuing_degree_name: string;
  pursuing_institution: string;
  mentor_interest: string;
  application_date: string;
  approved_date: string;
}

interface MemberProfile {
  education_level: string;
  institution_name: string;
  subject_area: string;
  current_status: string;
  other_status_text: string;
  student_degree_program: string;
  student_college: string;
  faculty_position: string;
  faculty_discipline: string;
  faculty_college: string;
  professional_position: string;
  professional_area: string;
  associated_institution: string;
  research_area: string;
  city: string;
  country: string;
  mobile: string;
  mentor_interest: string;
  application_date: string;
  approved_date: string;
}

const roleMeta: Record<string, { label: string; className: string }> = {
  mentor: { label: 'Mentor', className: 'bg-blue-100 text-blue-800 border-blue-200' },
  mentee: { label: 'Mentee', className: 'bg-purple-100 text-purple-800 border-purple-200' },
  member: { label: 'Community Member', className: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
};

const appStatusMeta: Record<string, { label: string; className: string }> = {
  approved: { label: 'Approved', className: 'bg-green-100 text-green-800 border-green-200' },
  pending: { label: 'Pending', className: 'bg-amber-100 text-amber-800 border-amber-200' },
  rejected: { label: 'Rejected', className: 'bg-red-100 text-red-800 border-red-200' },
  none: { label: 'N/A', className: 'bg-gray-100 text-gray-700 border-gray-200' },
};

function EmptyValue() {
  return <span className="text-gray-400 italic">Not provided</span>;
}

function formatDate(value?: string) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function initials(first?: string, last?: string) {
  return `${first?.[0] ?? ''}${last?.[0] ?? ''}`.toUpperCase() || 'BS';
}

function DetailRow({ icon: Icon, label, value }: { icon: any; label: string; value?: string | null }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
      <div className="min-w-0">
        <p className="text-xs text-gray-500 uppercase tracking-wide">{label}</p>
        <p className="text-sm text-gray-900 break-words">{value?.trim() || <EmptyValue />}</p>
      </div>
    </div>
  );
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border-2 border-purple-100 shadow-sm p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function LongBlock({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">{label}</p>
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-800 leading-relaxed">
        {value?.trim() || <EmptyValue />}
      </div>
    </div>
  );
}

function EditInput({ id, label, value, onChange, type = 'text' }: { id: string; label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      <input
        id={id}
        type={type}
        title={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
      />
    </div>
  );
}

export default function ScholarProfilePage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const [directoryMember, setDirectoryMember] = useState<DirectoryMember | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [profileData, setProfileData] = useState<MentorProfile | MenteeProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState<Partial<DirectoryMember>>({});

  const isEditing = searchParams.get('mode') === 'edit';

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    const load = async () => {
      try {
        const response = await (directoryAPI as any).getMemberFullProfile(id);
        if (!response.success || !response.directoryMember) {
          toast.error('Member not found');
          navigate('/admin/directory-management');
          return;
        }

        setDirectoryMember(response.directoryMember);
        setDraft(response.directoryMember);
        setUserData(response.userData ?? null);
        setProfileData(response.profileData ?? null);
      } catch (error) {
        toast.error('Failed to load member profile');
        navigate('/admin/directory-management');
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [id, navigate]);

  const updateField = (key: keyof DirectoryMember, value: any) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!id || !directoryMember) return;

    const payload = {
      first_name: (draft.first_name ?? '').trim(),
      last_name: (draft.last_name ?? '').trim(),
      email: (draft.email ?? '').trim(),
      member_role: draft.member_role ?? directoryMember.member_role,
      current_role: (draft.current_role ?? '').trim(),
      area_of_work: (draft.area_of_work ?? '').trim(),
      organization: (draft.organization ?? '').trim(),
      comment: (draft.comment ?? '').trim(),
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
        toast.error(response.error || 'Failed to save changes');
        return;
      }

      const merged = { ...directoryMember, ...payload } as DirectoryMember;
      setDirectoryMember(merged);
      setDraft(merged);
      toast.success('Profile updated successfully');
      setSearchParams({});
    } catch (error) {
      toast.error('Failed to save changes');
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setDraft(directoryMember ?? {});
    setSearchParams({});
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="max-w-6xl mx-auto p-8">
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-600">Loading profile...</div>
        </div>
      </AdminLayout>
    );
  }

  if (!directoryMember) {
    return (
      <AdminLayout>
        <div className="max-w-6xl mx-auto p-8">
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-600">Profile not found.</div>
        </div>
      </AdminLayout>
    );
  }

  const fullName = `${directoryMember.first_name} ${directoryMember.last_name}`.trim() || 'Unnamed Member';
  const role = roleMeta[directoryMember.member_role] ?? roleMeta.member;
  const applicationStateKey = directoryMember.member_role === 'mentor'
    ? (userData?.mentor_application_status || 'none')
    : directoryMember.member_role === 'mentee'
    ? (userData?.mentee_application_status || 'none')
    : 'approved';
  const applicationState = appStatusMeta[applicationStateKey] ?? appStatusMeta.none;

  const mentorProfile = directoryMember.member_role === 'mentor' ? (profileData as MentorProfile | null) : null;
  const menteeProfile = directoryMember.member_role === 'mentee' ? (profileData as MenteeProfile | null) : null;
  const memberProfile = directoryMember.member_role === 'member' ? (profileData as MemberProfile | null) : null;

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-6">
          <button
            onClick={() => navigate('/admin/directory-management')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Directory
          </button>
        </div>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Member Profile</h1>
          <p className="text-gray-600">Detailed profile view styled to match the mentoring experience.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white rounded-xl border-2 border-purple-200 shadow-sm p-6">
            <div className="flex items-start gap-5 mb-5">
              <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-3xl font-bold text-purple-900">{initials(directoryMember.first_name, directoryMember.last_name)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">{fullName}</h2>
                <p className="text-gray-600 mb-3 break-all">{directoryMember.email}</p>
                <div className="flex flex-wrap gap-2">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${role.className}`}>{role.label}</span>
                  <span className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${applicationState.className}`}>{applicationState.label}</span>
                  <span className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${directoryMember.is_visible ? 'bg-green-100 text-green-800 border-green-200' : 'bg-amber-100 text-amber-800 border-amber-200'}`}>
                    {directoryMember.is_visible ? 'Visible' : 'Hidden'}
                  </span>
                  {userData?.email_verified && (
                    <span className="px-3 py-1.5 rounded-full text-xs font-semibold border bg-sky-100 text-sky-800 border-sky-200">Email Verified</span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <DetailRow icon={Briefcase} label="Current Role" value={directoryMember.current_role} />
              <DetailRow icon={BookOpen} label="Area of Work" value={directoryMember.area_of_work} />
              <DetailRow icon={Building2} label="Organization" value={directoryMember.organization} />
              <LongBlock label="Short Description" value={directoryMember.comment} />
            </div>
          </div>

          <div className="bg-white rounded-xl border-2 border-emerald-200 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Account Snapshot</h3>
            <div className="space-y-3">
              <DetailRow icon={Calendar} label="Joined" value={formatDate(userData?.created_at)} />
              <DetailRow icon={Shield} label="Account State" value={userData?.is_active ? 'Active' : 'Inactive'} />
              <DetailRow icon={Mail} label="Email Verified" value={userData?.email_verified ? 'Yes' : 'No'} />
              {directoryMember.member_role === 'mentee' && (
                <DetailRow icon={Users} label="Mentor Assigned" value={userData?.mentor_assigned ? 'Yes' : 'No'} />
              )}
            </div>

            <div className="pt-5 mt-5 border-t border-gray-200 space-y-2">
              {!isEditing ? (
                <button
                  onClick={() => setSearchParams({ mode: 'edit' })}
                  className="w-full px-4 py-3 rounded-lg bg-purple-900 hover:bg-purple-950 text-white font-semibold flex items-center justify-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit Directory Fields
                </button>
              ) : (
                <>
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="w-full px-4 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <Save className="w-4 h-4" />
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold flex items-center justify-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="bg-white rounded-xl border-2 border-amber-200 shadow-sm p-6 mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Edit Directory Data</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <EditInput id="first_name" label="First Name" value={draft.first_name || ''} onChange={(v) => updateField('first_name', v)} />
              <EditInput id="last_name" label="Last Name" value={draft.last_name || ''} onChange={(v) => updateField('last_name', v)} />
              <EditInput id="email" label="Email" type="email" value={draft.email || ''} onChange={(v) => updateField('email', v)} />
              <EditInput id="current_role" label="Current Role / Position" value={draft.current_role || ''} onChange={(v) => updateField('current_role', v)} />
              <EditInput id="area_of_work" label="Area Of Work" value={draft.area_of_work || ''} onChange={(v) => updateField('area_of_work', v)} />
              <EditInput id="organization" label="Organization" value={draft.organization || ''} onChange={(v) => updateField('organization', v)} />
              <div className="md:col-span-2">
                <label htmlFor="member_role" className="block text-sm font-semibold text-gray-700 mb-1.5">Member Role</label>
                <select
                  id="member_role"
                  title="Member Role"
                  value={draft.member_role || directoryMember.member_role}
                  onChange={(e) => updateField('member_role', e.target.value as DirectoryMember['member_role'])}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
                >
                  <option value="mentor">Mentor</option>
                  <option value="mentee">Mentee</option>
                  <option value="member">Community Member</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="comment" className="block text-sm font-semibold text-gray-700 mb-1.5">Description / Bio</label>
                <textarea
                  id="comment"
                  title="Description / Bio"
                  rows={4}
                  value={draft.comment || ''}
                  onChange={(e) => updateField('comment', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
                />
              </div>
              <div className="md:col-span-2 flex items-center gap-2">
                <input
                  id="is_visible"
                  type="checkbox"
                  checked={Boolean(draft.is_visible)}
                  onChange={(e) => updateField('is_visible', e.target.checked)}
                  className="w-4 h-4"
                />
                <label htmlFor="is_visible" className="text-sm text-gray-700">Visible in directory</label>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <InfoCard title="Account Information">
            <DetailRow icon={User} label="Full Name" value={userData?.name} />
            <DetailRow icon={Mail} label="Email" value={userData?.email || directoryMember.email} />
            <DetailRow icon={Clock} label="Role In Auth" value={userData?.role} />
            <DetailRow icon={Calendar} label="Created At" value={formatDate(userData?.created_at)} />
            {directoryMember.member_role === 'mentor' && (
              <DetailRow icon={CheckCircle} label="Mentor Application" value={userData?.mentor_application_status} />
            )}
            {directoryMember.member_role === 'mentee' && (
              <DetailRow icon={CheckCircle} label="Mentee Application" value={userData?.mentee_application_status} />
            )}
          </InfoCard>

          <InfoCard title="Profile Data Source">
            <div className="flex items-start gap-2 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p>
                This view now reads data from users, directory_members, mentor_profiles, mentee_profiles, and member_profiles.
              </p>
            </div>
            <p className="text-sm text-gray-700">
              For old accounts created before this update, some fields may still appear empty until those users confirm again or their records are backfilled.
            </p>
          </InfoCard>
        </div>

        {directoryMember.member_role === 'mentor' && (
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <InfoCard title="Mentor Education & Background">
              <DetailRow icon={GraduationCap} label="Education Level" value={mentorProfile?.education_level} />
              <DetailRow icon={BookOpen} label="Subject Of Degree" value={mentorProfile?.subject_of_degree} />
              <DetailRow icon={Building2} label="Institution" value={mentorProfile?.institution} />
              <DetailRow icon={Briefcase} label="Occupation" value={mentorProfile?.occupation} />
              <DetailRow icon={Globe} label="International Experience" value={mentorProfile?.has_international_experience} />
              <DetailRow icon={MapPin} label="Location" value={mentorProfile?.location} />
              <DetailRow icon={Mail} label="Phone" value={(mentorProfile as any)?.phone} />
              <DetailRow icon={Globe} label="Country" value={(mentorProfile as any)?.country} />
            </InfoCard>

            <InfoCard title="Mentor Motivation & Timeline">
              <LongBlock label="Motivation" value={mentorProfile?.motivation} />
              <LongBlock label="Suggested Mentors" value={mentorProfile?.suggested_mentors} />
              <DetailRow icon={Calendar} label="Application Date" value={formatDate(mentorProfile?.application_date)} />
              <DetailRow icon={CheckCircle} label="Approved Date" value={formatDate(mentorProfile?.approved_date)} />
              <LongBlock label="International Experience Details" value={mentorProfile?.international_experience_details} />
            </InfoCard>
          </div>
        )}

        {directoryMember.member_role === 'mentee' && (
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <InfoCard title="Mentee Education">
              <DetailRow icon={GraduationCap} label="Education Level" value={menteeProfile?.education_level} />
              <DetailRow icon={BookOpen} label="Discipline" value={menteeProfile?.discipline} />
              <DetailRow icon={BookOpen} label="Area Of Study" value={menteeProfile?.area_of_study} />
              <DetailRow icon={Building2} label="Institution" value={menteeProfile?.institution} />
              <DetailRow icon={MapPin} label="Location" value={menteeProfile?.location} />
              <DetailRow icon={Mail} label="Phone" value={menteeProfile?.phone} />
              <DetailRow icon={MapPin} label="City" value={menteeProfile?.city} />
              <DetailRow icon={Globe} label="Country" value={menteeProfile?.country} />
              <DetailRow icon={BookOpen} label="Currently Pursuing" value={menteeProfile?.currently_pursuing} />
              <DetailRow icon={BookOpen} label="Pursuing Degree Name" value={menteeProfile?.pursuing_degree_name} />
              <DetailRow icon={Building2} label="Pursuing Institution" value={menteeProfile?.pursuing_institution} />
              <DetailRow icon={Users} label="Mentor Interest" value={menteeProfile?.mentor_interest} />
              <LongBlock label="Social Engagement" value={menteeProfile?.social_engagement} />
            </InfoCard>

            <InfoCard title="Mentee Goals & Needs">
              <LongBlock label="Career Goals" value={menteeProfile?.career_goals} />
              <LongBlock label="Mentorship Needs" value={menteeProfile?.mentorship_needs} />
              <LongBlock label="Motivation" value={menteeProfile?.motivation} />
              <DetailRow icon={Calendar} label="Application Date" value={formatDate(menteeProfile?.application_date)} />
              <DetailRow icon={CheckCircle} label="Approved Date" value={formatDate(menteeProfile?.approved_date)} />
            </InfoCard>
          </div>
        )}

        {directoryMember.member_role === 'member' && (
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <InfoCard title="Community Member Details">
              <DetailRow icon={GraduationCap} label="Education Level" value={memberProfile?.education_level} />
              <DetailRow icon={Building2} label="Institution Name" value={memberProfile?.institution_name} />
              <DetailRow icon={BookOpen} label="Subject Area" value={memberProfile?.subject_area} />
              <DetailRow icon={Users} label="Current Status" value={memberProfile?.current_status} />
              <DetailRow icon={BookOpen} label="Other Status Text" value={memberProfile?.other_status_text} />
              <DetailRow icon={BookOpen} label="Student Degree Program" value={memberProfile?.student_degree_program} />
              <DetailRow icon={Building2} label="Student College" value={memberProfile?.student_college} />
              <DetailRow icon={Briefcase} label="Faculty Position" value={memberProfile?.faculty_position} />
              <DetailRow icon={BookOpen} label="Faculty Discipline" value={memberProfile?.faculty_discipline} />
              <DetailRow icon={Building2} label="Faculty College" value={memberProfile?.faculty_college} />
            </InfoCard>

            <InfoCard title="Professional & Additional Information">
              <DetailRow icon={Briefcase} label="Professional Position" value={memberProfile?.professional_position} />
              <DetailRow icon={BookOpen} label="Professional Area" value={memberProfile?.professional_area} />
              <DetailRow icon={Building2} label="Associated Institution" value={memberProfile?.associated_institution} />
              <DetailRow icon={Target} label="Research Area" value={memberProfile?.research_area} />
              <DetailRow icon={MapPin} label="City" value={memberProfile?.city} />
              <DetailRow icon={Globe} label="Country" value={memberProfile?.country} />
              <DetailRow icon={Mail} label="Mobile" value={memberProfile?.mobile} />
              <DetailRow icon={Heart} label="Mentor Interest" value={memberProfile?.mentor_interest} />
              <DetailRow icon={Calendar} label="Application Date" value={formatDate(memberProfile?.application_date)} />
              <DetailRow icon={CheckCircle} label="Approved Date" value={formatDate(memberProfile?.approved_date)} />
            </InfoCard>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
