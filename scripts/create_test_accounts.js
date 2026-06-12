// Creates three test accounts via the /signup function using the anon key from repo defaults
const projectId = process.env.VITE_SUPABASE_PROJECT_ID || 'etavqyrrlfmhuftuhkfg';
const anonKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV0YXZxeXJybGZtaHVmdHVoa2ZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyMjI5NzEsImV4cCI6MjA4ODc5ODk3MX0.c5uw3-0Axm61JDFhdvbFNa4pmKkhIauHoUE-U-hpC_0';
const base = `https://${projectId}.supabase.co/functions/v1/make-server-929e102c`;

function randSuffix() {
  return Date.now().toString().slice(-6);
}

const accounts = [
  { role: 'mentor', email: `mentor.${randSuffix()}@example.com`, firstName: 'Test', lastName: 'Mentor', password: 'Mentor#1234' },
  { role: 'mentee', email: `mentee.${randSuffix()}@example.com`, firstName: 'Test', lastName: 'Mentee', password: 'Mentee#1234' },
  { role: 'member', email: `member.${randSuffix()}@example.com`, firstName: 'Test', lastName: 'Member', password: 'Member#1234' },
];

async function post(path, body) {
  const url = `${base}${path}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${anonKey}` },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  let data;
  try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
  return { status: res.status, data };
}

(async () => {
  console.log('Creating test accounts via /signup...');
  const created = [];
  for (const a of accounts) {
    const body = {
      email: a.email,
      password: a.password,
      firstName: a.firstName,
      lastName: a.lastName,
      role: a.role
    };
    try {
      const r = await post('/signup', body);
      console.log(`${a.role.toUpperCase()}: ${a.email} -> ${r.status}`);
      if (r.data && r.data.success) {
        created.push({ role: a.role, email: a.email, password: a.password, status: 'created' });
      } else {
        created.push({ role: a.role, email: a.email, password: a.password, status: `failed (${JSON.stringify(r.data)})` });
      }
    } catch (err) {
      created.push({ role: a.role, email: a.email, password: a.password, status: `error (${err})` });
    }
  }

  console.log('\nSummary of created accounts:');
  created.forEach(c => console.log(`${c.role}: ${c.email} / ${c.password} -> ${c.status}`));
})();
