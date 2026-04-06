# Bahujan Scholars - Backend Authentication Server

## 🔐 PRODUCTION ADMIN ACCOUNT

**Main Admin Account (LIVE - For Production Use):**
- **Email:** `bahujanscholars.org@gmail.com`
- **Password:** `BahujanAdmin@2025`
- **Role:** Admin
- **Access:** Full administrative privileges
- **Status:** Production-ready, permanent account

⚠️ **IMPORTANT:** Store these credentials securely. This is the real admin account for live production use.

---

## Demo Test Accounts

For testing different user roles, you can use these accounts:

### Mentor Account
- **Email:** `mentor@demo.com`
- **Password:** `DemoMentor123`
- **Role:** Mentor (Approved)

### Mentee Account
- **Email:** `mentee@demo.com`
- **Password:** `DemoMentee123`
- **Role:** Mentee (Approved, Mentor Assigned)

### Member Account
- **Email:** `member@demo.com`
- **Password:** `DemoMember123`
- **Role:** Community Member

---

## API Endpoints

### Authentication

**Login:**
```
POST /make-server-929e102c/login
Body: { "email": "string", "password": "string" }
```

**Signup:**
```
POST /make-server-929e102c/signup
Body: { 
  "email": "string", 
  "password": "string", 
  "name": "string",
  "role": "mentor" | "mentee" | "member" 
}
```

### User Management

**Get All Users (Admin):**
```
GET /make-server-929e102c/users
Headers: { "Authorization": "Bearer {token}" }
```

**Get Single User:**
```
GET /make-server-929e102c/users/:id
```

**Update User:**
```
PATCH /make-server-929e102c/users/:id
Body: { ...update fields }
```

**Health Check:**
```
GET /make-server-929e102c/health
```

---

## Deployment Instructions

### Deploy to Supabase Edge Functions:

1. **Install Supabase CLI:**
   ```bash
   npm install -g supabase
   ```

2. **Login to Supabase:**
   ```bash
   supabase login
   ```

3. **Link to your project:**
   ```bash
   supabase link --project-ref {your-project-id}
   ```

4. **Deploy the function:**
   ```bash
   supabase functions deploy make-server-929e102c --no-verify-jwt
   ```

5. **Set environment variables (if needed):**
   ```bash
   supabase secrets set GOOGLE_SHEETS_CREDENTIALS="..."
   ```

---

## Security Notes

⚠️ **Important for Production:**

1. **Password Hashing:** The current implementation stores passwords in plain text for demo purposes. In production, use bcrypt or similar:
   ```typescript
   import * as bcrypt from "https://deno.land/x/bcrypt/mod.ts";
   const hashedPassword = await bcrypt.hash(password);
   ```

2. **Database:** Replace the in-memory `users` array with a real database (Supabase Postgres, etc.)

3. **JWT Tokens:** Implement proper JWT token generation and verification with expiration

4. **Environment Variables:** Store sensitive data in environment variables

5. **Rate Limiting:** Add rate limiting to prevent brute force attacks

6. **CORS:** Restrict CORS origins to your domain only

---

## File Location

This backend server code is located at:
```
/src/imports/pasted_text/auth-server.ts
```

To replace the current Google Drive API server, update your Supabase Edge Function with this code.

---

## Next Steps

1. ✅ Deploy this server to Supabase Edge Functions
2. ✅ Test login with admin credentials
3. ⚠️ Implement proper password hashing
4. ⚠️ Connect to a real database
5. ⚠️ Add proper JWT token validation
6. ⚠️ Implement email verification for signups

---

## Support

For any issues or questions, contact the Bahujan Scholars technical team.