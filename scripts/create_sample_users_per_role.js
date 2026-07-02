const projectId = process.env.VITE_SUPABASE_PROJECT_ID || 'etavqyrrlfmhuftuhkfg';
const anonKey =
  process.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV0YXZxeXJybGZtaHVmdHVoa2ZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyMjI5NzEsImV4cCI6MjA4ODc5ODk3MX0.c5uw3-0Axm61JDFhdvbFNa4pmKkhIauHoUE-U-hpC_0';

const base = `https://${projectId}.supabase.co/functions/v1/make-server-929e102c`;

function suffix() {
  return `${Date.now()}`.slice(-7);
}

const id = suffix();

const accounts = [
  {
    role: 'admin',
    email: `sample.admin.${id}@example.com`,
    password: 'Admin#1234',
    firstName: 'Sample',
    lastName: 'Admin',
  },
  {
    role: 'mentor',
    email: `sample.mentor.${id}@example.com`,
    password: 'Mentor#1234',
    firstName: 'Sample',
    lastName: 'Mentor',
    educationLevel: 'PhD',
    subjectOfDegree: 'Computer Science',
    occupation: 'Senior Engineer',
    institution: 'IIT Bombay',
    hasInternationalExperience: true,
    internationalExperienceDetails: 'Research collaboration with UK university',
    motivation: 'Support students from underrepresented communities',
    suggestedMentors: 'Dr. A, Dr. B',
    location: 'Mumbai',
  },
  {
    role: 'mentee',
    email: `sample.mentee.${id}@example.com`,
    password: 'Mentee#1234',
    firstName: 'Sample',
    lastName: 'Mentee',
    educationLevel: 'Masters',
    discipline: 'Sociology',
    areaOfStudy: 'Social Justice',
    institution: 'TISS',
    careerGoals: 'PhD abroad',
    mentorshipNeeds: 'Application strategy and statement review',
    motivation: 'Build strong research profile',
    location: 'Delhi',
    documents: ['resume.pdf', 'statement.pdf'],
  },
  {
    role: 'member',
    email: `sample.member.${id}@example.com`,
    password: 'Member#1234',
    firstName: 'Sample',
    lastName: 'Member',
  },
];

async function apiPost(path, body) {
  const res = await fetch(`${base}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${anonKey}`,
    },
    body: JSON.stringify(body),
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

async function apiGet(path) {
  const res = await fetch(`${base}${path}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${anonKey}`,
    },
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

function summarizeStoredUser(raw) {
  const mentor = raw.mentor_profiles?.[0] || null;
  const mentee = raw.mentee_profiles?.[0] || null;
  const member = raw.member_profiles?.[0] || null;

  return {
    id: raw.id,
    email: raw.email,
    name: raw.name,
    role: raw.role,
    profile_complete: raw.profile_complete,
    mentor_application_status: raw.mentor_application_status,
    mentee_application_status: raw.mentee_application_status,
    created_at: raw.created_at,
    mentor_profile: mentor
      ? {
          education_level: mentor.education_level,
          subject_of_degree: mentor.subject_of_degree,
          occupation: mentor.occupation,
          institution: mentor.institution,
          location: mentor.location,
        }
      : null,
    mentee_profile: mentee
      ? {
          education_level: mentee.education_level,
          discipline: mentee.discipline,
          area_of_study: mentee.area_of_study,
          institution: mentee.institution,
          location: mentee.location,
        }
      : null,
    member_profile: member
      ? {
          education_level: member.education_level,
          current_status: member.current_status,
          city: member.city,
          country: member.country,
        }
      : null,
  };
}

(async () => {
  console.log('Creating one sample user per role...');
  const createResults = [];

  for (const account of accounts) {
    const response = await apiPost('/signup', account);
    createResults.push({
      role: account.role,
      email: account.email,
      status: response.status,
      success: !!response.data?.success,
      message: response.data?.error || 'created',
    });
  }

  console.log('\nCreate results:');
  console.table(createResults);

  const usersResponse = await apiGet('/admin/users');
  if (!usersResponse.data?.success || !Array.isArray(usersResponse.data?.users)) {
    console.log('Failed to fetch users for verification');
    console.log(usersResponse);
    process.exit(1);
  }

  const targetEmails = new Set(accounts.map((a) => a.email.toLowerCase()));
  const createdUsers = usersResponse.data.users.filter((u) => targetEmails.has((u.email || '').toLowerCase()));

  console.log('\nStored rows (users + role profile summary):');
  for (const user of createdUsers) {
    console.log(JSON.stringify(summarizeStoredUser(user), null, 2));
  }

  console.log('\nUse these emails in User Management search to confirm list visibility:');
  for (const account of accounts) {
    console.log(`- ${account.email}`);
  }
})();
