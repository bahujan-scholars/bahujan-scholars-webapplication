# Contact Form Email Setup Guide

## Overview

The contact form now sends emails directly to `bahujanscholars.org@gmail.com` using a Supabase Edge Function and Resend email service. This replaces the previous mailto: approach which required users to manually send emails from their email client.

## What Changed

### Before
- Contact form used `mailto:` links
- Only opened user's email client with pre-filled data
- **User had to manually click "Send"**
- **Emails never reached bahujanscholars.org@gmail.com automatically**

### After
- Contact form calls Supabase Edge Function
- **Emails are sent automatically** to bahujanscholars.org@gmail.com
- User receives immediate confirmation
- No manual steps required

## Setup Instructions

### Step 1: Deploy the Edge Function

```bash
# Navigate to your project directory
cd /path/to/bahujan-scholars

# Deploy the send-contact-email function
supabase functions deploy send-contact-email
```

### Step 2: Set Up Resend Account

1. Go to [Resend.com](https://resend.com) and create a free account
2. Verify your email address
3. Get your API key from the dashboard (starts with `re_`)

### Step 3: Configure Environment Variable

Using Supabase CLI:

```bash
supabase secrets set RESEND_API_KEY=re_your_api_key_here
```

Or through Supabase Dashboard:

1. Go to your project at [https://app.supabase.com](https://app.supabase.com)
2. Navigate to **Project Settings** → **Edge Functions**
3. Click **Add Secret**
4. Set:
   - **Name**: `RESEND_API_KEY`
   - **Value**: Your Resend API key

### Step 4: Configure Email Domain in Resend

#### Option A: Use Test Domain (Quick Setup)

For testing, you can use Resend's test domain. The Edge Function is already configured to work with this.

No additional setup required! Emails will be sent from `onboarding@resend.dev`

#### Option B: Use Your Domain (Production)

1. In Resend dashboard, go to **Domains**
2. Click **Add Domain**
3. Enter `bahujanscholars.org`
4. Add the DNS records shown to your domain provider:
   - SPF record
   - DKIM record
   - DMARC record (optional but recommended)
5. Wait for DNS propagation (can take up to 48 hours)
6. Verify the domain in Resend

Once verified, update the Edge Function:

```typescript
// In supabase/functions/send-contact-email/index.ts
from: 'Bahujan Scholars <noreply@bahujanscholars.org>',
```

### Step 5: Test the Contact Form

1. Go to your website's contact page
2. Fill out the form with test data
3. Submit the form
4. Check `bahujanscholars.org@gmail.com` inbox for the email
5. Verify all form fields appear correctly in the email

## Troubleshooting

### Emails Not Being Received

1. **Check Supabase Logs**:
   ```bash
   supabase functions logs send-contact-email
   ```
   Look for errors or 401/403 status codes

2. **Verify API Key**:
   ```bash
   supabase secrets list
   ```
   Ensure `RESEND_API_KEY` is set

3. **Check Resend Dashboard**:
   - Go to [Resend Dashboard](https://resend.com/dashboard)
   - Click **Emails** to see sent emails
   - Check delivery status

4. **Verify Domain** (if using custom domain):
   - In Resend dashboard, ensure domain status is "Verified"
   - Check DNS records are correctly configured

### Form Shows Error Message

If the form displays an error:

1. Open browser console (F12) and check for network errors
2. Check the API response in the Network tab
3. Common issues:
   - CORS errors: Function should allow all origins
   - 404 errors: Function not deployed or wrong URL
   - 500 errors: Check function logs for server-side errors

### Testing Locally

To test the Edge Function locally:

```bash
# Start local Supabase
supabase start

# Serve the function locally
supabase functions serve send-contact-email

# Send a test request
curl -X POST http://localhost:54321/functions/v1/send-contact-email \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "pronouns": "they/them",
    "comments": "This is a test message"
  }'
```

## Files Modified

1. **Created**: `/tmp/sandbox/supabase/functions/send-contact-email/index.ts`
   - Edge Function that handles email sending
   - Uses Resend API to send emails

2. **Modified**: `/tmp/sandbox/src/app/pages/public/ContactPage.tsx`
   - Changed from mailto: to API call
   - Updated success message
   - Better error handling

3. **Created**: `/tmp/sandbox/supabase/functions/send-contact-email/README.md`
   - Detailed function documentation

## Cost Considerations

**Resend Free Tier**:
- 3,000 emails/month
- 100 emails/day
- Perfect for contact forms
- No credit card required

If you exceed these limits, consider upgrading or using an alternative service like SendGrid or AWS SES.

## Alternative: Using Gmail SMTP

If you prefer not to use Resend, you can configure the Edge Function to use Gmail SMTP directly. However, this is **not recommended** because:

- Gmail has strict rate limits
- Requires app-specific passwords
- Less reliable for automated emails
- Can be flagged as spam

Resend is specifically designed for transactional emails and is the recommended approach.

## Security Notes

- The API key is stored securely in Supabase secrets (not in code)
- The Edge Function validates required fields
- CORS is configured to allow requests from your domain
- User email addresses are only used for reply-to functionality
- No sensitive data is logged

## Next Steps

After successful setup:

1. **Monitor Email Delivery**: Check Resend dashboard regularly
2. **Set Up Email Notifications**: Configure alerts for failed deliveries
3. **Add Email Templates**: Customize the email HTML/styling if needed
4. **Implement Rate Limiting**: Add protection against spam/abuse
5. **Add Email Verification**: Consider verifying sender email addresses

## Support

For issues related to:
- **Resend**: [Resend Support](https://resend.com/support)
- **Supabase Edge Functions**: [Supabase Docs](https://supabase.com/docs/guides/functions)
- **This Implementation**: Check function logs and network requests in browser console
