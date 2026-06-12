// Creates a test user by POSTing to the local signup endpoint.
// Usage: FUNCTION_URL=http://localhost:5178/make-server-929e102c node scripts/create_test_user.js

const FUNCTION_URL = process.env.FUNCTION_URL || 'http://localhost:5178/make-server-929e102c';
const signupUrl = `${FUNCTION_URL}/signup`;

async function createTestUser() {
  try {
    const timestamp = Date.now();
    const email = `test.user+${timestamp}@example.com`;
    const body = {
      email,
      password: 'Test@123',
      firstName: 'Test',
      lastName: `User${timestamp}`,
      role: 'mentee'
    };

    console.log('Posting to', signupUrl);
    console.log('Payload:', body);

    const res = await fetch(signupUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const text = await res.text();
    let data;
    try { data = text ? JSON.parse(text) : {}; } catch (e) { data = { raw: text }; }

    console.log('Status:', res.status);
    console.log('Response:', data);

    if (res.ok && data.success) {
      console.log('✅ Test user created:', email);
    } else {
      console.error('❌ Failed to create test user');
      process.exitCode = 2;
    }
  } catch (err) {
    console.error('Error creating test user:', err);
    process.exitCode = 1;
  }
}

createTestUser();
