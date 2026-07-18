
import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { createClient } from 'npm:@supabase/supabase-js@2';
import bcrypt from "npm:bcryptjs@2.4.3";

const app = new Hono();
const FUNCTION_PREFIX = "/make-server-929e102c";
const routes = (path: string) => [path, `${FUNCTION_PREFIX}${path}`];

const DEFAULT_PLATFORM_SETTINGS = {
  mentorCanViewAllMentees: true,
  menteeCanSearchMentors: false,
  memberDirectoryPublic: false,
  autoApproveMentors: false,
  autoApproveMentees: false,
  platformName: 'Bahujan Scholars',
  supportEmail: 'support@bahujanscholars.org',
  maxMenteesPerMentor: 5,
  sessionDuration: 60,
  emailNotifications: true,
  mentorApprovalNotify: true,
  menteeApprovalNotify: true,
  newUserNotify: true,
};

// Supabase client
const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Configure CORS
app.use("/*", cors({
  origin: "*",
  allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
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
  const configuredFromEmail = Deno.env.get('MAIL_FROM_EMAIL') || Deno.env.get('SMTP_FROM_EMAIL') || '';
  const configuredFromName = Deno.env.get('MAIL_FROM_NAME') || Deno.env.get('SMTP_FROM_NAME') || 'Bahujan Scholars';
  const fromAddress = configuredFromEmail
    ? `${configuredFromName} <${configuredFromEmail}>`
    : 'Bahujan Scholars <onboarding@resend.dev>';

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
        from: fromAddress,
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

function profileRecord(value: any): Record<string, any> {
  if (Array.isArray(value)) return value[0] || {};
  if (value && typeof value === 'object') return value;
  return {};
}

async function getPlatformSettings() {
  try {
    const { data, error } = await supabase
      .from('platform_settings')
      .select('settings')
      .eq('id', 'default')
      .maybeSingle();

    if (error) {
      console.warn('⚠️ Failed to read platform settings, using defaults:', error.message);
      return DEFAULT_PLATFORM_SETTINGS;
    }

    return { ...DEFAULT_PLATFORM_SETTINGS, ...(data?.settings || {}) };
  } catch (err) {
    console.warn('⚠️ Platform settings unavailable, using defaults:', err);
    return DEFAULT_PLATFORM_SETTINGS;
  }
}

async function getRequesterUser(authHeader?: string): Promise<{ id: string; role: string } | null> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;

  const token = authHeader.substring(7);
  let userId = await verifyToken(token);

  if (!userId) {
    const { data: authData, error: authError } = await supabase.auth.getUser(token);
    if (!authError && authData?.user?.id) {
      userId = authData.user.id;
    }
  }

  if (!userId) return null;

  const { data: user, error } = await supabase
    .from('users')
    .select('id, role')
    .eq('id', userId)
    .maybeSingle();

  if (error || !user) return null;

  return {
    id: user.id,
    role: String(user.role || '').toLowerCase(),
  };
}

async function syncDirectoryForUser(userId: string): Promise<{ synced: boolean; action: 'upserted' | 'deleted' | 'skipped'; reason?: string }> {
  const { data: userWithProfiles, error: userError } = await supabase
    .from('users')
    .select(`
      id,
      email,
      name,
      first_name,
      last_name,
      role,
      is_active,
      mentor_application_status,
      mentee_application_status,
      mentor_profiles (*),
      mentee_profiles (*),
      member_profiles (*)
    `)
    .eq('id', userId)
    .maybeSingle();

  if (userError) throw userError;

  if (!userWithProfiles) {
    // If user no longer exists, clear stale directory entry.
    await supabase.from('directory_members').delete().eq('user_id', userId);
    return { synced: true, action: 'deleted', reason: 'user_missing' };
  }

  const role = String(userWithProfiles.role || '').toLowerCase();
  const isActive = userWithProfiles.is_active !== false;
  const mentorApproved = String(userWithProfiles.mentor_application_status || '').toLowerCase() === 'approved';
  const menteeApproved = String(userWithProfiles.mentee_application_status || '').toLowerCase() === 'approved';

  const shouldInclude =
    isActive &&
    role !== 'admin' &&
    (
      role === 'member' ||
      (role === 'mentor' && mentorApproved) ||
      (role === 'mentee' && menteeApproved)
    );

  if (!shouldInclude) {
    await supabase.from('directory_members').delete().eq('user_id', userId);
    return { synced: true, action: 'deleted', reason: 'not_eligible' };
  }

  const mentor = profileRecord(userWithProfiles.mentor_profiles);
  const mentee = profileRecord(userWithProfiles.mentee_profiles);
  const member = profileRecord(userWithProfiles.member_profiles);

  const firstName = String(userWithProfiles.first_name || '').trim() || String(userWithProfiles.name || '').trim().split(/\s+/)[0] || 'Member';
  const lastName = String(userWithProfiles.last_name || '').trim() || String(userWithProfiles.name || '').trim().split(/\s+/).slice(1).join(' ') || role;

  let areaOfWork = 'Community Member';
  let currentRole = 'Community Member';
  let organization = '';
  let comment = '';

  if (role === 'mentor') {
    areaOfWork = String(mentor.occupation || mentor.subject_of_degree || mentor.education_level || 'Mentorship');
    currentRole = String(mentor.occupation || 'Mentor');
    organization = String(mentor.institution || '');
    comment = String(mentor.motivation || 'Approved mentor');
  } else if (role === 'mentee') {
    areaOfWork = String(mentee.area_of_study || mentee.discipline || mentee.area_of_expertise || 'Graduate Studies');
    currentRole = String(mentee.current_position || 'Scholar');
    organization = String(mentee.institution || mentee.professional_institution || '');
    comment = String(mentee.career_goals || mentee.mentorship_needs || 'Approved scholar');
  } else if (role === 'member') {
    areaOfWork = String(member.professional_area || member.subject_area || member.research_area || 'Community Member');
    currentRole = String(member.professional_position || member.current_status || 'Community Member');
    organization = String(member.associated_institution || member.institution_name || '');
    comment = String(member.research_area || 'Community directory member');
  }

  const { data: existingDirectory } = await supabase
    .from('directory_members')
    .select('id,is_visible')
    .eq('user_id', userId)
    .maybeSingle();

  const directoryPayload = {
    user_id: userId,
    first_name: firstName,
    last_name: lastName,
    email: String(userWithProfiles.email || '').toLowerCase(),
    area_of_work: areaOfWork,
    current_role: currentRole,
    organization,
    comment,
    member_role: role,
    is_visible: existingDirectory?.is_visible ?? true,
  };

  const { error: upsertError } = await supabase
    .from('directory_members')
    .upsert(directoryPayload, { onConflict: 'user_id' });

  if (upsertError) throw upsertError;

  return { synced: true, action: 'upserted' };
}

async function syncDirectoryForAllUsers() {
  const { data: users, error } = await supabase
    .from('users')
    .select('id');

  if (error) throw error;

  const results = {
    processed: 0,
    upserted: 0,
    deleted: 0,
    skipped: 0,
    errors: [] as string[],
  };

  for (const user of users || []) {
    results.processed += 1;
    try {
      const outcome = await syncDirectoryForUser(user.id);
      if (outcome.action === 'upserted') results.upserted += 1;
      else if (outcome.action === 'deleted') results.deleted += 1;
      else results.skipped += 1;
    } catch (syncErr) {
      results.errors.push(`${user.id}: ${syncErr instanceof Error ? syncErr.message : String(syncErr)}`);
    }
  }

  return results;
}

// ============================================================================
// AUTHENTICATION ENDPOINTS
// ============================================================================

// Health check
app.on("GET", routes("/health"), (c) => {
  return c.json({ 
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

// Check email availability
app.on("POST", routes("/check-email"), async (c) => {
  try {
    const body = await c.req.json();
    const normalizedEmail = body?.email?.trim().toLowerCase();

    if (!normalizedEmail) {
      return c.json({
        available: false,
        message: 'Email is required'
      }, 400);
    }

    const { data: existingUser, error: usersError } = await supabase
      .from('users')
      .select('id')
      .eq('email', normalizedEmail)
      .limit(1)
      .maybeSingle();

    if (usersError) {
      throw usersError;
    }

    if (existingUser) {
      return c.json({
        available: false,
        message: 'This email is already registered. Please use a different email or login.'
      });
    }

    const { data: authUsers, error: authError } = await supabase.auth.admin.listUsers({
      page: 1,
      perPage: 1000,
    });

    if (authError) {
      throw authError;
    }

    const authEmailExists = authUsers.users.some((user) =>
      user.email?.trim().toLowerCase() === normalizedEmail
    );

    if (authEmailExists) {
      return c.json({
        available: false,
        message: 'This email is already registered. Please use a different email or login.'
      });
    }

    return c.json({
      available: true,
      message: 'Email is available'
    });
  } catch (error) {
    console.error('Check email error:', error);
    return c.json({
      available: false,
      message: 'Could not verify email availability'
    }, 500);
  }
});

// Signup endpoint
app.on("POST", routes("/signup"), async (c) => {
  try {
    const body = await c.req.json();
    const { 
      email, 
      password, 
      firstName,
      lastName,
      role = 'member',
      // Mentor-specific fields
      educationLevel,
      subjectOfDegree,
      occupation,
      institution,
      hasInternationalExperience,
      internationalExperienceDetails,
      motivation,
      suggestedMentors,
      // Mentee-specific fields
      discipline,
      areaOfStudy,
      careerGoals,
      mentorshipNeeds,
      location,
      documents
    } = body;

    console.log('📝 Signup attempt:', { email, role });

    // Validation
    if (!email || !password) {
      return c.json({ success: false, error: 'Email and password are required' }, 400);
    }

    if (!firstName || !lastName) {
      return c.json({ success: false, error: 'First name and last name are required' }, 400);
    }

    // Check if user already exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('id, email')
      .eq('email', email.toLowerCase())
      .single();

    if (existingUser) {
      return c.json({ success: false, error: 'User with this email already exists' }, 409);
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    const platformSettings = await getPlatformSettings();
    const autoApproveMentors = Boolean(platformSettings.autoApproveMentors);
    const autoApproveMentees = Boolean(platformSettings.autoApproveMentees);

    // Determine application status based on role and live admin settings
    const menteeStatus = role === 'mentee' ? (autoApproveMentees ? 'approved' : 'pending') : 'none';
    const mentorStatus = role === 'mentor' ? (autoApproveMentors ? 'approved' : 'pending') : 'none';
    const profileComplete =
      role === 'member' ||
      (role === 'mentor' && autoApproveMentors) ||
      (role === 'mentee' && autoApproveMentees);

    // Create user
    const { data: newUser, error: userError } = await supabase
      .from('users')
      .insert({
        email: email.toLowerCase(),
        password_hash: passwordHash,
        name: `${firstName} ${lastName}`,
        first_name: firstName,
        last_name: lastName,
        role: role,
        profile_complete: profileComplete,
        mentee_application_status: menteeStatus,
        mentor_application_status: mentorStatus,
      })
      .select()
      .single();
    if (role === 'mentor') {
      const { error: mentorError } = await supabase
        .from('mentor_profiles')
        .insert({
          user_id: newUser.id,
          education_level: educationLevel,
          subject_of_degree: subjectOfDegree,
          occupation: occupation,
          institution: institution,
          has_international_experience: hasInternationalExperience,
          international_experience_details: internationalExperienceDetails || '',
          motivation: motivation,
          suggested_mentors: suggestedMentors || '',
          location: location || ''
        });

      if (mentorError) {
        console.error('❌ Mentor profile creation error:', mentorError);
      }

      if (autoApproveMentors) {
        await supabase
          .from('mentor_profiles')
          .update({ approved_date: new Date().toISOString() })
          .eq('user_id', newUser.id);
      }

      // Admin notifications follow live settings
      if (platformSettings.emailNotifications && platformSettings.mentorApprovalNotify) {
        try {
          await sendEmail(
            platformSettings.supportEmail || 'admin@bahujanscholars.org',
            'New Mentor Application',
            `<p>New mentor application from ${firstName} ${lastName} (${email})</p>`
          );
        } catch (emailError) {
          console.warn('⚠️ Mentor admin notification failed (non-blocking):', emailError);
        }
      }
    }

    // Create mentee profile if mentee
    if (role === 'mentee') {
      const { error: menteeError } = await supabase
        .from('mentee_profiles')
        .insert({
          user_id: newUser.id,
          education_level: educationLevel || '',
          discipline: discipline || '',
          area_of_study: areaOfStudy || '',
          institution: institution || '',
          career_goals: careerGoals || '',
          mentorship_needs: mentorshipNeeds || '',
          motivation: motivation || '',
          location: location || '',
          documents: documents || []
        });

      if (menteeError) {
        console.error('❌ Mentee profile creation error:', menteeError);
      }

      if (autoApproveMentees) {
        await supabase
          .from('mentee_profiles')
          .update({ approved_date: new Date().toISOString() })
          .eq('user_id', newUser.id);
      }

      // Admin notifications follow live settings
      if (platformSettings.emailNotifications && platformSettings.menteeApprovalNotify) {
        try {
          await sendEmail(
            platformSettings.supportEmail || 'admin@bahujanscholars.org',
            'New Mentee Application',
            `<p>New mentee application from ${firstName} ${lastName} (${email})</p>`
          );
        } catch (emailError) {
          console.warn('⚠️ Mentee admin notification failed (non-blocking):', emailError);
        }
      }
    }

    // Create directory entry for approved members
    if (role === 'member') {
      const directoryInsert = await supabase
        .from('directory_members')
        .insert({
          user_id: newUser.id,
          first_name: firstName,
          last_name: lastName,
          email: email.toLowerCase(),
          area_of_work: 'Community Member',
          current_role: 'Community Member',  // PostgreSQL will handle quoted column names automatically
          organization: 'Bahujan Scholars',
          comment: '',
          member_role: 'member',
          is_visible: true
        });

      if (platformSettings.emailNotifications && platformSettings.newUserNotify) {
        try {
          await sendEmail(
            platformSettings.supportEmail || 'admin@bahujanscholars.org',
            'New Community Member Signup',
            `<p>New community member signup from ${firstName} ${lastName} (${email})</p>`
          );
        } catch (emailError) {
          console.warn('⚠️ New member admin notification failed (non-blocking):', emailError);
        }
      }
    }

    // Keep directory in sync for all roles, especially when auto-approval is enabled
    try {
      await syncDirectoryForUser(newUser.id);
    } catch (syncErr) {
      console.warn('⚠️ Directory sync after signup failed (non-blocking):', syncErr);
    }

    // Generate token
    const token = generateToken(newUser.id);

    // Save session
    await supabase
      .from('user_sessions')
      .insert({
        user_id: newUser.id,
        token: token,
        expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      });

    // Return user without password
    const { password_hash, ...userWithoutPassword } = newUser;

    console.log('✅ Signup successful:', { email, role });

    return c.json({
      success: true,
      user: userWithoutPassword,
      access_token: token,
      message: 'Signup successful'
    });

  } catch (error) {
    console.error('❌ Signup error:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'An error occurred during signup' 
    }, 500);
  }
});

// Login endpoint
app.on("POST", routes("/login"), async (c) => {
  try {
    const body = await c.req.json();
    const { email, password } = body;

    console.log('🔐 Login attempt:', { email });

    if (!email || !password) {
      return c.json({ success: false, error: 'Email and password are required' }, 400);
    }

    // Find user
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email.toLowerCase())
      .single();

    if (userError || !user) {
      return c.json({ success: false, error: 'Invalid email or password' }, 401);
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);

    if (!isValidPassword) {
      return c.json({ success: false, error: 'Invalid email or password' }, 401);
    }

    // Check if account is active
    if (!user.is_active) {
      return c.json({ success: false, error: 'Account is deactivated' }, 403);
    }

    // Generate token
    const token = generateToken(user.id);

    // Save session
    await supabase
      .from('user_sessions')
      .insert({
        user_id: user.id,
        token: token,
        expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      });

    // Update last login
    await supabase
      .from('users')
      .update({ last_login: new Date().toISOString() })
      .eq('id', user.id);

    // Return user without password
    const { password_hash, ...userWithoutPassword } = user;

    console.log('✅ Login successful:', { email });

    return c.json({
      success: true,
      user: userWithoutPassword,
      access_token: token,
      message: 'Login successful'
    });

  } catch (error) {
    console.error('❌ Login error:', error);
    return c.json({ 
      success: false, 
      error: 'An error occurred during login' 
    }, 500);
  }
});

// Verify token endpoint
app.on("GET", routes("/verify"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return c.json({ success: false, error: 'No token provided' }, 401);
    }

    const token = authHeader.substring(7);
    const userId = await verifyToken(token);

    if (!userId) {
      return c.json({ success: false, error: 'Invalid or expired token' }, 401);
    }

    // Check if session exists
    const { data: session } = await supabase
      .from('user_sessions')
      .select('*')
      .eq('token', token)
      .eq('user_id', userId)
      .single();

    if (!session) {
      return c.json({ success: false, error: 'Session not found' }, 401);
    }

    // Get user
    const { data: user } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (!user) {
      return c.json({ success: false, error: 'User not found' }, 404);
    }

    const { password_hash, ...userWithoutPassword } = user;

    return c.json({
      success: true,
      user: userWithoutPassword
    });

  } catch (error) {
    console.error('❌ Verify error:', error);
    return c.json({ success: false, error: 'Token verification failed' }, 500);
  }
});

// Sync signup metadata into profile tables after email confirmation/login
app.on("POST", routes("/auth/sync-signup-profile"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const token = authHeader.substring(7);
    const { data: authData, error: authError } = await supabase.auth.getUser(token);
    if (authError || !authData?.user) {
      return c.json({ success: false, error: 'Invalid auth token' }, 401);
    }

    const authUser = authData.user;
    const metadata = authUser.user_metadata || {};
    const profile = metadata.profile_data || metadata;

    const role = (metadata.role || profile.role || 'member') as 'mentor' | 'mentee' | 'member' | 'admin';
    const firstName = metadata.first_name || profile.firstName || profile.first_name || '';
    const lastName = metadata.last_name || profile.lastName || profile.last_name || '';
    const name = metadata.name || profile.name || `${firstName} ${lastName}`.trim();
    const email = (authUser.email || '').toLowerCase();

    const platformSettings = await getPlatformSettings();
    const autoApproveMentors = Boolean(platformSettings.autoApproveMentors);
    const autoApproveMentees = Boolean(platformSettings.autoApproveMentees);
    const menteeStatus = role === 'mentee' ? (autoApproveMentees ? 'approved' : 'pending') : 'none';
    const mentorStatus = role === 'mentor' ? (autoApproveMentors ? 'approved' : 'pending') : 'none';
    const profileComplete =
      role === 'member' ||
      (role === 'mentor' && autoApproveMentors) ||
      (role === 'mentee' && autoApproveMentees);

    const { error: userError } = await supabase
      .from('users')
      .upsert({
        id: authUser.id,
        email,
        name,
        first_name: firstName,
        last_name: lastName,
        role,
        profile_complete: profileComplete,
        mentee_application_status: menteeStatus,
        mentor_application_status: mentorStatus,
        email_verified: Boolean(authUser.email_confirmed_at),
        is_active: true,
      }, { onConflict: 'id' });

    if (userError) {
      console.error('❌ Error syncing users table:', userError);
      throw userError;
    }

    if (role === 'mentor') {
      await supabase
        .from('mentor_profiles')
        .upsert({
          user_id: authUser.id,
          education_level: profile.educationLevel || '',
          subject_of_degree: profile.subjectOfDegree || '',
          institution: profile.institution || '',
          occupation: profile.occupation || '',
          has_international_experience: profile.hasInternationalExperience === true ? 'yes' : profile.hasInternationalExperience === false ? 'no' : (profile.hasInternationalExperience || ''),
          international_experience_details: profile.internationalExperienceDetails || '',
          motivation: profile.motivation || '',
          suggested_mentors: profile.suggestedMentors || '',
          location: profile.country || profile.location || '',
          phone: profile.phone || '',
          country_code: profile.countryCode || '',
          country: profile.country || '',
          consent_accepted: Boolean(profile.acceptedPrivacy),
        }, { onConflict: 'user_id' });
    }

    if (role === 'mentee') {
      await supabase
        .from('mentee_profiles')
        .upsert({
          user_id: authUser.id,
          education_level: profile.educationLevel || '',
          discipline: profile.discipline || '',
          area_of_study: profile.areaOfStudy || profile.discipline || '',
          institution: profile.institution || '',
          career_goals: profile.careerGoals || profile.academicAspirations || '',
          mentorship_needs: profile.mentorshipNeeds || profile.supportNeeded || '',
          motivation: profile.motivation || profile.supportNeeded || '',
          location: profile.location || [profile.city, profile.country].filter(Boolean).join(', '),
          phone: profile.phone || '',
          country_code: profile.countryCode || '',
          city: profile.city || '',
          country: profile.country || '',
          current_position: profile.currentPosition || '',
          professional_institution: profile.professionalInstitution || '',
          area_of_expertise: profile.areaOfExpertise || '',
          confirmation_name: profile.confirmationName || '',
          consent_accepted: Boolean(profile.acceptedPrivacy),
          social_engagement: profile.socialEngagement || '',
          currently_pursuing: profile.currentlyPursuing || '',
          pursuing_degree_name: profile.pursuingDegreeName || '',
          pursuing_institution: profile.pursuingInstitution || '',
          mentor_interest: profile.mentorInterest || '',
          documents: profile.documents || [],
        }, { onConflict: 'user_id' });
    }

    if (role === 'member') {
      await supabase
        .from('member_profiles')
        .upsert({
          user_id: authUser.id,
          education_level: profile.educationLevel || '',
          institution_name: profile.institutionName || '',
          subject_area: profile.subjectArea || '',
          current_status: profile.currentStatus || '',
          other_status_text: profile.otherStatusText || '',
          student_degree_program: profile.studentDegreeProgram || '',
          student_college: profile.studentCollege || '',
          faculty_position: profile.facultyPosition || '',
          faculty_discipline: profile.facultyDiscipline || '',
          faculty_college: profile.facultyCollege || '',
          professional_position: profile.professionalPosition || '',
          professional_area: profile.professionalArea || '',
          associated_institution: profile.associatedInstitution || '',
          research_area: profile.researchArea || '',
          city: profile.city || '',
          country: profile.country || '',
          country_code: profile.countryCode || '',
          mobile: profile.mobile || profile.phone || '',
          consent_accepted: Boolean(profile.acceptedPrivacy),
          mentor_interest: profile.mentorInterest || '',
        }, { onConflict: 'user_id' });
    }

    const areaOfWork =
      role === 'mentor'
        ? (profile.subjectOfDegree || profile.occupation || 'Mentorship')
        : role === 'mentee'
          ? (profile.discipline || profile.areaOfStudy || 'Graduate Studies')
          : (profile.subjectArea || profile.professionalArea || profile.facultyDiscipline || 'Community Member');

    const currentRole =
      role === 'mentor'
        ? (profile.occupation || 'Mentor')
        : role === 'mentee'
          ? (profile.currentPosition || 'Mentee')
          : (profile.currentStatus || profile.professionalPosition || profile.facultyPosition || profile.studentDegreeProgram || 'Community Member');

    const organization =
      role === 'mentor'
        ? (profile.institution || 'Bahujan Scholars')
        : role === 'mentee'
          ? (profile.institution || 'Bahujan Scholars')
          : (profile.associatedInstitution || profile.institutionName || profile.studentCollege || profile.facultyCollege || 'Bahujan Scholars');

    await supabase
      .from('directory_members')
      .upsert({
        user_id: authUser.id,
        first_name: firstName || 'Member',
        last_name: lastName || 'Profile',
        email,
        area_of_work: areaOfWork,
        current_role: currentRole,
        organization,
        comment: profile.motivation || profile.supportNeeded || '',
        member_role: role === 'admin' ? 'member' : role,
        is_visible: role === 'member',
      }, { onConflict: 'user_id' });

    return c.json({ success: true, message: 'Signup profile synced successfully' });
  } catch (error) {
    console.error('❌ Error syncing signup profile:', error);
    return c.json({ success: false, error: 'Failed to sync signup profile' }, 500);
  }
});

// ============================================================================
// ADMIN ENDPOINTS
// ============================================================================

// Get pending mentors
app.on("GET", routes("/admin/pending-mentors"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { data: mentors, error } = await supabase
      .from('users')
      .select(`
        *,
        mentor_profiles (*)
      `)
      .eq('role', 'mentor')
      .eq('mentor_application_status', 'pending')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return c.json({ success: true, mentors });

  } catch (error) {
    console.error('❌ Error fetching pending mentors:', error);
    return c.json({ success: false, error: 'Failed to fetch pending mentors' }, 500);
  }
});

// Get pending mentees
app.on("GET", routes("/admin/pending-mentees"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { data: mentees, error } = await supabase
      .from('users')
      .select(`
        *,
        mentee_profiles (*)
      `)
      .eq('role', 'mentee')
      .eq('mentee_application_status', 'pending')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return c.json({ success: true, mentees });

  } catch (error) {
    console.error('❌ Error fetching pending mentees:', error);
    return c.json({ success: false, error: 'Failed to fetch pending mentees' }, 500);
  }
});

