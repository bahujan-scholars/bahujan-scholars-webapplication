# Deploy Contact Form Fix

## What Changed

The contact form now uses the existing `make-server` Edge Function instead of a separate endpoint. I've added:

1. **Updated `/supabase/functions/make-server/index.tsx`**:
   - Enhanced the `sendEmail()` function to use Resend API
   - Added new `/make-server-929e102c/contact` endpoint for contact form submissions

2. **Updated `/src/app/pages/public/ContactPage.tsx`**:
   - Changed API endpoint from `/send-contact-email` to `/make-server-929e102c/contact`
   - Now uses existing deployed infrastructure

## Deployment Steps

### Step 1: Set up Resend API Key

If you haven't already:

```bash
# Get your API key from https://resend.com
supabase secrets set RESEND_API_KEY=re_your_api_key_here
```

### Step 2: Deploy the Updated Function

```bash
supabase functions deploy make-server --function-name make-server-929e102c
```

### Step 3: Test the Contact Form

1. Go to your website's contact page
2. Fill out the form with test data
3. Submit
4. Check `bahujanscholars.org@gmail.com` for the email

## Quick Verification

Test the endpoint directly:

```bash
curl -X POST https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "pronouns": "they/them",
    "comments": "This is a test message"
  }'
```

Expected response:
```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

## Troubleshooting

### If emails aren't being sent:

1. **Check if RESEND_API_KEY is set**:
   ```bash
   supabase secrets list
   ```

2. **View function logs**:
   ```bash
   supabase functions logs make-server-929e102c --tail
   ```

3. **If API key not set**:
   - Emails will be logged to console but not sent
   - You'll see: `⚠️ RESEND_API_KEY not set - email not sent`

### Using Resend Test Domain

The function is configured to use `onboarding@resend.dev` which works immediately without domain verification. To use your own domain:

1. Verify `bahujanscholars.org` in Resend dashboard
2. Update line in `make-server/index.tsx`:
   ```typescript
   from: 'Bahujan Scholars <noreply@bahujanscholars.org>',
   ```
3. Redeploy the function

## Files Modified

1. `/tmp/sandbox/supabase/functions/make-server/index.tsx`
   - Enhanced `sendEmail()` function with Resend integration
   - Added `/make-server-929e102c/contact` endpoint

2. `/tmp/sandbox/src/app/pages/public/ContactPage.tsx`
   - Updated API endpoint URL
   - No other changes needed

## Why This Approach?

- Uses existing deployed infrastructure
- No need to manage multiple Edge Functions
- Reuses the same `sendEmail()` helper function used for mentor/mentee notifications
- Single deployment command

## What Happens Without API Key?

If `RESEND_API_KEY` is not set, the function will:
- Still accept the form submission
- Log the email content to console
- Return success to the user
- NOT send actual emails

This allows the site to function even if email isn't configured yet, but **you must set the API key for emails to actually send**.
