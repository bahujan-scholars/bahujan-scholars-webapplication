import { useEffect, useState } from 'react';
import { useAuth } from '@/app/contexts/AuthContext';
import { supabase } from '@/app/contexts/supabase';

type Field = [column: string, label: string, long?: boolean];

const ROLE: Record<string, { table: string; fields: Field[] }> = {
  mentor: {
    table: 'mentor_profiles',
    fields: [
      ['education_level', 'Education level'], ['subject_of_degree', 'Subject of degree'],
      ['institution', 'Institution'], ['occupation', 'Occupation'], ['experience_years', 'Years of experience'],
      ['phone', 'Phone'], ['country', 'Country'], ['location', 'Location'], ['availability', 'Availability'],
      ['international_experience_details', 'International experience', true],
      ['previous_mentoring', 'Previous mentoring', true], ['motivation', 'Motivation', true],
    ],
  },
  mentee: {
    table: 'mentee_profiles',
    fields: [
      ['education_level', 'Education level'], ['discipline', 'Discipline'], ['area_of_study', 'Area of study'],
      ['institution', 'Institution'], ['currently_pursuing', 'Currently pursuing'],
      ['pursuing_degree_name', 'Degree being pursued'], ['pursuing_institution', 'Pursuing at'],
      ['current_position', 'Current position'], ['professional_institution', 'Professional institution'],
      ['area_of_expertise', 'Area of expertise'], ['phone', 'Phone'], ['city', 'City'], ['country', 'Country'],
      ['career_goals', 'Career goals', true], ['mentorship_needs', 'Mentorship needs', true],
      ['motivation', 'Motivation', true],
    ],
  },
  member: {
    table: 'member_profiles',
    fields: [
      ['education_level', 'Education level'], ['institution_name', 'Institution'], ['subject_area', 'Subject area'],
      ['current_status', 'Current status'], ['research_area', 'Research area'], ['mobile', 'Mobile'],
      ['city', 'City'], ['country', 'Country'],
    ],
  },
};

export function ProfileDetails() {
  const { user } = useAuth();
  const config = user ? ROLE[user.role] : undefined;
  const [values, setValues] = useState<Record<string, string>>({});
  const [name, setName] = useState('');
  const [hasRow, setHasRow] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!user) return;
    setName(user.name);
    if (!config) { setLoading(false); return; }
    supabase.from(config.table).select('*').eq('user_id', user.id).maybeSingle().then(({ data, error }) => {
      if (error) setMessage(`Could not load your profile: ${error.message}`);
      if (data) {
        setHasRow(true);
        setValues(Object.fromEntries(config.fields.map(([c]) => [c, data[c] ?? ''])));
      }
      setLoading(false);
    });
  }, [user?.id]);

  const save = async () => {
    if (!user) return;
    if (!name.trim()) { setMessage('Please enter your name.'); return; }
    setMessage('Saving...');
    const account = await supabase.from('users').update({ name: name.trim() }).eq('id', user.id).select('id');
    const cleanValues = Object.fromEntries(Object.entries(values).filter(([, v]) => v !== ''));
    const profile = config
      ? await supabase.from(config.table).upsert({ user_id: user.id, ...cleanValues }, { onConflict: 'user_id' }).select('user_id')
      : null;
    const failed = account.error || profile?.error || !account.data?.length || (profile && !profile.data?.length);
    if (!failed && profile) setHasRow(true);
    setMessage(failed ? `Your changes were not saved${profile?.error ? `: ${profile.error.message}` : '. Please contact the admin.'}` : 'Saved.');
  };

  if (!user) return null;
  if (loading) return <p className="p-6 text-gray-600">Loading your profile...</p>;

  const input = 'mt-1 w-full rounded-lg border border-gray-300 px-3 py-2';
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl border border-gray-200">
      <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
      <p className="text-gray-600 mb-6">{user.email}</p>
      <div className="grid md:grid-cols-2 gap-4">
        <label className="text-sm font-medium text-gray-700">Name
          <input className={input} value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        {config?.fields.map(([column, label, long]) => (
          <label key={column} className={`text-sm font-medium text-gray-700 ${long ? 'md:col-span-2' : ''}`}>{label}
            {long
              ? <textarea rows={3} className={input} value={values[column] ?? ''} onChange={(e) => setValues({ ...values, [column]: e.target.value })} />
              : <input className={input} value={values[column] ?? ''} onChange={(e) => setValues({ ...values, [column]: e.target.value })} />}
          </label>
        ))}
      </div>
      {config && !hasRow && <p className="mt-4 text-amber-700">No saved application details were found for this account yet. Fill them in and press Save.</p>}
      <button onClick={save} className="mt-6 rounded-lg bg-emerald-700 px-6 py-2 font-semibold text-white">Save</button>
      {message && <p className="mt-3 text-sm text-gray-700">{message}</p>}
    </div>
  );
}
