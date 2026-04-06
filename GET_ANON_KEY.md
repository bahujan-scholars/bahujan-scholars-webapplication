# How to Get Your Supabase Anon Key

The contact form test is failing because we need the correct **anon key** for your Supabase project.

## Steps to Find Your Anon Key:

1. **Go to Supabase Dashboard**
   - Visit: https://app.supabase.com

2. **Select Your Project**
   - Click on the project: `etavqyrrlfmhuftuhkfg`

3. **Navigate to API Settings**
   - In the left sidebar, click: **Project Settings** (gear icon at bottom)
   - Then click: **API**

4. **Copy the Anon Key**
   - Under "Project API keys" section
   - Find the key labeled: **`anon` `public`**
   - Click the copy button (looks like two overlapping squares)
   - It will look something like: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

5. **Send Me the Key**
   - Paste the anon key here so I can update the contact form

---

## Why We Need This:

- Supabase Edge Functions require authentication by default
- The **anon key** is a public key (safe to use in frontend code)
- It allows public users to access your contact form endpoint
- Each Supabase project has a unique anon key

---

## After You Provide the Key:

I'll update:
1. `/tmp/sandbox/src/app/pages/public/ContactPage.tsx` - to include the correct anon key
2. `/tmp/sandbox/src/app/utils/api.ts` - to update the default anon key
3. Test the contact form to ensure emails are being sent

---

## Screenshot Reference:

The anon key is found here in your dashboard:
```
Project Settings → API → Project API keys

┌─────────────────────────────────────────────────────┐
│ anon public                                         │
│ eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ...      │
│ [Copy Button]                                       │
└─────────────────────────────────────────────────────┘
```
