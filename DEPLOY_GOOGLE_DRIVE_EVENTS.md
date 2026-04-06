# Deploy Google Drive Events Integration

## ✅ What Was Done

I've updated ONLY the event posters section to dynamically load from your Google Drive folder structure:
- **Folder Structure**: Archive → Year folders (2023, 2024, 2025) → Month folders (January, February, etc.) → Event posters
- **All existing UI, colors, and sections** remain unchanged
- **Dynamic year detection**: New year folders appear automatically
- **Dynamic month organization**: Posters grouped by month within each year
- **No hardcoding**: Everything updates when you add new posters

---

## 🚀 Deployment Steps

### Step 1: Deploy the Edge Function

The backend code has been updated in `/supabase/functions/server/index.tsx`

**Copy the entire file and deploy it to Supabase:**

1. Go to your Supabase Dashboard
2. Navigate to **Edge Functions**
3. Find your function `make-server-929e102c`
4. Click **Edit**
5. **Copy ALL code** from `/supabase/functions/server/index.tsx`
6. **Paste** into the editor
7. Click **Deploy**

---

### Step 2: Verify GOOGLE_SHEETS_CREDENTIALS

Make sure `GOOGLE_SHEETS_CREDENTIALS` is set in your Supabase Edge Function secrets:

1. In Supabase Dashboard → **Edge Functions** → **Settings/Secrets**
2. Look for `GOOGLE_SHEETS_CREDENTIALS`
3. It should contain your Google service account JSON

**If you don't see it or need help setting it up, check the file: `/SETUP_ENVIRONMENT_VARIABLES.md`**

---

### Step 3: Test the Events Page

1. Go to your app's `/events` page
2. Click on **Past Events** tab
3. Select a year (2025, 2024, 2023, etc.)
4. You should see:
   - Event posters organized by month
   - Month headers (January, February, etc.)
   - Poster count per month
   - Click any poster to view full size

---

## 📁 How It Works

### Your Folder Structure:
```
Archive (ID: 1zJcxzxfsQ9Vk38gpzmJ7bRKFakU1r-wC)
├── 2025/
│   ├── January/
│   │   ├── poster1.jpg
│   │   └── poster2.png
│   ├── February/
│   │   └── poster3.jpg
│   └── ...
├── 2024/
│   ├── January/
│   │   └── poster4.jpg
│   └── ...
└── 2023/
    └── ...
```

### Dynamic Updates:
1. **Add a new poster**: Upload to any month folder → Appears immediately
2. **Add a new month**: Create a new month folder → Shows up automatically
3. **Add a new year**: Create "2026" folder → New year filter appears

**No code changes needed!**

---

## 🔧 Troubleshooting

### If posters don't load:

1. **Check the browser console** for errors
2. **Verify Google Drive API is enabled**: 
   - [Enable Here](https://console.developers.google.com/apis/api/drive.googleapis.com/overview?project=758894756553)
3. **Check folder permissions**:
   - Your Archive folder should be publicly accessible (you said it's already accessible via link)
4. **Verify Edge Function is deployed**:
   - Test endpoint: `https://[YOUR_PROJECT_ID].supabase.co/functions/v1/make-server-929e102c/event-posters`

### Error Messages:

The page will show helpful error messages if something is wrong:
- **API Not Enabled**: Instructions to enable Google Drive API
- **Permission Error**: Instructions to share folder with service account
- **Other Errors**: Specific error details for debugging

---

## 📝 Files Modified

1. **Backend**: `/supabase/functions/server/index.tsx`
   - Added `/make-server-929e102c/event-posters` GET endpoint
   - Traverses: Archive → Years → Months → Posters
   - Returns: `{ postersByYear: { "2025": { "January": [...], "February": [...] }, ... } }`

2. **Frontend**: `/src/app/pages/public/EventsPage.tsx`
   - Updated ONLY the event posters section
   - Changed data structure to handle nested months
   - Added month headers and chronological sorting
   - All other sections (hero, upcoming events, past events, etc.) remain unchanged

---

## ✨ What You Get

- ✅ Automatic year detection
- ✅ Automatic month detection
- ✅ Chronological month sorting (January → December)
- ✅ Poster count per month
- ✅ Full-screen image viewer
- ✅ Image fallback handling
- ✅ Loading states
- ✅ Clear error messages
- ✅ All existing UI/colors preserved
- ✅ Zero code changes needed for new content

---

## 🎉 You're Done!

Once deployed:
1. Navigate to `/events`
2. Click "Past Events"
3. Select a year
4. See your event posters organized by month!

Add new posters to your Drive folders anytime and they'll appear automatically! 🚀
