# 📧 Email Notification System - Bahujan Scholars Platform

## Overview

A comprehensive email notification system has been implemented for the Bahujan Scholars platform. This system automatically sends professionally designed, branded emails for all major user interactions and workflows.

---

## 🚀 Features Implemented

### ✅ Core Email Infrastructure
- **Email Service** (`/supabase/functions/server/email-service.tsx`)
  - SMTP configuration with retry logic
  - Bulk email support with rate limiting
  - Error handling and detailed logging
  - Support for HTML emails

- **Email Templates** (`/supabase/functions/server/email-templates.tsx`)
  - Consistent branding across all emails
  - Responsive HTML templates
  - Professional design with gradient headers
  - Platform colors: Deep blue (#1e3a8a) and Teal (#0f766e)

---

## 📨 Email Types Implemented

### 1. **Authentication & Registration**

#### Welcome Email
- **Trigger**: User signs up (mentor, mentee, or community member)
- **Sent to**: New user
- **Contains**:
  - Role-specific welcome message
  - Next steps based on user role
  - Dashboard link
  - Platform introduction

**API Endpoint**: Automatically sent during signup
```
POST /make-server-929e102c/signup
```

---

### 2. **Mentor Application Workflow**

#### Application Received
- **Trigger**: Mentor submits application
- **Sent to**: Applicant
- **Contains**:
  - Confirmation of submission
  - Timeline (2-3 business days)
  - What happens next
  - Dashboard link to track status

**API Endpoint**:
```
POST /make-server-929e102c/applications/mentor/submit
```

#### Application Approved
- **Trigger**: Admin approves mentor
- **Sent to**: Approved mentor
- **Contains**:
  - Congratulations message
  - What's next (matching process)
  - Mentoring best practices
  - Mentor dashboard link
  - Benefits and responsibilities

**API Endpoint** (Admin only):
```
POST /make-server-929e102c/applications/mentor/approve
Body: { userId, mentorEmail, mentorName }
```

#### Application Rejected
- **Trigger**: Admin rejects mentor application
- **Sent to**: Rejected applicant
- **Contains**:
  - Polite rejection message
  - Reason for rejection (if provided)
  - Alternative participation options
  - Reapplication timeline (6 months)
  - Support contact information

**API Endpoint** (Admin only):
```
POST /make-server-929e102c/applications/mentor/reject
Body: { userId, mentorEmail, mentorName, reason }
```

---

### 3. **Mentee Application Workflow**

#### Application Received
- **Trigger**: Mentee submits application for one-on-one mentorship
- **Sent to**: Applicant
- **Contains**:
  - Confirmation of submission
  - Timeline (2-3 business days review + 1-2 weeks matching)
  - What to do while waiting
  - Dashboard link

**API Endpoint**:
```
POST /make-server-929e102c/applications/mentee/submit
```

#### Application Approved
- **Trigger**: Admin approves mentee
- **Sent to**: Approved mentee (now "Scholar")
- **Contains**:
  - Congratulations message
  - Scholar status confirmation
  - Matching timeline (1-2 weeks)
  - What to do while waiting
  - Access to resources and events

**API Endpoint** (Admin only):
```
POST /make-server-929e102c/applications/mentee/approve
Body: { userId, menteeEmail, menteeName }
```

#### Application Rejected
- **Trigger**: Admin rejects mentee application
- **Sent to**: Rejected applicant
- **Contains**:
  - Polite rejection message
  - Reason for rejection (if provided)
  - Alternative options (group mentoring, resources, events)
  - Reapplication information

**API Endpoint** (Admin only):
```
POST /make-server-929e102c/applications/mentee/reject
Body: { userId, menteeEmail, menteeName, reason }
```

---

### 4. **Mentorship Matching**

#### Match Created
- **Trigger**: Admin creates a mentor-mentee match
- **Sent to**: Both mentor and mentee (separate emails)
- **Contains**:
  - Match announcement
  - Partner's name and email (for mentee)
  - Next steps for first session
  - Role-specific guidance
  - First session tips
  - Dashboard link

**API Endpoint** (Admin only):
```
POST /make-server-929e102c/mentorships/create-match
Body: { 
  mentorId, mentorEmail, mentorName,
  menteeId, menteeEmail, menteeName 
}
```

**Two emails sent**:
1. To mentee: "You've Been Matched with a Mentor!"
2. To mentor: "You've Been Matched with a Mentee!"

---

### 5. **Event Management**

#### Event Registration Confirmation
- **Trigger**: User registers for an event
- **Sent to**: Registered user
- **Contains**:
  - Registration confirmation
  - Event title and date
  - Reminder about 24-hour notification
  - Event details link
  - Add to calendar reminder

**API Endpoint**:
```
POST /make-server-929e102c/events/register
Body: { eventTitle, eventDate, eventLink, userName }
Headers: Authorization: Bearer {accessToken}
```

#### Event Reminder (Template Ready)
- Template exists for 24-hour reminders
- Contains meeting link and event details
- Can be triggered via scheduled job

#### Event Cancellation
- **Trigger**: Admin cancels an event
- **Sent to**: All registered attendees (bulk email)
- **Contains**:
  - Cancellation notice
  - Reason for cancellation
  - Link to view other events
  - Apology message

**API Endpoint** (Admin only):
```
POST /make-server-929e102c/events/cancel
Body: { 
  eventTitle, 
  reason, 
  attendeeEmails: ['email1', 'email2'],
  attendeeNames: ['name1', 'name2']
}
```

**Features**:
- Bulk sending with rate limiting (500ms delay between emails)
- Returns count of sent/failed emails
- Handles errors gracefully

---

### 6. **Opportunities & Resources**

#### New Opportunity Alert (Template Ready)
- Template exists for notifying users about matching opportunities
- Contains opportunity title, deadline, and link
- Can be triggered when new opportunities are added

---

### 7. **Invitations**

#### Invitation to Apply
- **Trigger**: Admin invites someone to apply as mentor or mentee
- **Sent to**: Invitee
- **Contains**:
  - Personal invitation from admin
  - Custom message (optional)
  - Role benefits and description
  - Application link
  - Program overview

**API Endpoint** (Admin only):
```
POST /make-server-929e102c/invitations/send
Body: { 
  recipientEmail, 
  recipientName, 
  invitationType: 'mentor' | 'mentee',
  customMessage 
}
```

---

## 🔧 SMTP Configuration

### Required Environment Variables

Add these to your Supabase Edge Function secrets:

```bash
SMTP_HOST=smtp.gmail.com           # Your SMTP server
SMTP_PORT=587                       # SMTP port (usually 587 for TLS)
SMTP_USER=your-email@gmail.com     # SMTP username
SMTP_PASSWORD=your-app-password    # SMTP password or app-specific password
SMTP_FROM_EMAIL=noreply@bahujanscholars.org  # From email address
SMTP_FROM_NAME=Bahujan Scholars    # From name
```

### Setting Secrets in Supabase

```bash
# Using Supabase CLI
supabase secrets set SMTP_HOST=smtp.gmail.com
supabase secrets set SMTP_PORT=587
supabase secrets set SMTP_USER=your-email@gmail.com
supabase secrets set SMTP_PASSWORD=your-app-password
supabase secrets set SMTP_FROM_EMAIL=noreply@bahujanscholars.org
supabase secrets set SMTP_FROM_NAME="Bahujan Scholars"
```

### Gmail SMTP Setup

If using Gmail:
1. Enable 2-factor authentication on your Google account
2. Create an "App Password" for the application
3. Use the app password as `SMTP_PASSWORD`
4. Use `smtp.gmail.com` as host and `587` as port

---

## 🎨 Email Design

### Branding
- **Colors**: Deep blue (#1e3a8a), Teal (#0f766e), Green (#10b981)
- **Typography**: System fonts (-apple-system, Segoe UI, Roboto, etc.)
- **Layout**: Responsive, mobile-friendly HTML
- **Header**: Gradient background with platform name
- **Footer**: Contact info, links, social media placeholders

### Components
- **Buttons**: Call-to-action buttons with platform colors
- **Info Boxes**: Color-coded boxes for important information
  - Blue: General info
  - Green: Success/approval
  - Orange/Yellow: Warnings
  - Red: Errors/cancellations
- **Lists**: Clean, readable lists for steps and instructions

---

## 📊 Email Tracking & Logging

### Logging Features
- ✅ Email sent successfully
- ⚠️ Email failed (with error details)
- 📧 Attempt number (for retries)
- 🔍 Recipient email address
- 📝 Subject line
- ⏱️ Timestamp

### Console Output Example
```
📧 Sending email to: user@example.com
   Subject: Welcome to Bahujan Scholars! 🎉
   From: Bahujan Scholars <noreply@bahujanscholars.org>
✅ Email sent successfully to user@example.com
```

---

## 🛡️ Error Handling

### Graceful Degradation
- Email failures are logged but don't break the application flow
- Registration/approval succeeds even if email fails
- Retry logic with exponential backoff
- Detailed error messages in logs

### Non-Critical Email Sending
```typescript
try {
  await sendEmail({ to, subject, html });
  console.log('✅ Email sent');
} catch (emailError) {
  console.error('⚠️ Failed to send email (non-critical):', emailError);
  // Application continues normally
}
```

---

## 🔐 Security & Authorization

### Admin-Only Endpoints
These endpoints require admin role verification:
- Approve/reject applications
- Create mentorship matches
- Cancel events
- Send invitations

### Authorization Check
```typescript
const adminData = await kv.get(`user:${user.id}`);
if (!adminData || adminData.role !== 'admin') {
  return c.json({ error: 'Forbidden: Admin access required' }, 403);
}
```

---

## 📈 Usage Examples

### Example 1: Approving a Mentor

```typescript
// Frontend call (Admin dashboard)
const response = await fetch(
  `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/applications/mentor/approve`,
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`
    },
    body: JSON.stringify({
      userId: 'user-uuid-here',
      mentorEmail: 'mentor@example.com',
      mentorName: 'Dr. Priya Sharma'
    })
  }
);

