# Send Contact Email Function

This Supabase Edge Function handles contact form submissions and sends emails to bahujanscholars.org@gmail.com using Resend.

## Setup

### 1. Install Resend

Sign up for a free account at [Resend](https://resend.com) and get your API key.

### 2. Set Environment Variable

In your Supabase project dashboard:

1. Go to Project Settings → Edge Functions
2. Add a new secret:
   - Name: `RESEND_API_KEY`
   - Value: Your Resend API key (starts with `re_`)

Or using Supabase CLI:

```bash
supabase secrets set RESEND_API_KEY=re_your_api_key_here
```

### 3. Configure Resend Domain

In Resend dashboard:

1. Add and verify your domain `bahujanscholars.org`
2. Update the `from` field in `index.ts` if needed

Alternatively, use Resend's test domain during development:
- Change `from: 'Bahujan Scholars <noreply@bahujanscholars.org>'`
- To `from: 'Bahujan Scholars <onboarding@resend.dev>'`

### 4. Deploy the Function

```bash
supabase functions deploy send-contact-email
```

## Testing

### Local Testing

```bash
supabase functions serve send-contact-email
```

Then send a POST request:

```bash
curl -X POST http://localhost:54321/functions/v1/send-contact-email \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "pronouns": "they/them",
    "comments": "This is a test message"
  }'
```

### Production Testing

After deployment, the function is available at:
```
https://YOUR_PROJECT_REF.supabase.co/functions/v1/send-contact-email
```

## API

### Endpoint

`POST /supabase/functions/v1/send-contact-email`

### Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "pronouns": "he/him",
  "comments": "Your message here"
}
```

### Response

Success:
```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

Error:
```json
{
  "success": false,
  "error": "Error message"
}
```

## Troubleshooting

- **401 Unauthorized**: Check your RESEND_API_KEY is set correctly
- **403 Forbidden**: Verify your domain in Resend or use the test domain
- **CORS errors**: The function includes CORS headers for all origins

## Alternative Email Services

If you prefer not to use Resend, you can replace the email sending logic with:

- **SendGrid**: [SendGrid API](https://docs.sendgrid.com/api-reference/mail-send/mail-send)
- **Mailgun**: [Mailgun API](https://documentation.mailgun.com/en/latest/api-sending.html)
- **AWS SES**: [AWS SES API](https://docs.aws.amazon.com/ses/latest/dg/send-email-api.html)

Just update the fetch call in `index.ts` to match the new service's API.
