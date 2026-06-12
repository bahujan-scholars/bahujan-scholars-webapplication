// Delete test users script
// Requires SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY environment variables

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. Set them in your environment and re-run.');
  process.exit(1);
}

const TEST_DOMAINS = ['example.com', 'demo.com'];
const SPECIFIC_EMAILS = [
  'alice@example.com',
  'bob@example.com',
  'charlie@example.com',
  'priya.sharma@example.com',
  'rajesh.kumar@example.com'
];

async function api(path, opts = {}) {
  const url = `${SUPABASE_URL.replace(/\/+$/,'')}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    apikey: SERVICE_KEY,
    Authorization: `Bearer ${SERVICE_KEY}`,
    ...opts.headers
  };
  const res = await fetch(url, { ...opts, headers });
  const text = await res.text();
  let data;
  try { data = text ? JSON.parse(text) : null } catch (e) { data = text }
  return { status: res.status, data };
}

(async () => {
  try {
    console.log('Fetching all users (id + email) — this may take a moment...');
    const usersRes = await api(`/rest/v1/users?select=id,email`);
    if (usersRes.status >= 400) {
      console.error('Failed to fetch users:', usersRes.status, usersRes.data);
      process.exit(1);
    }

    const allUsers = usersRes.data || [];
    const toDelete = allUsers.filter(u => {
      if (!u.email) return false;
      const email = String(u.email).toLowerCase();
      if (SPECIFIC_EMAILS.includes(email)) return true;
      return TEST_DOMAINS.some(d => email.endsWith(`@${d}`));
    });

    if (toDelete.length === 0) {
      console.log('No matching test users found.');
      return;
    }

    console.log(`Found ${toDelete.length} users to remove:`);
    toDelete.forEach(u => console.log('-', u.email, u.id));

    const summary = { deletedAuth: 0, deletedProfiles: 0, deletedUsers: 0, errors: [] };

    for (const u of toDelete) {
      const id = u.id;
      try {
        // Delete directory members (if any)
        const delDir = await api(`/rest/v1/directory_members?user_id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
        if (delDir.status >= 200 && delDir.status < 300) summary.deletedProfiles += 1;

        // Delete auth user via Admin API
        const delAuth = await api(`/auth/v1/admin/users/${encodeURIComponent(id)}`, { method: 'DELETE' });
        if (delAuth.status >= 200 && delAuth.status < 300) summary.deletedAuth += 1;

        // Delete from users table
        const delUser = await api(`/rest/v1/users?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
        if (delUser.status >= 200 && delUser.status < 300) summary.deletedUsers += 1;

        console.log(`Removed: ${u.email} (${id})`);
      } catch (err) {
        console.error('Error removing user', u.email, err);
        summary.errors.push({ email: u.email, id, error: String(err) });
      }
    }

    console.log('Done. Summary:', summary);
  } catch (err) {
    console.error('Fatal error:', err);
    process.exit(1);
  }
})();