// Approve mentor
app.on("POST", routes("/admin/approve-mentor/:id"), async (c) => {
  try {
    const userId = c.req.param('id');
    const authHeader = c.req.header('Authorization');
    
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    // Update user status
    const { data: user, error: updateError } = await supabase
      .from('users')
      .update({ 
        mentor_application_status: 'approved',
        profile_complete: true
      })
      .eq('id', userId)
      .select()
      .single();

    if (updateError) throw updateError;

    // Update mentor profile
    await supabase
      .from('mentor_profiles')
      .update({ approved_date: new Date().toISOString() })
      .eq('user_id', userId);

    await syncDirectoryForUser(userId);

    // Send approval email
    await sendEmail(
      user.email,
      'Mentor Application Approved',
      `<h2>Congratulations!</h2><p>Your mentor application has been approved. You can now log in to access your dashboard.</p>`
    );

    console.log('✅ Mentor approved:', userId);

    return c.json({ success: true, message: 'Mentor approved successfully' });

  } catch (error) {
    console.error('❌ Error approving mentor:', error);
    return c.json({ success: false, error: 'Failed to approve mentor' }, 500);
  }
});

// Reject mentor
app.on("POST", routes("/admin/reject-mentor/:id"), async (c) => {
  try {
    const userId = c.req.param('id');
    const body = await c.req.json();
    const { reason } = body;
    
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    // Update user status
    const { data: user, error: updateError } = await supabase
      .from('users')
      .update({ mentor_application_status: 'rejected' })
      .eq('id', userId)
      .select()
      .single();

    if (updateError) throw updateError;

    // Update mentor profile
    await supabase
      .from('mentor_profiles')
      .update({ 
        rejected_date: new Date().toISOString(),
        rejection_reason: reason || 'Application did not meet requirements'
      })
      .eq('user_id', userId);

    await syncDirectoryForUser(userId);

    // Send rejection email
    await sendEmail(
      user.email,
      'Mentor Application Update',
      `<h2>Application Status</h2><p>Thank you for your interest in becoming a mentor. After careful review, we are unable to approve your application at this time.</p><p>Reason: ${reason || 'Did not meet requirements'}</p>`
    );

    console.log('✅ Mentor rejected:', userId);

    return c.json({ success: true, message: 'Mentor rejected' });

  } catch (error) {
    console.error('❌ Error rejecting mentor:', error);
    return c.json({ success: false, error: 'Failed to reject mentor' }, 500);
  }
});

