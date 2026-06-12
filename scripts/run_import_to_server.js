// Uses global fetch provided by Node 18+

// Use same defaults as client
const projectId = process.env.VITE_SUPABASE_PROJECT_ID || 'etavqyrrlfmhuftuhkfg';
const anonKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV0YXZxeXJybGZtaHVmdHVoa2ZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyMjI5NzEsImV4cCI6MjA4ODc5ODk3MX0.c5uw3-0Axm61JDFhdvbFNa4pmKkhIauHoUE-U-hpC_0';
const base = `https://${projectId}.supabase.co/functions/v1/make-server-929e102c`;

const sampleUsers = [
  { email: 'alice@example.com', first_name: 'Alice', last_name: 'Patel', role: 'mentor', password: 'Secret123', extra_note: 'Available on weekdays' },
  { email: 'bob@example.com', first_name: 'Bob', last_name: 'Sharma', role: 'mentee', password: '', extra_note: 'Interested in AI' },
  { email: 'charlie@example.com', first_name: 'Charlie', last_name: '', role: 'member', password: 'Char!ie' }
];

const sampleMembers = [
  { firstName: 'Priya', lastName: 'Sharma', email: 'priya.sharma@example.com', institution: 'Stanford', degree: 'PhD', field: 'AI', country: 'United States', city: 'Stanford', year: '2020', linkedIn: 'https://linkedin.com/in/priyasharma', role: 'mentor', extra_field: 'Notes A' },
  { firstName: 'Rajesh', lastName: 'Kumar', email: 'rajesh.kumar@example.com', institution: 'MIT', degree: 'PhD', field: 'Development Economics', country: 'United States', city: 'Cambridge', year: '2019', linkedIn: 'https://linkedin.com/in/rajeshkumar', role: 'mentee', extra_field: 'Notes B' }
];

async function post(path, body) {
  const url = `${base}${path}`;
  console.log('POST', url);
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${anonKey}`
    },
    body: JSON.stringify(body)
  });
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch(e) { data = text; }
  return { status: res.status, data };
}

(async () => {
  try {
    console.log('Importing users via /signup endpoints...');
    for (const u of sampleUsers) {
      const signupBody = {
        email: u.email,
        password: u.password || Math.random().toString(36).slice(-10),
        firstName: u.first_name || u.firstName || '',
        lastName: u.last_name || u.lastName || '',
        role: u.role || 'member'
      };
      const res = await post('/signup', signupBody);
      console.log('Signup', u.email, res.status, JSON.stringify(res.data));
    }

    console.log('\nImporting directory members...');
    const dirRes = await post('/admin/import-directory', { members: sampleMembers });
    console.log('Directory response:', dirRes.status, JSON.stringify(dirRes.data, null, 2));
  } catch (err) {
    console.error('Error during import:', err);
  }
})();
