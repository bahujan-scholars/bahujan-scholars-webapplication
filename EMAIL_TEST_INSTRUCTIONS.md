# 🧪 Email System Test Instructions

## Important Note About SMTP Configuration

You've configured SMTP in **Supabase Auth Email Settings** (as shown in your screenshot), but our custom email notification system uses **Edge Function Secrets**, which are separate.

### What You Configured (Supabase Auth):
- ✅ Sender: neelaveniambati84@gmail.com
- ✅ Sender Name: Bahujan Scholars
- ✅ SMTP Host: smtp.gmail.com
- ✅ Port: 465

**These settings are for Supabase's built-in auth emails only (password reset, email verification, etc.).**

### What You Need to Configure (Edge Function Secrets):

Our custom email notification system reads from Edge Function environment variables. You need to set these secrets:

---

## 🔧 Step 1: Set Edge Function Secrets

### Option A: Via Supabase Dashboard

1. Go to your Supabase project
2. Navigate to **Edge Functions** (not Authentication)
3. Click on **Secrets** or **Environment Variables**
4. Add these 6 secrets:

```
SMTP_HOST = smtp.gmail.com
SMTP_PORT = 587
SMTP_USER = neelaveniambati84@gmail.com
SMTP_PASSWORD = [your Gmail app password]
SMTP_FROM_EMAIL = neelaveniambati84@gmail.com
SMTP_FROM_NAME = Bahujan Scholars
```

### Option B: Via Supabase CLI

```bash
supabase secrets set SMTP_HOST=smtp.gmail.com
supabase secrets set SMTP_PORT=587
supabase secrets set SMTP_USER=neelaveniambati84@gmail.com
supabase secrets set SMTP_PASSWORD=your-gmail-app-password
supabase secrets set SMTP_FROM_EMAIL=neelaveniambati84@gmail.com
supabase secrets set SMTP_FROM_NAME="Bahujan Scholars"
```

---

## 📧 Gmail App Password Setup

Since you're using Gmail with 2FA (which you should be):

1. Go to: https://myaccount.google.com/apppasswords
2. Select **Mail** as the app
3. Select **Other (Custom name)** as the device
4. Enter "Bahujan Scholars Platform"
5. Click **Generate**
6. Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)
7. Use this as your `SMTP_PASSWORD`

**Important Notes:**
- Port 587 (TLS) is more reliable than 465 (SSL) for programmatic emails
- Never share your app password
- If emails still don't send, you may need to enable "Less secure app access" (though app passwords should work)

---

## 🧪 Step 2: Test Email System

### Method 1: Using Our Test Endpoint (Recommended)

Use Postman, Insomnia, or curl to test:

```bash
curl -X POST https://your-project-id.supabase.co/functions/v1/make-server-929e102c/test-email \
  -H "Content-Type: application/json" \
  -d '{"email":"your-test-email@gmail.com"}'
```

**Replace:**
- `your-project-id` with your actual Supabase project ID
- `your-test-email@gmail.com` with an email you can check

**What This Does:**
1. ✅ Checks if all SMTP environment variables are set
2. ✅ Shows you the values (with password masked)
3. ✅ Attempts to send a test welcome email
4. ✅ Returns detailed results and logs

**Expected Response (Success):**
```json
{
  "success": true,
  "results": {
    "timestamp": "2026-03-11T...",
    "envVarsCheck": {
      "SMTP_HOST": "✅ Set",
      "SMTP_PORT": "✅ Set",
      "SMTP_USER": "✅ Set",
      "SMTP_PASSWORD": "✅ Set",
      "SMTP_FROM_EMAIL": "✅ Set",
      "SMTP_FROM_NAME": "✅ Set"
    },
    "configurationStatus": "complete",
    "emailSendTest": {
      "status": "success",
      "recipientEmail": "your-test-email@gmail.com",
      "error": null
    }
  }
}
```

**Expected Response (Missing Config):**
```json
{
  "success": false,
  "results": {
    "envVarsCheck": {
      "SMTP_HOST": "❌ Missing",
      "SMTP_PORT": "❌ Missing",
      ...
    },
    "configurationStatus": "incomplete"
  }
}
```

---

### Method 2: Test Via Signup

1. Register a new user on your platform (any role: mentor/mentee/member)
2. Check the server logs in Supabase Edge Functions
3. Check your email inbox (and spam folder!)
4. You should receive a "Welcome to Bahujan Scholars!" email

**To Check Logs:**
1. Go to Supabase Dashboard
2. Navigate to **Edge Functions**
3. Click on your function
4. View **Logs** tab
5. Look for:
   - `📧 Sending email to: ...`
   - `✅ Email sent successfully` OR `❌ Error sending email`

---

## 🔍 Troubleshooting

### Issue: "Configuration Incomplete"
**Solution:** Set all 6 Edge Function secrets (see Step 1)

### Issue: "Authentication failed"
**Possible causes:**
- Wrong Gmail password (use app password, not regular password)
- 2FA not enabled on Gmail (enable it first)
- App password not generated correctly

**Solution:**
1. Enable 2FA on your Google account
2. Generate a new app password
3. Update `SMTP_PASSWORD` secret

### Issue: "Connection timeout"
**Possible causes:**
- Firewall blocking port 587
- Wrong SMTP host

**Solution:**
- Try port 465 instead of 587
- Ensure `smtp.gmail.com` is correct
- Check Supabase doesn't block outbound SMTP

### Issue: Emails go to spam
**Solution:**
- Set up SPF record: `v=spf1 include:_spf.google.com ~all`
- Set up DKIM for your domain
- Use a verified domain instead of @gmail.com (for production)

### Issue: "Rate limit exceeded"
**Solution:**
- Gmail has sending limits (500 emails/day for free accounts)
- For production, use a transactional email service like:
  - SendGrid
  - Mailgun
  - AWS SES
  - Resend
  - Postmark

---

## 📊 Check Email Logs

After testing, check the Supabase Edge Function logs:

**Success logs look like:**
```
📧 Sending email to: user@example.com
   Subject: Welcome to Bahujan Scholars! 🎉
   From: Bahujan Scholars <neelaveniambati84@gmail.com>
✅ Email sent successfully to user@example.com
```

**Error logs look like:**
```
❌ Error sending email: [error details]
   To: user@example.com
   Subject: Welcome to Bahujan Scholars! 🎉
```

---

## ✅ Verification Checklist

After configuration:

- [ ] All 6 Edge Function secrets are set
- [ ] Gmail app password generated and set as SMTP_PASSWORD
- [ ] Test endpoint returns `configurationStatus: "complete"`
- [ ] Test email received in inbox (check spam too)
- [ ] Server logs show `✅ Email sent successfully`
- [ ] Try registering a new user to test welcome email
- [ ] Check spam folder if emails don't appear

---

## 🚀 Production Recommendations

For production use:

1. **Use a dedicated email service** (not Gmail)
   - SendGrid, Mailgun, AWS SES, etc.
   - Better deliverability
   - Higher sending limits
   - Better analytics

2. **Use your own domain**
   - `noreply@bahujanscholars.org`
   - More professional
   - Better trust and deliverability

3. **Set up email authentication**
   - SPF records
   - DKIM signing
   - DMARC policy

4. **Monitor email delivery**
   - Track bounces
   - Track spam complaints
   - Monitor open rates

---

## 📞 Need Help?

If emails still aren't sending after following these steps:

1. Check Edge Function logs for specific error messages
2. Verify all secrets are set correctly (no typos)
3. Test your Gmail credentials with a simple SMTP test tool
4. Ensure your Gmail account doesn't have security restrictions

---

**Last Updated**: March 11, 2026
