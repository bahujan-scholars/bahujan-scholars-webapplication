// Delete all users with role 'mentor' or 'member'
// Requires SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY environment variables

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_SERVICE_ROLE_KEY;

// PRESERVE_EMAILS can be a comma-separated env var or passed as CLI args after the script
const preserveFromEnv = process.env.PRESERVE_EMAILS || '';
const preserveFromArgs = process.argv.slice(2).join(',');
const PRESERVE_EMAILS = (preserveFromEnv || preserveFromArgs || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. Set them in your environment and re-run.');
  process.exit(1);
}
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
    console.log('Fetching users with role=mentor or role=member...');
    // Query users with role in (mentor, member)
    const usersRes = await api(`/rest/v1/users?select=id,email,role&role=in.(mentor,member)`);
    if (usersRes.status >= 400) {
      console.error('Failed to fetch users:', usersRes.status, usersRes.data);
      process.exit(1);
    }

    let targets = usersRes.data || [];
    if (targets.length === 0) {
      console.log('No mentor or member users found to delete.');
      return;
    }

    // Filter out any preserved emails
    if (PRESERVE_EMAILS.length > 0) {
      const before = targets.length;
      targets = targets.filter(u => !PRESERVE_EMAILS.includes(String(u.email || '').toLowerCase()));
      const removedCount = before - targets.length;
      console.log(`Preserved ${removedCount} users from deletion (matched PRESERVE_EMAILS).`);
    }

    console.log(`Found ${targets.length} users to remove:`);
    targets.forEach(u => console.log('-', u.email, u.id, u.role));

    const summary = { deletedAuth: 0, deletedProfiles: 0, deletedUsers: 0, errors: [] };

    for (const u of targets) {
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