// Approve mentee
app.on("POST", routes("/admin/approve-mentee/:id"), async (c) => {
  try {
    const userId = c.req.param('id');
    const authHeader = c.req.header('Authorization');
    
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    // Update user status
    const { data: user, error: updateError } = await supabase
      .from('users')
      .update({ 
        mentee_application_status: 'approved',
        profile_complete: true,
        has_one_on_one_mentorship: true
      })
      .eq('id', userId)
      .select()
      .single();

    if (updateError) throw updateError;

    // Update mentee profile
    await supabase
      .from('mentee_profiles')
      .update({ approved_date: new Date().toISOString() })
      .eq('user_id', userId);

    await syncDirectoryForUser(userId);

    try {
      await sendEmail(
        user.email,
        'Scholar Application Approved',
        `<h2>Congratulations!</h2><p>Your scholar application has been approved. You can now log in to access your dashboard and will be matched with a mentor soon.</p>`
      );
    } catch (emailError) {
      console.warn('⚠️ Approval email failed (non-critical):', emailError);
    }

    console.log('✅ Mentee approved:', userId);

    return c.json({ success: true, message: 'Mentee approved successfully', user });

  } catch (error) {
    console.error('❌ Error approving mentee:', error);
    return c.json({ success: false, error: 'Failed to approve mentee' }, 500);
  }
});

