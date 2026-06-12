// Set passwords for users with specified roles (default: mentor,member)
// WARNING: Requires SUPABASE_SERVICE_ROLE_KEY and SUPABASE_URL environment variables.
// Usage:
// npm install bcryptjs
// $env:SUPABASE_URL="https://<project>.supabase.co"
// $env:SUPABASE_SERVICE_ROLE_KEY="<service-role-key>"
// node scripts/set_passwords_by_role.js mentor,member Test@123

const fetch = globalThis.fetch || require('node-fetch');
let bcrypt;
try {
  // Use dynamic import to support ESM `type: module` in package.json
  const mod = await import('bcryptjs');
  bcrypt = mod.default || mod;
} catch (e) {
  console.error('Missing dependency `bcryptjs`. Run `npm install bcryptjs` and retry.');
  process.exit(1);
}

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. Set them in your environment and re-run.');
  process.exit(1);
}

const rolesArg = process.argv[2] || 'mentor,member';
const NEW_PASSWORD = process.argv[3] || 'Test@123';
const roles = rolesArg.split(',').map(s => s.trim()).filter(Boolean);

if (roles.length === 0) {
  console.error('No roles provided. Example: mentor,member');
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
    console.log('Querying users with roles:', roles.join(', '));
    // Build role filter for PostgREST: role=in.(a,b)
    const roleFilter = `role=in.(${roles.join(',')})`;
    const usersRes = await api(`/rest/v1/users?select=id,email,role&${roleFilter}`);
    if (usersRes.status >= 400) {
      console.error('Failed to fetch users:', usersRes.status, usersRes.data);
      process.exit(1);
    }

    const targets = usersRes.data || [];
    if (targets.length === 0) {
      console.log('No users found for roles:', roles.join(', '));
      return;
    }

    console.log(`Found ${targets.length} users. Updating password to '${NEW_PASSWORD}'...`);
    const hash = bcrypt.hashSync(NEW_PASSWORD, 10);
    const summary = { updated: 0, failed: 0, errors: [] };

    for (const u of targets) {
      try {
        const upd = await api(`/rest/v1/users?id=eq.${encodeURIComponent(u.id)}`, {
          method: 'PATCH',
          headers: { Prefer: 'return=representation' },
          body: JSON.stringify({ password_hash: hash })
        });
        if (upd.status >= 200 && upd.status < 300) {
          summary.updated += 1;
          console.log(`Updated password for ${u.email} (${u.role})`);
        } else {
          summary.failed += 1;
          console.error('Failed to update', u.email, upd.status, upd.data);
          summary.errors.push({ email: u.email, detail: upd.data });
        }
      } catch (err) {
        summary.failed += 1;
        console.error('Error updating', u.email, err);
        summary.errors.push({ email: u.email, detail: String(err) });
      }
    }

    console.log('Done. Summary:', summary);
    console.log(`Users with roles [${roles.join(', ')}] can now use password: ${NEW_PASSWORD}`);
  } catch (err) {
    console.error('Fatal error:', err);
    process.exit(1);
  }
})();
