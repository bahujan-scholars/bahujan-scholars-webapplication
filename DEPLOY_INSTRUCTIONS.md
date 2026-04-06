# 🚀 DEPLOYMENT INSTRUCTIONS - Bahujan Scholars Backend

## Problem
The currently deployed Edge Function has a **global auth middleware** blocking all routes (including health check and YouTube API). This is NOT in our local code.

## Solution
Deploy the correct merged function that's in `/COMPLETE_MERGED_FUNCTION.ts`.

---

## 📋 STEP-BY-STEP DEPLOYMENT:

### Option 1: Quick Deploy (Recommended)

1. **Copy the merged function to the deployment folder:**
   ```bash
   cp COMPLETE_MERGED_FUNCTION.ts supabase/functions/make-server/index.tsx
   ```

2. **Deploy to Supabase:**
   ```bash
   supabase functions deploy make-server --function-name make-server-929e102c
   ```

3. **Test the health endpoint:**
   ```bash
   curl https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/health
   ```

   Expected response:
   ```json
   {
     "status": "ok",
     "timestamp": "2026-03-31T...",
     "services": ["auth", "youtube", "google-drive", "admin", "directory"]
   }
   ```

---

### Option 2: Deploy from Root

If you prefer to deploy directly:

```bash
supabase functions deploy make-server-929e102c --import-map supabase/functions/import_map.json
```

---

## ✅ After Deployment - Test These URLs:

1. **Health Check (No Auth Required):**
   ```
   https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/health
   ```

2. **YouTube Videos (No Auth Required):**
   ```
   https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/youtube/videos?maxResults=5
   ```

3. **Testimonial Videos (No Auth Required):**
   ```
   https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/testimonial-videos
   ```

4. **Event Posters (No Auth Required):**
   ```
   https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/event-posters
   ```

---

## 🔐 Endpoints That SHOULD Require Auth:

These endpoints correctly check for Authorization header:

- `/make-server-929e102c/verify` - Verify JWT token
- `/make-server-929e102c/admin/*` - All admin endpoints
- `/make-server-929e102c/directory` - Directory listing (authenticated users only)

---

## 📊 What the Deployed Function Includes:

✅ Authentication (signup, login, verify)  
✅ YouTube API integration  
✅ Google Drive testimonial videos  
✅ Google Drive event posters  
✅ Admin approval system (mentor/mentee)  
✅ Directory management with CSV import  
✅ Proper CORS configuration  
✅ No global auth middleware (public routes work!)  

---

## 🐛 Troubleshooting:

### If you still get 401 errors after deployment:

1. **Check deployment logs:**
   ```bash
   supabase functions logs make-server-929e102c
   ```

2. **Verify the function deployed:**
   ```bash
   supabase functions list
   ```

3. **Check if the function name is correct:**
   The function should be listed as `make-server-929e102c`

### If YouTube API doesn't work:

- Check if `YOUTUBE_API_KEY` is set in environment variables
- The current key in the code: `AIzaSyBKe4rXViYFp25pemj84bSUkPDaRXeQ6AI`

### If Google Drive APIs don't work:

- Check if `GOOGLE_SHEETS_CREDENTIALS` environment variable is set in Supabase
- This should contain the service account JSON

---

## 🎉 Success Criteria:

After deployment, you should be able to:

1. ✅ Access health endpoint without auth
2. ✅ Fetch YouTube videos without auth
3. ✅ Fetch testimonial videos without auth (if Google credentials are configured)
4. ✅ Fetch event posters without auth (if Google credentials are configured)
5. ✅ Signup/login and receive JWT tokens
6. ✅ Access authenticated endpoints WITH proper JWT token

---

## Next Steps After Successful Deployment:

1. Test signup/login on your website
2. Test admin approval workflow
3. Test CSV import functionality
4. Verify all YouTube videos display correctly
5. Check testimonial videos section
6. Test event posters archive

---

**Deploy now and let me know the results!** 🚀