// Reject mentee
app.on("POST", routes("/admin/reject-mentee/:id"), async (c) => {
  try {
    const userId = c.req.param('id');
    const body = await c.req.json();
    const { reason } = body;
    
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    // Update user status
    const { data: user, error: updateError } = await supabase
      .from('users')
      .update({ mentee_application_status: 'rejected' })
      .eq('id', userId)
      .select()
      .single();

    if (updateError) throw updateError;

    // Update mentee profile
    await supabase
      .from('mentee_profiles')
      .update({ 
        rejected_date: new Date().toISOString(),
        rejection_reason: reason || 'Application did not meet requirements'
      })
      .eq('user_id', userId);

    await syncDirectoryForUser(userId);

    // Send rejection email (non-blocking) - don't let email failures cause a 500
    try {
      await sendEmail(
        user.email,
        'Scholar Application Update',
        `<h2>Application Status</h2><p>Thank you for your interest in the scholar program. After careful review, we are unable to approve your application at this time.</p><p>Reason: ${reason || 'Did not meet requirements'}</p>`
      );
    } catch (emailErr) {
      console.warn('⚠️ Rejection notification email failed (non-blocking):', emailErr?.message || emailErr);
    }

    console.log('✅ Mentee rejected:', userId);

    return c.json({ success: true, message: 'Mentee rejected' });

  } catch (error) {
    console.error('❌ Error rejecting mentee:', error);
    return c.json({ success: false, error: 'Failed to reject mentee' }, 500);
  }
});

// Get all users for admin
app.on("GET", routes("/admin/users"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    let users, queryError;

    try {
      const res = await supabase
        .from('users')
        .select(`
          *,
          mentor_profiles (*),
          mentee_profiles (*),
          member_profiles (*)
        `)
        .order('created_at', { ascending: false });
      users = res.data;
      queryError = res.error;
    } catch (qErr) {
      console.error('❌ Supabase query threw:', qErr);
      return c.json({ success: false, error: qErr instanceof Error ? qErr.message : String(qErr) }, 500);
    }

    if (queryError) {
      console.error('❌ Supabase returned error:', queryError);
      return c.json({ success: false, error: queryError.message || String(queryError) }, 500);
    }

    return c.json({ success: true, users });

  } catch (error) {
    console.error('❌ Error fetching users:', error);
    return c.json({ success: false, error: 'Failed to fetch users' }, 500);
  }
});

// Admin quick add user (name + email, optional password)
app.on("POST", routes("/admin/users"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ success: false, error: 'Unauthorized' }, 401);

    const body = await c.req.json();
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim().toLowerCase();
    const role = String(body?.role || 'member').trim().toLowerCase();
    const providedPassword = String(body?.password || '').trim();
    const allowedRoles = new Set(['admin', 'mentor', 'mentee', 'member']);

    if (!name || !email) {
      return c.json({ success: false, error: 'Name and email are required' }, 400);
    }

    if (!allowedRoles.has(role)) {
      return c.json({ success: false, error: 'Invalid role' }, 400);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return c.json({ success: false, error: 'Invalid email address' }, 400);
    }

    if (providedPassword && providedPassword.length < 8) {
      return c.json({ success: false, error: 'Password must be at least 8 characters' }, 400);
    }

    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .maybeSingle();

    if (existingUser) {
      return c.json({ success: false, error: 'User with this email already exists' }, 409);
    }

    const nameParts = name.split(/\s+/).filter(Boolean);
    const firstName = nameParts[0] || name;
    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';

    const generatedPassword = `BS_${Math.random().toString(36).slice(-8)}!`;
    const finalPassword = providedPassword || generatedPassword;
    const passwordHash = await bcrypt.hash(finalPassword, 10);

    // Create Supabase Auth user so frontend signInWithPassword works with invite credentials.
    const { data: authCreateData, error: authCreateError } = await supabase.auth.admin.createUser({
      email,
      password: finalPassword,
      email_confirm: true,
      user_metadata: {
        name,
        first_name: firstName,
        last_name: lastName,
        role,
      },
    });

    if (authCreateError) {
      const authErrorMessage = authCreateError.message || 'Failed to create auth user';
      if (/already|exists|registered/i.test(authErrorMessage)) {
        return c.json({ success: false, error: 'User with this email already exists' }, 409);
      }
      throw authCreateError;
    }

    const authUserId = authCreateData?.user?.id;
    if (!authUserId) {
      throw new Error('Failed to create auth user');
    }

    const userPayload = {
      email,
      password_hash: passwordHash,
      name,
      first_name: firstName,
      last_name: lastName,
      role,
      profile_complete: false,
      mentee_application_status: role === 'mentee' ? 'approved' : 'none',
      mentor_application_status: role === 'mentor' ? 'approved' : 'none',
      is_active: true,
      email_verified: true,
    };

    const { data: existingProfile } = await supabase
      .from('users')
      .select('id')
      .eq('id', authUserId)
      .maybeSingle();

    let newUser: any = null;

    if (existingProfile) {
      const { data: updatedUser, error: updateError } = await supabase
        .from('users')
        .update(userPayload)
        .eq('id', authUserId)
        .select('*')
        .single();

      if (updateError) throw updateError;
      newUser = updatedUser;
    } else {
      const { data: insertedUser, error: createError } = await supabase
        .from('users')
        .insert({
          id: authUserId,
          ...userPayload,
        })
        .select('*')
        .single();

      if (createError) throw createError;
      newUser = insertedUser;
    }

    await syncDirectoryForUser(newUser.id);

    const appBaseUrl = (Deno.env.get('APP_BASE_URL') || 'https://bahujanscholars.org').replace(/\/$/, '');
    const loginUrl = `${appBaseUrl}/login`;

    const hasEmailProvider = Boolean(Deno.env.get('RESEND_API_KEY'));
    let inviteEmailSent = false;
    let inviteEmailError = '';

    if (hasEmailProvider) {
      try {
        const passwordBlock = providedPassword
          ? `<p>Your password was set by the admin. Please use the credentials provided to you.</p>`
          : `<p>Use this temporary password to log in and complete your profile:</p>
             <p style="font-size:16px;"><strong>${finalPassword}</strong></p>
             <p>Please change your password after first login.</p>`;

        await sendEmail(
          email,
          'You are invited to Bahujan Scholars',
          `
            <p>Hello ${name},</p>
            <p>You have been invited to join Bahujan Scholars as a <strong>${role}</strong>.</p>
            ${passwordBlock}
            <p>Login here: <a href="${loginUrl}" target="_blank" rel="noopener noreferrer">${loginUrl}</a></p>
          `
        );
        inviteEmailSent = true;
      } catch (emailErr) {
        inviteEmailError = emailErr instanceof Error ? emailErr.message : 'Failed to send invite email';
        console.warn('⚠️ Invite email failed (non-blocking):', emailErr);
      }
    } else {
      inviteEmailError = 'RESEND_API_KEY is not configured; invite email was not sent';
      console.warn('⚠️ Invite email skipped (non-blocking):', inviteEmailError);
    }

    const { password_hash, ...userWithoutPassword } = newUser;
    return c.json({
      success: true,
      user: userWithoutPassword,
      invitedWithTemporaryPassword: !providedPassword,
      inviteEmailSent,
      inviteEmailError,
      loginUrl,
      temporaryPassword: !providedPassword && !inviteEmailSent ? finalPassword : undefined,
      message: inviteEmailSent
        ? (!providedPassword
          ? 'User added and invitation email sent with temporary password'
          : 'User added and invitation email sent')
        : 'User added, but invitation email could not be sent',
    });
  } catch (error) {
    console.error('❌ Error adding admin user:', error);
    return c.json({ success: false, error: error instanceof Error ? error.message : 'Failed to add user' }, 500);
  }
});

