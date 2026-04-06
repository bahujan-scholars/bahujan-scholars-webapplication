# Complete Step-by-Step Deployment Guide

## Prerequisites

You need the Supabase CLI installed on your computer. Follow these steps:

---

## STEP 1: Install Supabase CLI

### For Mac/Linux:

Open Terminal and run:

```bash
brew install supabase/tap/supabase
```

**Don't have Homebrew?** Install it first:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### For Windows:

Open PowerShell or Command Prompt and run:

```powershell
scoop bucket add supabase https://github.com/supabase/scoop-bucket.git
scoop install supabase
```

**Don't have Scoop?** Install it first:
```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
irm get.scoop.sh | iex
```

### Verify Installation:

After installing, check if it worked:

```bash
supabase --version
```

You should see something like: `1.x.x`

---

## STEP 2: Login to Supabase

Open your terminal/command prompt and run:

```bash
supabase login
```

This will:
1. Open your web browser
2. Ask you to login to Supabase
3. Generate an access token
4. Automatically save it to your computer

**What you'll see:**
```
Opening browser to authenticate...
Press Enter to open the browser (or Ctrl+C to quit)
```

Press Enter, login in the browser, then come back to the terminal.

---

## STEP 3: Link Your Project

Navigate to your project folder:

```bash
cd /path/to/your/bahujan-scholars-project
```

Then link to your Supabase project:

```bash
supabase link --project-ref etavqyrrlfmhuftuhkfg
```

**What you'll see:**
```
Enter your database password (or leave blank to skip):
```

You can press Enter to skip (we don't need the database for this).

**Expected result:**
```
✓ Finished supabase link.
```

---

## STEP 4: Set the Resend API Key

Now set your Resend API key as a secret:

```bash
supabase secrets set RESEND_API_KEY=re_gfzbPCKP_28sZWExfiKaEz2oGBmghxy18
```

**What you'll see:**
```
Setting secret(s)... done
```

### Verify it was set:

```bash
supabase secrets list
```

**Expected output:**
```
RESEND_API_KEY
```

(The value is hidden for security)

---

## STEP 5: Deploy the Function

Now deploy the updated function:

```bash
supabase functions deploy make-server --function-name make-server-929e102c
```

**What you'll see:**
```
Deploying make-server (./supabase/functions/make-server)...
Bundling make-server...
Uploading make-server...
Deploying make-server...
✓ Deployed function make-server-929e102c
```

This takes about 30-60 seconds.

---

## STEP 6: Test the Deployment

Test if the contact endpoint is working:

```bash
curl -X POST https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","comments":"Test message"}'
```

**Expected response:**
```json
{"success":true,"message":"Message sent successfully"}
```

---

## STEP 7: Test on Your Website

1. Open your website's contact page
2. Fill out the form with your information
3. Click Submit
4. Check **bahujanscholars.org@gmail.com** inbox

You should receive an email that looks like this:

```
Subject: Contact Form Submission from [Name]

New Contact Form Submission

Name: [Name]
Email: [Email]
Pronouns: [Pronouns]

Message:
[Your message]

Submitted: [Date and Time]

Reply to this inquiry: Send your response directly to [Email]
```

---

## Troubleshooting

### Issue 1: "supabase: command not found"

**Solution:** Supabase CLI is not installed. Go back to Step 1.

### Issue 2: "You need to login first"

**Solution:** Run:
```bash
supabase login
```

### Issue 3: "Project not linked"

**Solution:** Run:
```bash
supabase link --project-ref etavqyrrlfmhuftuhkfg
```

### Issue 4: "Failed to deploy function"

**Solution:** Check if you're in the right directory. You should be in the root of your project where the `supabase` folder exists.

Run:
```bash
ls -la
```

You should see a `supabase` folder listed.

### Issue 5: Contact form still shows error

**Solution:**
1. Wait 1-2 minutes after deployment (it takes time to propagate)
2. Hard refresh your website (Ctrl+F5 or Cmd+Shift+R)
3. Check function logs:
   ```bash
   supabase functions logs make-server-929e102c --tail
   ```

### Issue 6: Emails not arriving

**Solution:**
1. Check if the API key is set:
   ```bash
   supabase secrets list
   ```

2. View the function logs:
   ```bash
   supabase functions logs make-server-929e102c --tail
   ```

3. Make sure you're checking the correct email: **bahujanscholars.org@gmail.com**

4. Check your spam folder

---

## Quick Reference Commands

```bash
# Login to Supabase
supabase login

# Link project
supabase link --project-ref etavqyrrlfmhuftuhkfg

# Set API key
supabase secrets set RESEND_API_KEY=re_gfzbPCKP_28sZWExfiKaEz2oGBmghxy18

# Deploy function
supabase functions deploy make-server --function-name make-server-929e102c

# View logs
supabase functions logs make-server-929e102c --tail

# List secrets
supabase secrets list

# Test endpoint
curl -X POST https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","comments":"Test"}'
```

---

## What Happens After Deployment?

1. ✅ Contact form will automatically send emails to **bahujanscholars.org@gmail.com**
2. ✅ Users will see a success message immediately after submitting
3. ✅ Emails include all form details formatted nicely
4. ✅ You can reply directly to the sender's email from your inbox
5. ✅ No more manual email client popups for users

---

## Need Help?

If you get stuck at any step, let me know:
- Which step you're on
- What error message you see (if any)
- What operating system you're using (Windows/Mac/Linux)

I'll help you troubleshoot!
