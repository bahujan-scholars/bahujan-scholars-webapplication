# How to Check Edge Function Logs

The contact form is still returning an error. Let's check the logs to see what's going wrong.

## Steps to View Logs:

1. **Go to Supabase Dashboard**
   - Visit: https://app.supabase.com
   - Select project: `etavqyrrlfmhuftuhkfg`

2. **Navigate to Edge Functions**
   - Click **Edge Functions** in the left sidebar
   - Click on **make-server** function

3. **View Logs**
   - Click the **Logs** tab
   - Look at the most recent logs (last few minutes)

4. **Look for:**
   - Any errors mentioning "RESEND_API_KEY"
   - Errors about "Resend"
   - Any 4xx or 5xx error codes
   - Console logs with ⚠️ or ❌ symbols

5. **Take a screenshot or copy the error messages**
   - Share them with me so I can help debug

---

## Common Issues:

1. **Secret not applied yet**
   - After adding a secret, it may take 1-2 minutes to apply
   - Try redeploying the function: Click **Deploy** button

2. **Wrong secret name**
   - Make sure the secret is named exactly: `RESEND_API_KEY` (case-sensitive)

3. **Resend API key invalid**
   - Verify the key is: `re_gfzbPCKP_28sZWExfiKaEz2oGBmghxy18`
   - Check if the key is still active in Resend dashboard

4. **Function needs redeployment**
   - After adding secrets, sometimes you need to redeploy
   - In Edge Functions → make-server → Click **Deploy**

---

## Alternative: Test from the Website

Try submitting the contact form directly from your website to see if you get a different error message.
