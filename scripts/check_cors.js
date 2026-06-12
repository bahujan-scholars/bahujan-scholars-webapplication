#!/usr/bin/env node
// Simple CORS preflight checker for functions endpoints
// Usage: node ./scripts/check_cors.js <url>

const url = process.argv[2];
if (!url) {
  console.error('Usage: node ./scripts/check_cors.js <url>');
  process.exit(1);
}

(async () => {
  try {
    const res = await fetch(url, {
      method: 'OPTIONS',
      headers: {
        'Origin': 'http://localhost:5173',
        'Access-Control-Request-Method': 'PATCH',
        'Access-Control-Request-Headers': 'content-type,authorization'
      }
    });

    console.log('URL:', url);
    console.log('Status:', res.status);

    const acAllowMethods = res.headers.get('access-control-allow-methods');
    const acAllowHeaders = res.headers.get('access-control-allow-headers');
    const acAllowOrigin = res.headers.get('access-control-allow-origin');

    console.log('Access-Control-Allow-Origin:', acAllowOrigin);
    console.log('Access-Control-Allow-Methods:', acAllowMethods);
    console.log('Access-Control-Allow-Headers:', acAllowHeaders);

    const text = await res.text();
    if (text && text.length) {
      console.log('\nResponse body (truncated):');
      console.log(text.slice(0, 2000));
    }
  } catch (err) {
    console.error('Request failed:', err?.message || err);
    process.exitCode = 2;
  }
})();