// Fill sample users with complete role profile details and mark profile_complete=true
app.on("POST", routes("/admin/fill-sample-profiles"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ success: false, error: 'Unauthorized' }, 401);

    const body = await c.req.json().catch(() => ({}));
    const emails = Array.isArray(body?.emails) ? body.emails : [];
    const normalizedEmails = emails
      .map((email: unknown) => String(email || '').trim().toLowerCase())
      .filter((email: string) => email.length > 0);

    if (!normalizedEmails.length) {
      return c.json({ success: false, error: 'Provide at least one email' }, 400);
    }

    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('id, email, role, first_name, last_name, name')
      .in('email', normalizedEmails);

    if (usersError) throw usersError;

    const results: any[] = [];

    for (const user of users || []) {
      const firstName = user.first_name || (user.name || '').split(' ')[0] || 'Sample';
      const lastName = user.last_name || (user.name || '').split(' ').slice(1).join(' ') || user.role;
      const fullName = `${firstName} ${lastName}`.trim();

      try {
        if (user.role === 'mentor') {
          const payload = {
            user_id: user.id,
            education_level: 'PhD',
            subject_of_degree: 'Computer Science',
            institution: 'IIT Bombay',
            occupation: 'Senior Engineer',
            has_international_experience: 'yes',
            international_experience_details: 'Collaborated with UK and US research groups',
            previous_mentoring: 'Mentored 8+ graduate students',
            experience_years: '7',
            motivation: `Support first-generation scholars through mentorship (${fullName})`,
            suggested_mentors: 'Dr. Ambedkar Fellowship Mentors',
            availability: 'Weekends and evenings',
            location: 'Mumbai',
            phone: '9876543210',
            country: 'India',
            country_code: '+91',
            consent_accepted: true,
          };

          const { error: mentorErr } = await supabase
            .from('mentor_profiles')
            .upsert(payload, { onConflict: 'user_id' });

          if (mentorErr) throw mentorErr;
        } else if (user.role === 'mentee') {
          const payload = {
            user_id: user.id,
            education_level: 'Masters',
            discipline: 'Sociology',
            area_of_study: 'Social Justice',
            institution: 'TISS',
            career_goals: 'Apply for PhD programs internationally',
            mentorship_needs: 'Statement of purpose and application strategy',
            motivation: `Build a strong research trajectory (${fullName})`,
            location: 'Delhi',
            phone: '9876500011',
            country: 'India',
            city: 'Delhi',
            country_code: '+91',
            social_engagement: 'Community teaching and policy workshops',
            currently_pursuing: 'yes',
            pursuing_degree_name: 'MA Sociology',
            pursuing_institution: 'TISS Mumbai',
            mentor_interest: 'Higher education guidance',
            current_position: 'Graduate Student',
            professional_institution: 'Student Collective',
            area_of_expertise: 'Social inclusion',
            confirmation_name: fullName,
            consent_accepted: true,
            documents: ['resume.pdf', 'sop-draft.pdf'],
          };

          const { error: menteeErr } = await supabase
            .from('mentee_profiles')
            .upsert(payload, { onConflict: 'user_id' });

          if (menteeErr) throw menteeErr;
        } else if (user.role === 'member') {
          const payload = {
            user_id: user.id,
            education_level: 'Masters',
            institution_name: 'Delhi University',
            subject_area: 'Public Policy',
            current_status: 'professional',
            other_status_text: '',
            student_degree_program: '',
            student_college: '',
            faculty_position: '',
            faculty_discipline: '',
            faculty_college: '',
            professional_position: 'Program Associate',
            professional_area: 'Education Equity',
            associated_institution: 'Bahujan Scholars Network',
            research_area: 'Higher education access',
            city: 'Pune',
            country: 'India',
            mobile: '9988776655',
            country_code: '+91',
            mentor_interest: 'Community mentorship circle',
            consent_accepted: true,
          };

          const { error: memberErr } = await supabase
            .from('member_profiles')
            .upsert(payload, { onConflict: 'user_id' });

          if (memberErr) throw memberErr;
        }

        const { error: userUpdateErr } = await supabase
          .from('users')
          .update({ profile_complete: true })
          .eq('id', user.id);

        if (userUpdateErr) throw userUpdateErr;

        results.push({ email: user.email, role: user.role, success: true });
      } catch (profileErr) {
        results.push({
          email: user.email,
          role: user.role,
          success: false,
          error: profileErr instanceof Error ? profileErr.message : String(profileErr),
        });
      }
    }

    const matched = new Set((users || []).map((u: any) => String(u.email || '').toLowerCase()));
    for (const email of normalizedEmails) {
      if (!matched.has(email)) {
        results.push({ email, success: false, error: 'User not found' });
      }
    }

    return c.json({
      success: true,
      requested: normalizedEmails.length,
      processed: results.length,
      results,
    });
  } catch (error) {
    console.error('❌ Error filling sample profiles:', error);
    return c.json({ success: false, error: error instanceof Error ? error.message : 'Failed to fill sample profiles' }, 500);
  }
});

// Full update: core users fields + role-specific profile fields
app.on("PATCH", routes("/admin/users/:id/full"), async (c) => {
  try {
    const userId = c.req.param('id');
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ success: false, error: 'Unauthorized' }, 401);

    const body = await c.req.json();
    const userPayload = (body?.user && typeof body.user === 'object') ? body.user : {};
    const profilePayload = (body?.profile && typeof body.profile === 'object') ? body.profile : {};

    const { data: currentUser, error: currentUserError } = await supabase
      .from('users')
      .select('id, role, is_active, mentor_application_status, mentee_application_status')
      .eq('id', userId)
      .single();

    if (currentUserError || !currentUser) {
      return c.json({ success: false, error: 'User not found' }, 404);
    }

    const role = String(currentUser.role || '').toLowerCase();
    if (currentUser.is_active === false) {
      return c.json({ success: false, error: 'User is inactive and cannot be edited' }, 403);
    }

    if (role === 'mentor' && String(currentUser.mentor_application_status || '').toLowerCase() !== 'approved') {
      return c.json({ success: false, error: 'Only approved mentors can be edited' }, 403);
    }

    if (role === 'mentee' && String(currentUser.mentee_application_status || '').toLowerCase() !== 'approved') {
      return c.json({ success: false, error: 'Only approved mentees can be edited' }, 403);
    }

    const allowedUserFields = new Set([
      'name',
      'email',
      'role',
      'first_name',
      'last_name',
      'is_active',
      'profile_complete',
      'mentee_application_status',
      'mentor_application_status',
      'mentor_assigned',
    ]);

    const userUpdate: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(userPayload)) {
      if (!allowedUserFields.has(key) || value === undefined) continue;
      if (key === 'email' && typeof value === 'string') {
        userUpdate[key] = value.trim().toLowerCase();
      } else {
        userUpdate[key] = value;
      }
    }

    if (Object.keys(userUpdate).length) {
      const { error: userUpdateError } = await supabase
        .from('users')
        .update(userUpdate)
        .eq('id', userId);
      if (userUpdateError) throw userUpdateError;
    }

    const profileConfig: Record<string, { table: string; allowed: Set<string> }> = {
      mentor: {
        table: 'mentor_profiles',
        allowed: new Set([
          'education_level', 'subject_of_degree', 'institution', 'occupation',
          'has_international_experience', 'international_experience_details',
          'previous_mentoring', 'experience_years', 'motivation',
          'suggested_mentors', 'availability', 'location', 'phone',
          'country', 'country_code', 'consent_accepted', 'cv_url',
        ])
      },
      mentee: {
        table: 'mentee_profiles',
        allowed: new Set([
          'education_level', 'discipline', 'area_of_study', 'institution',
          'career_goals', 'mentorship_needs', 'motivation', 'location',
          'phone', 'country_code', 'city', 'country', 'current_position',
          'professional_institution', 'area_of_expertise', 'confirmation_name',
          'consent_accepted', 'social_engagement', 'currently_pursuing',
          'pursuing_degree_name', 'pursuing_institution', 'mentor_interest',
          'cv_url', 'documents',
        ])
      },
      member: {
        table: 'member_profiles',
        allowed: new Set([
          'education_level', 'institution_name', 'subject_area', 'current_status',
          'other_status_text', 'student_degree_program', 'student_college',
          'faculty_position', 'faculty_discipline', 'faculty_college',
          'professional_position', 'professional_area', 'associated_institution',
          'research_area', 'city', 'country', 'country_code', 'mobile',
          'consent_accepted', 'mentor_interest',
        ])
      },
    };

    if (role in profileConfig && profilePayload && typeof profilePayload === 'object') {
      const { table, allowed } = profileConfig[role];
      const profileUpdate: Record<string, unknown> = {};

      for (const [key, value] of Object.entries(profilePayload)) {
        if (!allowed.has(key) || value === undefined) continue;
        profileUpdate[key] = value;
      }

      if (Object.keys(profileUpdate).length > 0) {
        const { data: existingProfile, error: existingProfileError } = await supabase
          .from(table)
          .select('id,user_id')
          .eq('user_id', userId)
          .maybeSingle();

        if (existingProfileError) throw existingProfileError;

        if (existingProfile) {
          const { error: profileUpdateError } = await supabase
            .from(table)
            .update(profileUpdate)
            .eq('user_id', userId);
          if (profileUpdateError) throw profileUpdateError;
        } else {
          const insertPayload: Record<string, unknown> = { user_id: userId, ...profileUpdate };

          if (role === 'mentor') {
            insertPayload.education_level = insertPayload.education_level || '';
            insertPayload.subject_of_degree = insertPayload.subject_of_degree || '';
            insertPayload.institution = insertPayload.institution || '';
            insertPayload.occupation = insertPayload.occupation || '';
            insertPayload.motivation = insertPayload.motivation || '';
          }

          if (role === 'mentee') {
            insertPayload.education_level = insertPayload.education_level || '';
            insertPayload.discipline = insertPayload.discipline || '';
            insertPayload.area_of_study = insertPayload.area_of_study || '';
            insertPayload.institution = insertPayload.institution || '';
            insertPayload.career_goals = insertPayload.career_goals || '';
            insertPayload.mentorship_needs = insertPayload.mentorship_needs || '';
            insertPayload.motivation = insertPayload.motivation || '';
          }

          const { error: profileInsertError } = await supabase
            .from(table)
            .insert(insertPayload);
          if (profileInsertError) throw profileInsertError;
        }
      }
    }

    const { data: fullUser, error: fullUserError } = await supabase
      .from('users')
      .select(`
        *,
        mentor_profiles (*),
        mentee_profiles (*),
        member_profiles (*)
      `)
      .eq('id', userId)
      .single();

    if (fullUserError) throw fullUserError;

    await syncDirectoryForUser(userId);

    return c.json({ success: true, user: fullUser });
  } catch (err) {
    console.error('❌ Error in full user update:', err);
    return c.json({ success: false, error: err instanceof Error ? err.message : 'Failed full user update' }, 500);
  }
});

// Update a user (partial update)
app.on("PATCH", routes("/users/:id"), async (c) => {
  try {
    const userId = c.req.param('id');
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ success: false, error: 'Unauthorized' }, 401);

    const body = await c.req.json();

    // Prevent updating password_hash directly from this endpoint
    if (body.password_hash) delete body.password_hash;

    const { data: updatedUser, error } = await supabase
      .from('users')
      .update(body)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;

    await syncDirectoryForUser(userId);

    return c.json({ success: true, user: updatedUser });
  } catch (err) {
    console.error('❌ Error updating user:', err);
    return c.json({ success: false, error: err instanceof Error ? err.message : 'Failed to update user' }, 500);
  }
});

