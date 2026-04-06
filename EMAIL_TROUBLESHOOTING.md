# 🔧 Email System Troubleshooting Guide

## Error: "Failed to fetch"

This error means the frontend cannot connect to your Edge Function. Here's how to fix it:

---

## ✅ Step 1: Check if Edge Function is Deployed

### Option A: Via Supabase Dashboard
1. Go to your Supabase project: https://supabase.com/dashboard
2. Click on **Edge Functions** in the left sidebar
3. Look for a function named `make-server-929e102c` or similar
4. If you don't see it, the function is NOT deployed

### Option B: Test the Health Endpoint
Open this URL in your browser:
```
https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/health
```

**Expected response:**
```json
{"status":"ok"}
```

**If you get an error**, the Edge Function is not deployed.

---

## ✅ Step 2: Deploy the Edge Function

The Edge Function code is in `/supabase/functions/server/` but **Figma Make does NOT automatically deploy it**.

### You have 3 options:

### **Option 1: Use Supabase CLI** (Recommended)

1. **Install Supabase CLI:**
   ```bash
   npm install -g supabase
   ```

2. **Login to Supabase:**
   ```bash
   supabase login
   ```

3. **Link your project:**
   ```bash
   supabase link --project-ref etavqyrrlfmhuftuhkfg
   ```

4. **Deploy the Edge Function:**
   ```bash
   supabase functions deploy make-server-929e102c
   ```

5. **Set the secrets:**
   ```bash
   supabase secrets set SMTP_HOST=smtp.gmail.com
   supabase secrets set SMTP_PORT=587
   supabase secrets set SMTP_USER=neelaveniambati84@gmail.com
   supabase secrets set SMTP_PASSWORD=your-app-password
   supabase secrets set SMTP_FROM_EMAIL=neelaveniambati84@gmail.com
   supabase secrets set SMTP_FROM_NAME="Bahujan Scholars"
   ```

### **Option 2: Copy Code to Supabase Dashboard**

1. Go to Supabase Dashboard → **Edge Functions**
2. Click **"Create a new function"**
3. Name it: `make-server-929e102c`
4. Copy ALL the code from `/supabase/functions/server/index.tsx`
5. You'll also need to create separate files for:
   - `kv_store.tsx`
   - `google-sheets.tsx`
   - `email-service.tsx`
   - `email-templates.tsx`
   - `email-test.tsx`
6. Click **Deploy**

**Note:** This is tedious because Supabase's dashboard doesn't support multi-file Edge Functions well.

### **Option 3: Use GitHub Integration**

1. Push your code to GitHub
2. In Supabase Dashboard, connect your GitHub repo
3. Enable automatic deployments for Edge Functions

---

## ✅ Step 3: Set Edge Function Secrets

**IMPORTANT:** The SMTP settings you configured in **Supabase Auth Email Settings** are ONLY for Supabase's built-in password reset emails. Our custom email system needs **Edge Function Secrets**.

### Via Supabase Dashboard:
1. Go to: **Project Settings → Edge Functions → Secrets**
2. Add these 6 secrets:

| Secret Name | Value |
|------------|-------|
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `587` |
| `SMTP_USER` | `neelaveniambati84@gmail.com` |
| `SMTP_PASSWORD` | Your Gmail App Password |
| `SMTP_FROM_EMAIL` | `neelaveniambati84@gmail.com` |
| `SMTP_FROM_NAME` | `Bahujan Scholars` |

### Via Supabase CLI:
```bash
supabase secrets set SMTP_HOST=smtp.gmail.com
supabase secrets set SMTP_PORT=587
supabase secrets set SMTP_USER=neelaveniambati84@gmail.com
supabase secrets set SMTP_PASSWORD=your-app-password
supabase secrets set SMTP_FROM_EMAIL=neelaveniambati84@gmail.com
supabase secrets set SMTP_FROM_NAME="Bahujan Scholars"
```

---

## ✅ Step 4: Get Gmail App Password

1. **Enable 2-Factor Authentication** on your Google account (required)
2. Visit: https://myaccount.google.com/apppasswords
3. Click **"Create"** or **"Generate app password"**
4. Select:
   - App: **Mail**
   - Device: **Other (Custom name)**
