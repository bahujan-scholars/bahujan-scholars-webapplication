// Reset Supabase Auth passwords for specific users by email.
//
// Usage (PowerShell):
//   $env:SUPABASE_URL="https://<project>.supabase.co"
//   $env:SUPABASE_SERVICE_ROLE_KEY="<service-role-key>"
//   node scripts/reset_supabase_auth_passwords.js user1@example.com:NewPass123 user2@example.com:AnotherPass456

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SERVICE_ROLE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SERVICE_ROLE_KEY ||
  process.env.VITE_SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment variables.");
  process.exit(1);
}

const pairs = process.argv.slice(2);
if (pairs.length === 0) {
  console.error(
    "Provide one or more email:password pairs. Example:\nnode scripts/reset_supabase_auth_passwords.js riya@mentor.com:NewPass123 rohan@member.com:NewPass456"
  );
  process.exit(1);
}

const baseUrl = SUPABASE_URL.replace(/\/+$/, "");

function authHeaders() {
  return {
    apikey: SERVICE_ROLE_KEY,
    Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
    "Content-Type": "application/json",
  };
}

async function getAuthUserByEmail(email) {
  const url = `${baseUrl}/auth/v1/admin/users?email=${encodeURIComponent(email)}`;
  const res = await fetch(url, { method: "GET", headers: authHeaders() });
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  return { status: res.status, data };
}

async function updateAuthPassword(userId, newPassword) {
  const url = `${baseUrl}/auth/v1/admin/users/${encodeURIComponent(userId)}`;
  const res = await fetch(url, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ password: newPassword }),
  });
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  return { status: res.status, data };
}

async function main() {
  const summary = [];

  for (const pair of pairs) {
    const [emailRaw, ...passwordParts] = pair.split(":");
    const email = (emailRaw || "").trim().toLowerCase();
    const newPassword = passwordParts.join(":");

    if (!email || !newPassword) {
      summary.push({ email: email || "(invalid)", status: "invalid-args" });
      continue;
    }

    try {
      const userLookup = await getAuthUserByEmail(email);
      if (userLookup.status >= 400) {
        summary.push({ email, status: "lookup-failed", detail: userLookup.data?.msg || userLookup.status });
        continue;
      }

      const users = Array.isArray(userLookup.data?.users) ? userLookup.data.users : [];
      if (users.length === 0) {
        summary.push({ email, status: "not-found" });
        continue;
      }

      const userId = users[0].id;
      const reset = await updateAuthPassword(userId, newPassword);
      if (reset.status >= 200 && reset.status < 300) {
        summary.push({ email, status: "password-reset", userId });
      } else {
        summary.push({ email, status: "reset-failed", userId, detail: reset.data?.msg || reset.status });
      }
    } catch (error) {
      summary.push({ email, status: "error", detail: String(error) });
    }
  }

  console.log("\nPassword reset summary:");
  console.table(summary);

  const failed = summary.filter((x) => x.status !== "password-reset");
  process.exit(failed.length ? 1 : 0);
}

main();