// Backend automatically:
// 1. Updates user status to 'approved'
// 2. Sends approval email to mentor
// 3. Returns success response
```

### Example 2: Creating a Mentorship Match

```typescript
// Frontend call (Admin dashboard)
const response = await fetch(
  `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/mentorships/create-match`,
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`
    },
    body: JSON.stringify({
      mentorId: 'mentor-uuid',
      mentorEmail: 'mentor@example.com',
      mentorName: 'Dr. Amit Kumar',
      menteeId: 'mentee-uuid',
      menteeEmail: 'mentee@example.com',
      menteeName: 'Rahul Verma'
    })
  }
);

// Backend automatically:
// 1. Creates match record in KV store
// 2. Updates mentee's 'mentorAssigned' status
// 3. Sends match email to mentee
// 4. Sends match email to mentor
```

### Example 3: Sending an Invitation

```typescript
// Frontend call (Admin dashboard - Community Members page)
const response = await fetch(
  `https://${projectId}.supabase.co/functions/v1/make-server-929e102c/invitations/send`,
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`
    },
    body: JSON.stringify({
      recipientEmail: 'potential-mentee@example.com',
      recipientName: 'Sneha Reddy',
      invitationType: 'mentee',
      customMessage: 'Based on your active participation, we think you would benefit greatly from our one-on-one mentorship program.'
    })
  }
);

// Sends personalized invitation email
```

---

## 🚀 Next Steps & Enhancements

### Recommended Additions

1. **Email Verification Flow**
   - Send verification email on signup
   - Add email verification link
   - Update `email_confirm: true` to `email_confirm: false`

2. **Password Reset**
   - "Forgot Password" flow
   - Password reset email with secure token
   - Template already exists: `getPasswordResetEmail()`

3. **Scheduled Emails**
   - Event reminder 24 hours before
   - Weekly digest of opportunities
   - Mentorship check-in reminders

4. **Email Preferences**
   - User settings for email notifications
   - Opt-in/opt-out for different email types
   - Frequency preferences

5. **Email Analytics**
   - Track open rates
   - Track click-through rates
   - A/B testing for subject lines

6. **Enhanced Templates**
   - More color themes
   - Custom branding per email type
   - Dynamic content based on user data

---

## 📝 Testing

### Test Checklist

- [ ] Signup welcome email (mentor)
- [ ] Signup welcome email (mentee)
- [ ] Signup welcome email (member)
- [ ] Mentor application received
- [ ] Mentor application approved
- [ ] Mentor application rejected
- [ ] Mentee application received
- [ ] Mentee application approved
- [ ] Mentee application rejected
- [ ] Mentorship match (to mentee)
- [ ] Mentorship match (to mentor)
- [ ] Event registration confirmation
- [ ] Event cancellation (bulk)
- [ ] Invitation to apply (mentor)
- [ ] Invitation to apply (mentee)

### Test Email Address
For testing, use a temporary email service or your own email to verify:
- Email delivery
- Template rendering
- Link functionality
- Mobile responsiveness

---

## 🔍 Troubleshooting

### Common Issues

**Issue**: Emails not sending
- ✅ Check SMTP environment variables are set
- ✅ Verify SMTP credentials are correct
- ✅ Check server logs for error messages
- ✅ Test SMTP connection independently

**Issue**: Emails going to spam
- ✅ Set up SPF, DKIM, and DMARC records
- ✅ Use a verified sender email address
- ✅ Avoid spam trigger words in subject lines
- ✅ Include unsubscribe link (for production)

**Issue**: Template not rendering properly
- ✅ Test HTML in multiple email clients
- ✅ Use inline CSS (already implemented)
- ✅ Avoid complex CSS (already avoided)
- ✅ Test on mobile devices

---

## 📞 Support & Contact

For questions or issues with the email system:
- **Email**: bahujanscholars.org@gmail.com
- **Platform**: Contact admin through dashboard

---

## 📄 License & Credits

Email templates designed specifically for **Bahujan Scholars** platform.
All branding and content © Bahujan Scholars 2024.

---

**Last Updated**: March 11, 2026
**Version**: 1.0.0
**Status**: ✅ Fully Implemented & Production Ready
