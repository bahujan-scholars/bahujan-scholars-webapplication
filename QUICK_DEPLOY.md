# Quick Deployment Commands

## For Mac/Linux:

```bash
./deploy-contact-form.sh
```

## Manual Steps (if script doesn't work):

### 1. Set API Key
```bash
supabase secrets set RESEND_API_KEY=re_gfzbPCKP_28sZWExfiKaEz2oGBmghxy18
```

### 2. Deploy Function
```bash
supabase functions deploy make-server --function-name make-server-929e102c
```

### 3. Test It
```bash
curl -X POST https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "comments": "Test message"
  }'
```

Expected response:
```json
{"success":true,"message":"Message sent successfully"}
```

## For Windows (Command Prompt):

### 1. Set API Key
```cmd
supabase secrets set RESEND_API_KEY=re_gfzbPCKP_28sZWExfiKaEz2oGBmghxy18
```

### 2. Deploy Function
```cmd
supabase functions deploy make-server --function-name make-server-929e102c
```

## Verify

After deployment:
1. Go to your contact page
2. Fill out the form
3. Submit
4. Check **bahujanscholars.org@gmail.com** inbox

## View Logs

If something goes wrong:
```bash
supabase functions logs make-server-929e102c --tail
```

## Security Note

⚠️ The Resend API key has been included in the deployment script. After deployment:
- Keep `deploy-contact-form.sh` secure and don't commit it to public repos
- The key is safely stored in Supabase secrets (not in your code)
- You can rotate the key anytime in Resend dashboard if needed

## Status Check

Check if the key is set:
```bash
supabase secrets list
```

You should see `RESEND_API_KEY` in the list (the value will be hidden).