// Delete a user and cascade-remove related records (admin only)
app.on("DELETE", routes("/users/:id"), async (c) => {
  try {
    const userId = c.req.param('id');
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ success: false, error: 'Unauthorized' }, 401);

    // Remove role/profile linked rows first
    try {
      await supabase.from('mentor_profiles').delete().eq('user_id', userId);
    } catch (e) {
      console.warn('Failed to delete mentor_profiles for user', userId, e?.message || e);
    }
    try {
      await supabase.from('mentee_profiles').delete().eq('user_id', userId);
    } catch (e) {
      console.warn('Failed to delete mentee_profiles for user', userId, e?.message || e);
    }
    try {
      await supabase.from('member_profiles').delete().eq('user_id', userId);
    } catch (e) {
      console.warn('Failed to delete member_profiles for user', userId, e?.message || e);
    }

    // Remove directory entries tied to this user
    try {
      await supabase.from('directory_members').delete().eq('user_id', userId);
    } catch (e) {
      console.warn('Failed to delete directory_members for user', userId, e?.message || e);
    }

    // Remove sessions
    try {
      await supabase.from('user_sessions').delete().eq('user_id', userId);
    } catch (e) {
      console.warn('Failed to delete user_sessions for user', userId, e?.message || e);
    }

    // Finally remove the user record
    const { error: userError } = await supabase.from('users').delete().eq('id', userId);
    if (userError) throw userError;

    // Attempt to delete the associated Supabase Auth user (best-effort)
    try {
      if (supabase.auth && supabase.auth.admin && typeof supabase.auth.admin.deleteUser === 'function') {
        await supabase.auth.admin.deleteUser(userId);
      }
    } catch (authErr) {
      console.warn('⚠️ Failed to delete auth user from Supabase Auth:', authErr?.message || authErr);
    }

    console.log('🗑️ User deleted:', userId);
    return c.json({ success: true, message: 'User permanently deleted' });
  } catch (error) {
    console.error('❌ Error deleting user:', error);
    return c.json({ success: false, error: error instanceof Error ? error.message : 'Failed to delete user' }, 500);
  }
});

// Import directory members from CSV
app.on("POST", routes("/admin/import-directory"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    const { members } = body; // Array of member objects

    if (!members || !Array.isArray(members)) {
      return c.json({ success: false, error: 'Invalid data format' }, 400);
    }

    const results = {
      imported: 0,
      skipped: 0,
      errors: [] as string[]
    };
    const seenEmailsInBatch = new Set<string>();

    for (const member of members) {
      try {
        const { firstName, lastName, email, areaOfWork, currentRole, organization, comment, role } = member;
        const normalizedEmail = String(email || '').trim().toLowerCase();

        if (!normalizedEmail) {
          results.errors.push(`${firstName || 'Unknown'} ${lastName || 'Member'}: Missing email`);
          continue;
        }

        if (seenEmailsInBatch.has(normalizedEmail)) {
          results.skipped++;
          console.log(`⏭️  Skipped duplicate in upload batch: ${normalizedEmail}`);
          continue;
        }

        // Check for duplicates in directory by email only (case-insensitive)
        const { data: existingDirectoryEmail } = await supabase
          .from('directory_members')
          .select('id')
          .ilike('email', normalizedEmail)
          .maybeSingle();

        if (existingDirectoryEmail) {
          results.skipped++;
          console.log(`⏭️  Skipped existing directory email: ${normalizedEmail}`);
          continue;
        }

        // Also skip if email already exists as a platform user
        const { data: existingUserEmail } = await supabase
          .from('users')
          .select('id')
          .ilike('email', normalizedEmail)
          .maybeSingle();

        if (existingUserEmail) {
          results.skipped++;
          console.log(`⏭️  Skipped existing user email: ${normalizedEmail}`);
          continue;
        }

        // Insert new directory member
        const { error: insertError } = await supabase
          .from('directory_members')
          .insert({
            first_name: firstName,
            last_name: lastName,
            email: normalizedEmail,
            area_of_work: areaOfWork,
            current_role: currentRole,
            organization: organization,
            comment: comment || '',
            member_role: role || 'member',
            is_visible: true,
            imported_from_csv: true
          });

        if (insertError) {
          results.errors.push(`${firstName} ${lastName}: ${insertError.message}`);
        } else {
          results.imported++;
          seenEmailsInBatch.add(normalizedEmail);
          console.log(`✅ Imported: ${firstName} ${lastName}`);
        }

      } catch (err) {
        results.errors.push(`Error processing member: ${err}`);
      }
    }

    console.log('📊 Import summary:', results);

    return c.json({ 
      success: true, 
      message: 'Import completed',
      results 
    });

  } catch (error) {
    console.error('❌ Error importing directory:', error);
    return c.json({ success: false, error: 'Failed to import directory' }, 500);
  }
});

// Create a custom user field (store in platform settings)
app.on("POST", routes("/admin/create-user-field"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ success: false, error: 'Unauthorized' }, 401);

    const body = await c.req.json();
    const { field } = body;
    if (!field || !field.name) return c.json({ success: false, error: 'Invalid field payload' }, 400);

    // Read current settings
    const { data } = await supabase.from('platform_settings').select('settings').eq('id','default').maybeSingle();
    const settings = (data?.settings) ? data.settings : DEFAULT_PLATFORM_SETTINGS;
    settings.custom_user_fields = settings.custom_user_fields || [];

    // Avoid duplicates
    const exists = settings.custom_user_fields.some((f: any) => f.name === field.name);
    if (!exists) settings.custom_user_fields.push(field);

    const { data: upserted, error } = await supabase.from('platform_settings').upsert({ id: 'default', settings }).select('settings').single();
    if (error) throw error;

    return c.json({ success: true, settings: upserted.settings });
  } catch (error) {
    console.error('❌ Error creating user field:', error);
    return c.json({ success: false, error: error instanceof Error ? error.message : 'Failed to create user field' }, 500);
  }
});

// Create a custom directory field (store in platform settings)
app.on("POST", routes("/admin/create-directory-field"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ success: false, error: 'Unauthorized' }, 401);

    const body = await c.req.json();
    const { field } = body;
    if (!field || !field.name) return c.json({ success: false, error: 'Invalid field payload' }, 400);

    // Read current settings
    const { data } = await supabase.from('platform_settings').select('settings').eq('id','default').maybeSingle();
    const settings = (data?.settings) ? data.settings : DEFAULT_PLATFORM_SETTINGS;
    settings.custom_directory_fields = settings.custom_directory_fields || [];

    // Avoid duplicates
    const exists = settings.custom_directory_fields.some((f: any) => f.name === field.name);
    if (!exists) settings.custom_directory_fields.push(field);

    const { data: upserted, error } = await supabase.from('platform_settings').upsert({ id: 'default', settings }).select('settings').single();
    if (error) throw error;

    return c.json({ success: true, settings: upserted.settings });
  } catch (error) {
    console.error('❌ Error creating directory field:', error);
    return c.json({ success: false, error: error instanceof Error ? error.message : 'Failed to create directory field' }, 500);
  }
});

// Import users (create accounts) from CSV payload
app.on("POST", routes("/admin/import-users"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ success: false, error: 'Unauthorized' }, 401);

    const body = await c.req.json();
    const { users } = body;
    if (!users || !Array.isArray(users)) return c.json({ success: false, error: 'Invalid users array' }, 400);

    const results = { created: 0, skipped: 0, errors: [] as string[] };
    const seenEmailsInBatch = new Set<string>();

    for (const u of users) {
      try {
        const email = (u.email || '').trim().toLowerCase();
        if (!email) { results.errors.push('Missing email'); continue; }

        if (seenEmailsInBatch.has(email)) {
          results.skipped++;
          continue;
        }

        // Check existing in users table (case-insensitive)
        const { data: existingUser } = await supabase.from('users').select('id').ilike('email', email).maybeSingle();
        if (existingUser) { results.skipped++; continue; }

        // Prevent duplicate account import when email already exists in directory entries
        const { data: existingDirectoryEmail } = await supabase
          .from('directory_members')
          .select('id')
          .ilike('email', email)
          .maybeSingle();
        if (existingDirectoryEmail) { results.skipped++; continue; }

        const password = u.password || Math.random().toString(36).slice(-10);
        const password_hash = await bcrypt.hash(password, 10);

        const name = u.name || `${u.first_name || ''} ${u.last_name || ''}`.trim() || email;
        const role = (u.role || 'member').toLowerCase();

        const insertPayload: any = {
          email,
          password_hash,
          name,
          first_name: u.first_name || '',
          last_name: u.last_name || '',
          role,
          profile_complete: role === 'member',
          mentee_application_status: role === 'mentee' ? 'pending' : 'none',
          mentor_application_status: role === 'mentor' ? 'pending' : 'none',
          is_active: true,
          created_at: new Date().toISOString()
        };

        const { data: newUser, error: userError } = await supabase.from('users').insert(insertPayload).select().single();
        if (userError) { results.errors.push(`${email}: ${userError.message}`); continue; }

        // Create role-specific profile
        if (role === 'mentor') {
          await supabase.from('mentor_profiles').insert({ user_id: newUser.id, institution: u.institution || '', location: u.location || '', phone: u.phone || u.mobile || '' });
        }
        if (role === 'mentee') {
          await supabase.from('mentee_profiles').insert({ user_id: newUser.id, institution: u.institution || '', location: u.location || '', phone: u.phone || u.mobile || '' });
        }
        if (role === 'member') {
          await supabase.from('directory_members').insert({ user_id: newUser.id, first_name: newUser.first_name, last_name: newUser.last_name, email, member_role: 'member', is_visible: true });
        }

        results.created++;
        seenEmailsInBatch.add(email);

        // Optionally send onboarding email (best-effort)
        try {
          await sendEmail(email, 'Welcome to Bahujan Scholars', `<p>Hello ${name}, your account was created. Please sign in.</p>`);
        } catch (emailErr) {
          console.warn('⚠️ Onboarding email failed:', emailErr);
        }

      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        results.errors.push(msg);
      }
    }

    return c.json({ success: true, results, message: `Created ${results.created}, skipped ${results.skipped}` });
  } catch (error) {
    console.error('❌ Error importing users:', error);
    return c.json({ success: false, error: error instanceof Error ? error.message : 'Failed to import users' }, 500);
  }
});

