# Bahujan Scholars Platform - Environment Configuration

## Required Environment Variables for Supabase Edge Functions

SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

## How to Set Environment Variables

### Using Supabase CLI:
```bash
supabase secrets set SUPABASE_URL="https://your-project.supabase.co"
supabase secrets set SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
```

### Where to Find These Values:

1. **SUPABASE_URL**: 
   - Go to Supabase Dashboard → Project Settings → API
   - Copy the "Project URL"

2. **SUPABASE_SERVICE_ROLE_KEY**:
   - Go to Supabase Dashboard → Project Settings → API
   - Copy the "service_role" key (under "Project API keys")
   - ⚠️ IMPORTANT: This is a secret key - never expose it in frontend code

## Default Admin Account

After running the migration, a default admin account will be created:
- Email: admin@bahujanscholars.org
- Password: admin123

⚠️ **IMPORTANT**: Change this password immediately in production!

## Database Migration

Run the migration to create all tables:

```bash
# Using Supabase CLI
supabase db push

# Or apply the migration file directly in Supabase Dashboard
# Go to: SQL Editor → paste content from /supabase/migrations/001_initial_schema.sql
```

## Frontend Configuration

Update your frontend environment variables:

```env
VITE_SUPABASE_PROJECT_ID=your_project_id
VITE_SUPABASE_ANON_KEY=your_anon_key
```

These are safe to expose in frontend code.
