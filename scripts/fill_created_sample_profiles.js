const projectId = process.env.VITE_SUPABASE_PROJECT_ID || 'etavqyrrlfmhuftuhkfg';
const anonKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV0YXZxeXJybGZtaHVmdHVoa2ZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyMjI5NzEsImV4cCI6MjA4ODc5ODk3MX0.c5uw3-0Axm61JDFhdvbFNa4pmKkhIauHoUE-U-hpC_0';
const base = `https://${projectId}.supabase.co/functions/v1/make-server-929e102c`;

const emails = [
  'sample.admin.5754671@example.com',
  'sample.mentor.5754671@example.com',
  'sample.mentee.5754671@example.com',
  'sample.member.5754671@example.com',
];

async function callApi(path, method, body) {
  const res = await fetch(`${base}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${anonKey}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }

  return { status: res.status, data };
}

function pick(user) {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    profile_complete: user.profile_complete,
    mentor_profile_exists: Array.isArray(user.mentor_profiles) && user.mentor_profiles.length > 0,
    mentee_profile_exists: Array.isArray(user.mentee_profiles) && user.mentee_profiles.length > 0,
    member_profile_exists: Array.isArray(user.member_profiles) && user.member_profiles.length > 0,
    mentor_profile_preview: user.mentor_profiles?.[0]
      ? {
          education_level: user.mentor_profiles[0].education_level,
          institution: user.mentor_profiles[0].institution,
          location: user.mentor_profiles[0].location,
          phone: user.mentor_profiles[0].phone,
        }
      : null,
    mentee_profile_preview: user.mentee_profiles?.[0]
      ? {
          education_level: user.mentee_profiles[0].education_level,
          institution: user.mentee_profiles[0].institution,
          location: user.mentee_profiles[0].location,
          phone: user.mentee_profiles[0].phone,
        }
      : null,
    member_profile_preview: user.member_profiles?.[0]
      ? {
          education_level: user.member_profiles[0].education_level,
          associated_institution: user.member_profiles[0].associated_institution,
          city: user.member_profiles[0].city,
          mobile: user.member_profiles[0].mobile,
        }
      : null,
  };
}

(async () => {
  console.log('Filling role details for sample users...');
  const fill = await callApi('/admin/fill-sample-profiles', 'POST', { emails });
  console.log('Fill endpoint status:', fill.status);
  console.log(JSON.stringify(fill.data, null, 2));

  const all = await callApi('/admin/users', 'GET');
  if (!all.data?.success || !Array.isArray(all.data?.users)) {
    console.error('Failed to fetch users', all.status, all.data);
    process.exit(1);
  }

  const byEmail = new Set(emails.map((e) => e.toLowerCase()));
  const matched = all.data.users.filter((u) => byEmail.has(String(u.email || '').toLowerCase()));

  console.log('\nVerification snapshot from /admin/users:');
  for (const user of matched) {
    console.log(JSON.stringify(pick(user), null, 2));
  }
})();