// Get all directory members for admin, including hidden records
app.on("GET", routes("/admin/directory"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { data: members, error } = await supabase
      .from('directory_members')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return c.json({ success: true, members });

  } catch (error) {
    console.error('❌ Error fetching admin directory:', error);
    return c.json({ success: false, error: 'Failed to fetch directory' }, 500);
  }
});

// Resync directory projection from users + role profiles
app.on("POST", routes("/admin/directory/resync"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const results = await syncDirectoryForAllUsers();

    return c.json({
      success: true,
      message: 'Directory resync complete',
      results,
    });
  } catch (error) {
    console.error('❌ Error resyncing directory:', error);
    return c.json({ success: false, error: 'Failed to resync directory' }, 500);
  }
});

// Seed sample directory data for initial admin testing
app.on("POST", routes("/admin/seed-directory"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const sampleMembers = [
      {
        first_name: 'Priya',
        last_name: 'Sharma',
        email: 'priya.sharma@example.com',
        area_of_work: 'Artificial Intelligence',
        current_role: 'Research Mentor',
        organization: 'Stanford University',
        comment: 'Sample mentor profile for directory testing',
        member_role: 'mentor',
        is_visible: true,
        imported_from_csv: false
      },
      {
        first_name: 'Rajesh',
        last_name: 'Kumar',
        email: 'rajesh.kumar@example.com',
        area_of_work: 'Development Economics',
        current_role: 'Graduate Scholar',
        organization: 'MIT',
        comment: 'Sample mentee profile for directory testing',
        member_role: 'mentee',
        is_visible: true,
        imported_from_csv: false
      },
      {
        first_name: 'Anjali',
        last_name: 'Desai',
        email: 'anjali.desai@example.com',
        area_of_work: 'Social Policy',
        current_role: 'Community Member',
        organization: 'University of Oxford',
        comment: 'Sample community profile for directory testing',
        member_role: 'member',
        is_visible: true,
        imported_from_csv: false
      }
    ];

    let imported = 0;
    let skipped = 0;

    for (const member of sampleMembers) {
      const { data: existing } = await supabase
        .from('directory_members')
        .select('id')
        .eq('email', member.email)
        .maybeSingle();

      if (existing) {
        skipped++;
        continue;
      }

      const { error } = await supabase
        .from('directory_members')
        .insert(member);

      if (!error) imported++;
    }

    return c.json({
      success: true,
      imported,
      skipped,
      message: `Seeded ${imported} sample members`
    });

  } catch (error) {
    console.error('❌ Error seeding directory:', error);
    return c.json({ success: false, error: 'Failed to seed directory' }, 500);
  }
});

// ============================================================================
// DIRECTORY ENDPOINTS
// ============================================================================

// Get directory members
app.on("GET", routes("/directory"), async (c) => {
  try {
    const platformSettings = await getPlatformSettings();
    const authHeader = c.req.header('Authorization');
    const requester = await getRequesterUser(authHeader);

    if (!requester && !platformSettings.memberDirectoryPublic) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    let query = supabase
      .from('directory_members')
      .select('*')
      .eq('is_visible', true)
      .order('created_at', { ascending: false });

    if (requester?.role === 'mentor' && !platformSettings.mentorCanViewAllMentees) {
      query = query.neq('member_role', 'mentee');
    }

    if (requester?.role === 'mentee' && !platformSettings.menteeCanSearchMentors) {
      query = query.eq('user_id', requester.id);
    }

    const { data: members, error } = await query;

    if (error) throw error;

    return c.json({ success: true, members });

  } catch (error) {
    console.error('❌ Error fetching directory:', error);
    return c.json({ success: false, error: 'Failed to fetch directory' }, 500);
  }
});

// Get single directory member
app.on("GET", routes("/directory/:id"), async (c) => {
  try {
    const memberId = c.req.param('id');
    const platformSettings = await getPlatformSettings();
    const authHeader = c.req.header('Authorization');
    const requester = await getRequesterUser(authHeader);
    
    if (!requester && !platformSettings.memberDirectoryPublic) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { data: member, error } = await supabase
      .from('directory_members')
      .select('*')
      .eq('id', memberId)
      .single();

    if (error) throw error;

    if (requester?.role === 'mentor' && !platformSettings.mentorCanViewAllMentees && member?.member_role === 'mentee') {
      return c.json({ success: false, error: 'Forbidden' }, 403);
    }

    if (requester?.role === 'mentee' && !platformSettings.menteeCanSearchMentors && member?.user_id !== requester.id) {
      return c.json({ success: false, error: 'Forbidden' }, 403);
    }

    return c.json({ success: true, member });

  } catch (error) {
    console.error('❌ Error fetching member:', error);
    return c.json({ success: false, error: 'Member not found' }, 404);
  }
});

// Get full profile: directory_members + users + mentor/mentee profile tables
app.on("GET", routes("/admin/member-profile/:id"), async (c) => {
  try {
    const directoryId = c.req.param('id');
    const authHeader = c.req.header('Authorization');
    if (!authHeader) return c.json({ success: false, error: 'Unauthorized' }, 401);

    const { data: dir, error: dirError } = await supabase
      .from('directory_members')
      .select('*')
      .eq('id', directoryId)
      .single();

    if (dirError || !dir) return c.json({ success: false, error: 'Member not found' }, 404);

    let userData = null;
    let profileData = null;

    if (dir.user_id) {
      const { data: u } = await supabase
        .from('users')
        .select('id, email, name, first_name, last_name, role, created_at, mentee_application_status, mentor_application_status, mentor_assigned, is_active, email_verified')
        .eq('id', dir.user_id)
        .single();
      userData = u;

      if (dir.member_role === 'mentor') {
        const { data: p } = await supabase
          .from('mentor_profiles')
          .select('*')
          .eq('user_id', dir.user_id)
          .single();
        profileData = p;
      } else if (dir.member_role === 'mentee') {
        const { data: p } = await supabase
          .from('mentee_profiles')
          .select('*')
          .eq('user_id', dir.user_id)
          .single();
        profileData = p;
      } else if (dir.member_role === 'member') {
        const { data: p } = await supabase
          .from('member_profiles')
          .select('*')
          .eq('user_id', dir.user_id)
          .single();
        profileData = p;
      }
    }

    return c.json({ success: true, directoryMember: dir, userData, profileData });
  } catch (error) {
    console.error('❌ Error fetching full member profile:', error);
    return c.json({ success: false, error: 'Failed to fetch member profile' }, 500);
  }
});

// Update directory member
app.on("PUT", routes("/admin/directory/:id"), async (c) => {
  try {
    const memberId = c.req.param('id');
    const authHeader = c.req.header('Authorization');
    
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    
    const { data: member, error } = await supabase
      .from('directory_members')
      .update(body)
      .eq('id', memberId)
      .select()
      .single();

    if (error) throw error;

    return c.json({ success: true, member });

  } catch (error) {
    console.error('❌ Error updating member:', error);
    return c.json({ success: false, error: 'Failed to update member' }, 500);
  }
});

// Delete directory member
app.on("DELETE", routes("/admin/directory/:id"), async (c) => {
  try {
    const memberId = c.req.param('id');
    const authHeader = c.req.header('Authorization');
    
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { error } = await supabase
      .from('directory_members')
      .delete()
      .eq('id', memberId);

    if (error) throw error;

    return c.json({ success: true, message: 'Member deleted' });

  } catch (error) {
    console.error('❌ Error deleting member:', error);
    return c.json({ success: false, error: 'Failed to delete member' }, 500);
  }
});

// ============================================================================
// DASHBOARD STATS
// ============================================================================

app.on("GET", routes("/admin/stats"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    // Get counts
    const { count: totalUsers } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true });

    const { count: pendingMentors } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('mentor_application_status', 'pending');

    const { count: pendingMentees } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('mentee_application_status', 'pending');

    const { count: approvedMentors } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('mentor_application_status', 'approved');

    const { count: approvedMentees } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('mentee_application_status', 'approved');

    const { count: communityMembers } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('role', 'member');

    const { count: directoryMembers } = await supabase
      .from('directory_members')
      .select('*', { count: 'exact', head: true });

    return c.json({
      success: true,
      stats: {
        totalUsers: totalUsers || 0,
        pendingMentors: pendingMentors || 0,
        pendingMentees: pendingMentees || 0,
        approvedMentors: approvedMentors || 0,
        approvedMentees: approvedMentees || 0,
        communityMembers: communityMembers || 0,
        directoryMembers: directoryMembers || 0
      }
    });

  } catch (error) {
    console.error('❌ Error fetching stats:', error);
    return c.json({ success: false, error: 'Failed to fetch stats' }, 500);
  }
});

