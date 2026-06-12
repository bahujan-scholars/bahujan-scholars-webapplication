// Set all users' passwords to a specified password (default: Test@123)
// WARNING: This will overwrite every user's password_hash in the `users` table.
// Use only when you understand the impact and have a service role key.
// Usage:
// 1) Install dependency: npm install bcryptjs
// 2) Run:
//    $env:SUPABASE_URL="https://<project>.supabase.co"
//    $env:SUPABASE_SERVICE_ROLE_KEY="<service-role-key>"
//    node scripts/set_all_passwords.js Test@123

const fetch = globalThis.fetch || require('node-fetch');
let bcrypt;
try { bcrypt = require('bcryptjs'); } catch (e) {
  console.error('Missing dependency `bcryptjs`. Run `npm install bcryptjs` and retry.');
  process.exit(1);
}

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. Set them in your environment and re-run.');
  process.exit(1);
}

const NEW_PASSWORD = process.argv[2] || 'Test@123';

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
    let usersRes = await api(`/rest/v1/users?select=id,email`);
    if (usersRes.status >= 400) {
      console.error('Failed to fetch users:', usersRes.status, usersRes.data);
      process.exit(1);
    }

    const allUsers = usersRes.data || [];
    if (allUsers.length === 0) {
      console.log('No users found.');
      return;
    }

    console.log(`Found ${allUsers.length} users. Updating passwords to '${NEW_PASSWORD}'...`);

    const hash = bcrypt.hashSync(NEW_PASSWORD, 10);
    const summary = { updated: 0, failed: 0 };

    for (const u of allUsers) {
      try {
        const upd = await api(`/rest/v1/users?id=eq.${encodeURIComponent(u.id)}`, {
          method: 'PATCH',
          headers: { Prefer: 'return=representation' },
          body: JSON.stringify({ password_hash: hash })
        });
        if (upd.status >= 200 && upd.status < 300) {
          summary.updated += 1;
        } else {
          summary.failed += 1;
          console.error('Failed to update', u.email, upd.status, upd.data);
        }
      } catch (err) {
        summary.failed += 1;
        console.error('Error updating', u.email, err);
      }
    }

    console.log('Done. Summary:', summary);
    console.log(`All users should be able to login with password: ${NEW_PASSWORD}`);
  } catch (err) {
    console.error('Fatal error:', err);
    process.exit(1);
  }
})();
