import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays, PlayCircle, BookOpen, Users, UserCircle,
  GraduationCap, MapPin, Sparkles, Clock, CheckCircle2, ArrowRight,
} from 'lucide-react';
import { MenteeLayout } from '@/app/components/MenteeLayout';
import { useAuth } from '@/app/contexts/AuthContext';
import { supabase } from '@/app/contexts/supabase';

const PROFILE_FIELDS: [string, string][] = [
  ['education_level', 'Education level'], ['discipline', 'Discipline'],
  ['institution', 'Institution'], ['currently_pursuing', 'Currently pursuing'],
  ['pursuing_degree_name', 'Degree being pursued'], ['pursuing_institution', 'Pursuing at'],
  ['current_position', 'Current position'], ['area_of_expertise', 'Area of expertise'],
  ['phone', 'Phone'], ['city', 'City'], ['country', 'Country'],
  ['career_goals', 'Career goals'], ['mentorship_needs', 'Mentorship needs'],
];

const EXPLORE = [
  { to: '/events', icon: CalendarDays, title: 'Events', text: 'Upcoming talks and community sessions.' },
  { to: '/youtube', icon: PlayCircle, title: 'Watch sessions', text: 'Recordings and videos from the community.' },
  { to: '/courses', icon: BookOpen, title: 'Courses', text: 'Browse courses open to scholars.' },
  { to: '/testimonials', icon: Users, title: 'Scholar stories', text: 'Hear from scholars who came before you.' },
];

export default function MenteeDashboardPage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Record<string, any> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase.from('mentee_profiles').select('*').eq('user_id', user.id).maybeSingle()
      .then(({ data }) => { setProfile(data); setLoading(false); });
  }, [user]);

  const filled = PROFILE_FIELDS.filter(([c]) => profile?.[c] !== null && profile?.[c] !== undefined && String(profile[c]).trim() !== '');
  const missing = PROFILE_FIELDS.filter(([c]) => !filled.some(([f]) => f === c));
  const percent = Math.round((filled.length / PROFILE_FIELDS.length) * 100);
  const status = user?.menteeApplicationStatus ?? 'none';

  return (
    <MenteeLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name}</h1>
          <p className="text-gray-600 mt-1">Your mentoring journey at a glance.</p>
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 text-blue-900 px-3 py-1 text-sm font-medium">
              <GraduationCap className="w-4 h-4" /> Scholar
            </span>
            {status !== 'none' && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 text-amber-800 px-3 py-1 text-sm font-medium capitalize">
                <Clock className="w-4 h-4" /> Application {status}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 text-teal-800 px-3 py-1 text-sm font-medium">
              <UserCircle className="w-4 h-4" /> Profile {loading ? '…' : `${percent}% complete`}
            </span>
            {(profile?.city || profile?.country) && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 text-gray-700 px-3 py-1 text-sm font-medium">
                <MapPin className="w-4 h-4" /> {[profile.city, profile.country].filter(Boolean).join(', ')}
              </span>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Your mentor</h2>
            {user?.mentorAssigned ? (
              <p className="text-gray-600">A mentor has been assigned to you. Session details will appear here once scheduling opens.</p>
            ) : (
              <>
                <p className="text-gray-600 mb-4">
                  You have not been matched with a mentor yet. Matching is based on your profile, so a complete profile helps us find the right person for you.
                </p>
                <Link to="/mentee-application-status" className="inline-flex items-center gap-1 font-semibold text-blue-900 hover:underline">
                  Check application status <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            )}
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Your profile</h2>
            {loading ? (
              <p className="text-gray-600">Loading your profile…</p>
            ) : (
              <>
                <div className="h-2 rounded-full bg-gray-100 mb-3">
                  <div className="h-2 rounded-full bg-blue-900 transition-all" style={{ width: `${percent}%` }} />
                </div>
                {missing.length === 0 ? (
                  <p className="text-gray-600 flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-teal-600" /> Your profile is complete. Nicely done.</p>
                ) : (
                  <p className="text-gray-600 mb-4">Still missing: {missing.map(([, label]) => label).join(', ')}.</p>
                )}
                <Link to="/mentee/profile" className="inline-block mt-2 rounded-lg bg-blue-900 px-5 py-2 font-semibold text-white">
                  {missing.length === 0 ? 'View my profile' : 'Complete my profile'}
                </Link>
              </>
            )}
          </section>
        </div>

        {(profile?.institution || profile?.discipline || profile?.career_goals || profile?.mentorship_needs) && (
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-900" /> About your journey
            </h2>
            <dl className="grid sm:grid-cols-2 gap-4 text-sm">
              {profile.institution && (<div><dt className="text-gray-500">Institution</dt><dd className="font-medium text-gray-900">{profile.institution}</dd></div>)}
              {profile.discipline && (<div><dt className="text-gray-500">Discipline</dt><dd className="font-medium text-gray-900">{profile.discipline}</dd></div>)}
              {profile.current_position && (<div><dt className="text-gray-500">Current position</dt><dd className="font-medium text-gray-900">{profile.current_position}</dd></div>)}
              {profile.area_of_expertise && (<div><dt className="text-gray-500">Area of expertise</dt><dd className="font-medium text-gray-900">{profile.area_of_expertise}</dd></div>)}
              {profile.career_goals && (<div className="sm:col-span-2"><dt className="text-gray-500">Career goals</dt><dd className="text-gray-900">{profile.career_goals}</dd></div>)}
              {profile.mentorship_needs && (<div className="sm:col-span-2"><dt className="text-gray-500">Support you asked for</dt><dd className="text-gray-900">{profile.mentorship_needs}</dd></div>)}
            </dl>
          </section>
        )}

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Explore Bahujan Scholars</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EXPLORE.map(({ to, icon: Icon, title, text }) => (
              <Link key={to} to={to} className="rounded-xl border border-gray-200 bg-white p-5 hover:border-blue-900 hover:shadow-md transition-all">
                <Icon className="w-7 h-7 text-blue-900 mb-3" />
                <p className="font-semibold text-gray-900">{title}</p>
                <p className="text-sm text-gray-600 mt-1">{text}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </MenteeLayout>
  );
}