// Get platform settings
app.on("GET", routes("/admin/settings"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { data, error } = await supabase
      .from('platform_settings')
      .select('settings')
      .eq('id', 'default')
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      const { data: inserted, error: insertError } = await supabase
        .from('platform_settings')
        .insert({ id: 'default', settings: DEFAULT_PLATFORM_SETTINGS })
        .select('settings')
        .single();

      if (insertError) throw insertError;
      return c.json({ success: true, settings: inserted.settings });
    }

    return c.json({
      success: true,
      settings: { ...DEFAULT_PLATFORM_SETTINGS, ...data.settings }
    });

  } catch (error) {
    console.error('❌ Error fetching settings:', error);
    return c.json({ success: false, error: 'Failed to fetch settings' }, 500);
  }
});

// Update platform settings
app.on("PUT", routes("/admin/settings"), async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();

    const { data: existing, error: existingError } = await supabase
      .from('platform_settings')
      .select('settings')
      .eq('id', 'default')
      .maybeSingle();

    if (existingError) throw existingError;

    const settings = {
      ...DEFAULT_PLATFORM_SETTINGS,
      ...(existing?.settings || {}),
      ...(body.settings || {})
    };

    let data: any = null;
    let error: any = null;

    // Some environments may not have `updated_at` on platform_settings.
    ({ data, error } = await supabase
      .from('platform_settings')
      .upsert({
        id: 'default',
        settings,
        updated_at: new Date().toISOString()
      })
      .select('settings')
      .single());

    if (error && String(error.message || '').toLowerCase().includes('updated_at')) {
      ({ data, error } = await supabase
        .from('platform_settings')
        .upsert({ id: 'default', settings })
        .select('settings')
        .single());
    }

    if (error) throw error;

    return c.json({
      success: true,
      settings: data.settings,
      message: 'Settings saved'
    });

  } catch (error) {
    console.error('❌ Error updating settings:', error);
    return c.json({ success: false, error: 'Failed to update settings' }, 500);
  }
});

// ============================================================================
// CONTACT FORM ENDPOINT
// ============================================================================

// Submit contact form
app.on("POST", routes("/contact"), async (c) => {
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

// ============================================================================
// GOOGLE DRIVE - TESTIMONIAL VIDEOS
// ============================================================================

const TESTIMONIALS_FOLDER_ID = '1vxVVFYMNRsw4YYKz3RjXPPwJOblZ5lhj';
const YOUTUBE_API_KEY = 'AIzaSyBKe4rXViYFp25pemj84bSUkPDaRXeQ6AI';

// Get Google Drive access token
async function getAccessToken(): Promise<string> {
  const credentialsJson = Deno.env.get('GOOGLE_SHEETS_CREDENTIALS');
  if (!credentialsJson) throw new Error('Credentials not configured');
  
  const credentials = JSON.parse(credentialsJson);
  const now = Math.floor(Date.now() / 1000);
  const claim = {
    iss: credentials.client_email,
    scope: 'https://www.googleapis.com/auth/drive.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now
  };

  const header = { alg: 'RS256', typ: 'JWT' };
  const pemContents = credentials.private_key
    .replace('-----BEGIN PRIVATE KEY-----', '')
    .replace('-----END PRIVATE KEY-----', '')
    .replace(/\s/g, '');
  
  const binaryKey = Uint8Array.from(atob(pemContents), c => c.charCodeAt(0));
  const cryptoKey = await crypto.subtle.importKey('pkcs8', binaryKey, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  
  const headerB64 = btoa(JSON.stringify(header)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  const claimB64 = btoa(JSON.stringify(claim)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  const signatureInput = `${headerB64}.${claimB64}`;
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', cryptoKey, new TextEncoder().encode(signatureInput));
  const signatureB64 = btoa(String.fromCharCode(...new Uint8Array(signature))).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  const jwt = `${signatureInput}.${signatureB64}`;
  
  const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`
  });
  
  const tokenData = await tokenResponse.json();
  return tokenData.access_token;
}

// Proxy Google Drive poster images through the backend so the browser does not
// depend on direct Drive hotlinking behavior for private or rate-limited files.
app.get("/make-server-929e102c/image-proxy/:fileId", async (c) => {
  try {
    const fileId = c.req.param('fileId');
    const accessToken = await getAccessToken();
    const imageResponse = await fetch(
      `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (!imageResponse.ok) {
      const errorText = await imageResponse.text();
      console.error('❌ Image proxy error:', imageResponse.status, errorText);
      return c.json({ error: 'Failed to fetch image' }, 500);
    }

    const imageBuffer = await imageResponse.arrayBuffer();
    c.header('Access-Control-Allow-Origin', '*');
    c.header('Cache-Control', 'public, max-age=3600');

    return new Response(imageBuffer, {
      headers: {
        'Content-Type': imageResponse.headers.get('Content-Type') || 'image/jpeg',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    console.error('❌ Image proxy error:', error);
    return c.json({
      error: error instanceof Error ? error.message : 'Failed to proxy image',
    }, 500);
  }
});

// Format duration from milliseconds
function formatDurationMs(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours > 0) {
    return `${hours}:${mins.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${mins}:${seconds.toString().padStart(2, '0')}`;
}

// Testimonial Videos OPTIONS endpoint
app.options("/make-server-929e102c/testimonial-videos", (c) => {
  c.header("Access-Control-Allow-Origin", "*");
  c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  c.header("Access-Control-Max-Age", "600");
  return c.text("", 204);
});

// Testimonial Videos endpoint - Fetch videos from Google Drive (PUBLIC - NO AUTH NEEDED)
app.get("/make-server-929e102c/testimonial-videos", async (c) => {
  try {
    console.log('🎬 GET /testimonial-videos - Fetching testimonial videos from Google Drive');
    
    // No auth required - this is public content
    const accessToken = await getAccessToken();
    
    const response = await fetch(
      `https://www.googleapis.com/drive/v3/files?q='${TESTIMONIALS_FOLDER_ID}'+in+parents+and+mimeType+contains+'video/'&fields=files(id,name,mimeType,createdTime,videoMediaMetadata,thumbnailLink)`,
      { headers: { 'Authorization': `Bearer ${accessToken}` } }
    );
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Drive API error:', errorText);
      throw new Error(`Failed to fetch videos: ${errorText}`);
    }
    
    const data = await response.json();
    
    const videos = (data.files || []).map((file: any) => ({
      id: file.id,
      name: file.name,
      mimeType: file.mimeType,
      createdAt: file.createdTime,
      embedUrl: `https://drive.google.com/file/d/${file.id}/preview`,
      thumbnailUrl: file.thumbnailLink || `https://drive.google.com/thumbnail?id=${file.id}&sz=w400`,
      duration: file.videoMediaMetadata?.durationMillis 
        ? formatDurationMs(parseInt(file.videoMediaMetadata.durationMillis))
        : null
    }));
    
    console.log(`✅ Fetched ${videos.length} testimonial videos`);
    
    c.header("Access-Control-Allow-Origin", "*");
    c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    
    return c.json({ success: true, videos });
  } catch (error) {
    console.error('❌ Testimonial Videos Error:', error);
    
    c.header("Access-Control-Allow-Origin", "*");
    c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to fetch testimonial videos' 
    }, 500);
  }
});

// ============================================================================
// GOOGLE DRIVE - EVENT POSTERS
// ============================================================================

app.get("/make-server-929e102c/event-posters", async (c) => {
  try {
    const ARCHIVE_FOLDER_ID = '1zJcxzxfsQ9Vk38gpzmJ7bRKFakU1r-wC';
    
    const accessToken = await getAccessToken();

    const listFolder = async (folderId: string) => {
      const response = await fetch(
        `https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents&fields=files(id,name,mimeType,createdTime)&orderBy=name`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Drive API error:', response.status, errorText);
        throw new Error(`Drive API error: ${response.status} ${errorText}`);
      }
      
      const data = await response.json();
      return data.files || [];
    };

    const yearFolders = await listFolder(ARCHIVE_FOLDER_ID);
    
    const postersByYear: Record<string, Record<string, any[]>> = {};
    const years: string[] = [];

    for (const yearFolder of yearFolders) {
      if (yearFolder.mimeType !== 'application/vnd.google-apps.folder') continue;
      
      const year = yearFolder.name;
      years.push(year);
      postersByYear[year] = {};

      const monthFolders = await listFolder(yearFolder.id);

      for (const monthFolder of monthFolders) {
        if (monthFolder.mimeType !== 'application/vnd.google-apps.folder') continue;
        
        const month = monthFolder.name;
        const posterFiles = await listFolder(monthFolder.id);

        const posters = posterFiles
          .filter(file => 
            file.mimeType?.startsWith('image/') || 
            file.name?.match(/\.(jpg|jpeg|png|gif|webp)$/i)
          )
          .map(file => ({
            id: file.id,
            name: file.name,
            imageUrl: `https://drive.google.com/uc?export=view&id=${file.id}`,
            thumbnailUrl: `https://drive.google.com/thumbnail?id=${file.id}&sz=w400`,
            downloadUrl: `https://drive.google.com/uc?export=download&id=${file.id}`,
            createdAt: file.createdTime,
            year: year,
            month: month,
          }));

        if (posters.length > 0) {
          postersByYear[year][month] = posters;
        }
      }
    }

    console.log(`✅ Fetched event posters for ${years.length} years`);

    c.header("Access-Control-Allow-Origin", "*");
    c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    
    return c.json({ 
      success: true, 
      postersByYear,
      years: years.sort().reverse()
    });
  } catch (error) {
    console.error('❌ Event Posters Error:', error);
    
    c.header("Access-Control-Allow-Origin", "*");
    c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to fetch event posters' 
    }, 500);
  }
});

// Export for Deno
Deno.serve(app.fetch);