5. Enter: **"Bahujan Scholars Platform"**
6. Click **Generate**
7. **Copy the 16-character password** (it looks like: `abcd efgh ijkl mnop`)
8. Use this as your `SMTP_PASSWORD` secret

**Important:** 
- Use port **587** (not 465)
- Use the **app password** (not your regular Gmail password)
- Remove all spaces from the app password when setting it

---

## ✅ Step 5: Test the System

Once deployed and configured:

### Test 1: Health Check
```bash
curl https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/health
```

**Expected:** `{"status":"ok"}`

### Test 2: Email Test Endpoint
```bash
curl -X POST https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/test-email \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV0YXZxeXJybGZtaHVmdHVoa2ZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyMjI5NzEsImV4cCI6MjA4ODc5ODk3MX0.c5uw3-0Axm61JDFhdvbFNa4pmKkhIauHoUE-U-hpC_0" \
  -d '{"email":"your-test-email@gmail.com"}'
```

### Test 3: Use the Test Page
1. Navigate to: `/test-email` in your app
2. Enter your email
3. Click **"Send Test Email"**
4. Check the browser console (F12 → Console) for detailed logs

---

## 🐛 Common Issues

### Issue: "Function not found"
**Cause:** Edge Function is not deployed
**Fix:** Follow Step 2 above to deploy it

### Issue: "Configuration incomplete"
**Cause:** SMTP secrets not set in Edge Function Secrets
**Fix:** Follow Step 3 above to set all 6 secrets

### Issue: "Authentication failed"
**Cause:** Using regular Gmail password instead of app password
**Fix:** Follow Step 4 to generate a Gmail app password

### Issue: "Connection timeout"
**Cause:** Using wrong port or firewall blocking
**Fix:** 
- Use port **587** (not 465)
- Check if Supabase allows outbound SMTP connections
- Some hosting providers block port 25 and 587

### Issue: Emails go to spam
**Cause:** Sending from @gmail.com domain without proper configuration
**Fix:** 
- For testing: This is okay, just check spam folder
- For production: Use your own domain (@bahujanscholars.org) with proper SPF/DKIM records
- Or use a transactional email service like SendGrid, Resend, or Amazon SES

---

## 📊 Checking Logs

### Via Supabase Dashboard:
1. Go to **Edge Functions**
2. Click on your function
3. Click **Logs** tab
4. Look for error messages

### Via CLI:
```bash
supabase functions logs make-server-929e102c
```

### What to look for:
- ✅ `Email sent successfully to: user@example.com`
- ❌ `SMTP configuration is incomplete`
- ❌ `Authentication failed`
- ❌ `Connection timeout`

---

## 🎯 Quick Diagnosis Checklist

- [ ] Edge Function is deployed
- [ ] Health endpoint returns `{"status":"ok"}`
- [ ] All 6 SMTP secrets are set in Edge Function Secrets (not Auth settings)
- [ ] Using Gmail App Password (not regular password)
- [ ] Using port 587 (not 465)
- [ ] 2FA is enabled on Gmail account
- [ ] No spaces in the app password
- [ ] Browser console shows detailed error logs

---

## 🆘 Still Not Working?

1. **Check the browser console** (F12 → Console) - it will show exactly what URL is being called and what error occurs
2. **Check Edge Function logs** in Supabase Dashboard
3. **Test the health endpoint** in your browser
4. **Verify secrets are set** in the correct location (Edge Functions, not Auth)
5. **Try a different email service** - Gmail can be strict; try a personal domain or Resend.com

---

## 📧 Working Configuration Example

Here's a known working configuration:

```
SMTP_HOST = smtp.gmail.com
SMTP_PORT = 587
SMTP_USER = your-email@gmail.com
SMTP_PASSWORD = abcd efgh ijkl mnop  (16-char app password)
SMTP_FROM_EMAIL = your-email@gmail.com
SMTP_FROM_NAME = Bahujan Scholars
```

**Function URL:**
```
https://YOUR_PROJECT_ID.supabase.co/functions/v1/make-server-929e102c/test-email
```

---

**Last Updated:** March 11, 2026
