// COPY THIS ENTIRE FILE AND PASTE IT IN SUPABASE DASHBOARD
// This is the complete updated make-server function with contact form support

import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as bcrypt from "https://deno.land/x/bcrypt@v0.4.1/mod.ts";

const app = new Hono();

// Supabase client
const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Configure CORS
app.use("/*", cors({
  origin: "*",
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization"],
  exposeHeaders: ["Content-Length"],
  maxAge: 600,
  credentials: false,
}));

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

// Generate JWT token
function generateToken(userId: string): string {
  const payload = {
    userId,
    iat: Date.now(),
    exp: Date.now() + (7 * 24 * 60 * 60 * 1000) // 7 days
  };
  return btoa(JSON.stringify(payload));
}

// Verify JWT token
async function verifyToken(token: string): Promise<string | null> {
  try {
    const payload = JSON.parse(atob(token));
    if (payload.exp < Date.now()) {
      return null; // Token expired
    }
    return payload.userId;
  } catch {
    return null;
  }
}

// Send email notification using Resend
async function sendEmail(to: string, subject: string, html: string) {
  const resendApiKey = Deno.env.get('RESEND_API_KEY');

  if (!resendApiKey) {
    console.log(`📧 Email to ${to}: ${subject}`);
    console.log(html);
    console.warn('⚠️ RESEND_API_KEY not set - email not sent');
    return;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Bahujan Scholars <onboarding@resend.dev>',
        to: [to],
        subject: subject,
        html: html,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('❌ Resend API error:', error);
      throw new Error(`Failed to send email: ${error}`);
    }

    const result = await response.json();
    console.log('✅ Email sent successfully:', result);
  } catch (error) {
    console.error('❌ Error sending email:', error);
    throw error;
  }
}

// ============================================================================
// CONTACT FORM ENDPOINT
// ============================================================================

// Submit contact form
app.post("/make-server-929e102c/contact", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, pronouns, comments } = body;

    console.log('📬 Contact form submission:', { name, email });

    // Validation
    if (!name || !email || !comments) {
      return c.json({ success: false, error: 'Name, email, and message are required' }, 400);
    }

    // Create email content
    const emailSubject = `Contact Form Submission from ${name}`;
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #047857; border-bottom: 2px solid #047857; padding-bottom: 10px;">
          New Contact Form Submission
        </h2>

        <div style="margin: 20px 0;">
          <p style="margin: 10px 0;"><strong>Name:</strong> ${name}</p>
          <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          ${pronouns ? `<p style="margin: 10px 0;"><strong>Pronouns:</strong> ${pronouns}</p>` : ''}
        </div>

        <div style="margin: 20px 0; padding: 15px; background-color: #f3f4f6; border-radius: 8px;">
          <p style="margin: 0 0 10px 0;"><strong>Message:</strong></p>
          <p style="margin: 0; white-space: pre-wrap;">${comments}</p>
        </div>

        <div style="margin: 20px 0; padding: 10px; background-color: #ecfdf5; border-left: 4px solid #047857; font-size: 12px; color: #065f46;">
          <p style="margin: 0;"><strong>Submitted:</strong> ${new Date().toLocaleString('en-US', {
            dateStyle: 'long',
            timeStyle: 'short'
          })}</p>
        </div>

        <div style="margin: 20px 0; padding: 15px; background-color: #eff6ff; border-radius: 8px; font-size: 12px;">
          <p style="margin: 0; color: #1e40af;">
            <strong>Reply to this inquiry:</strong> Send your response directly to
            <a href="mailto:${email}" style="color: #2563eb;">${email}</a>
          </p>
        </div>
      </div>
    `;

    // Send email to Bahujan Scholars
    await sendEmail('bahujanscholars.org@gmail.com', emailSubject, emailHtml);

    console.log('✅ Contact form email sent successfully');

    return c.json({
      success: true,
      message: 'Message sent successfully'
    });

  } catch (error) {
    console.error('❌ Contact form error:', error);
    return c.json({
      success: false,
      error: 'Failed to send message. Please try again later.'
    }, 500);
  }
});

// Health check
app.get("/make-server-929e102c/health", (c) => {
  return c.json({
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

// Export for Deno
Deno.serve(app.fetch);
