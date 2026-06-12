// Set bcrypt password_hash for existing users in `users` table
// Usage:
// 1) Install dependency: npm install bcryptjs
// 2) Run:
//    $env:SUPABASE_URL="https://<project>.supabase.co"
//    $env:SUPABASE_SERVICE_ROLE_KEY="<service-role-key>"
//    node scripts/set_passwords.js alice@example.com:Password1 bob@example.com:Password2 member@example.com:Password3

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

const pairs = process.argv.slice(2);
if (pairs.length === 0) {
  console.error('Provide email:password pairs as CLI args. Example:\nnode scripts/set_passwords.js alice@example.com:Pass123 bob@example.com:Pass456');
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
  const summary = [];
  for (const p of pairs) {
    const [emailRaw, ...pwParts] = p.split(':');
    const email = (emailRaw || '').trim().toLowerCase();
    const password = pwParts.join(':');
    if (!email || !password) {
      console.error('Invalid pair (must be email:password):', p);
      continue;
    }

    try {
      // Find user
      const q = `/rest/v1/users?select=id,email&email=eq.${encodeURIComponent(email)}`;
      const res = await api(q);
      if (res.status >= 400) {
        console.error('Failed to query user:', email, res.status, res.data);
        summary.push({ email, status: 'query-failed', detail: res.data });
        continue;
      }
      const users = res.data || [];
      if (users.length === 0) {
        console.warn('User not found in users table:', email);
        summary.push({ email, status: 'not-found' });
        continue;
      }
      const user = users[0];

      // Hash password
      const hash = bcrypt.hashSync(password, 10);

      // Update users table password_hash
      const upd = await api(`/rest/v1/users?id=eq.${encodeURIComponent(user.id)}`, {
        method: 'PATCH',
        headers: { Prefer: 'return=representation' },
        body: JSON.stringify({ password_hash: hash })
      });

      if (upd.status >= 200 && upd.status < 300) {
        console.log(`Updated password for ${email} (id=${user.id})`);
        summary.push({ email, status: 'updated', id: user.id });
      } else {
        console.error(`Failed to update password for ${email}:`, upd.status, upd.data);
        summary.push({ email, status: 'update-failed', detail: upd.data });
      }

    } catch (err) {
      console.error('Error processing', email, err);
      summary.push({ email, status: 'error', detail: String(err) });
    }
  }

  console.log('\nSummary:');
  console.table(summary);
})();
