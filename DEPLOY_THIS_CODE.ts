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

// Send email notification (placeholder - integrate with your email service)
async function sendEmail(to: string, subject: string, html: string) {
  // TODO: Integrate with email service (SendGrid, Mailgun, etc.)
  console.log(`📧 Email to ${to}: ${subject}`);
  console.log(html);
}

// ============================================================================
// AUTHENTICATION ENDPOINTS
// ============================================================================

// Health check
app.get("/make-server-929e102c/health", (c) => {
  return c.json({ 
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

// Signup endpoint
app.post("/make-server-929e102c/signup", async (c) => {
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
    const passwordHash = await bcrypt.hash(password);

    // Determine application status based on role
    const menteeStatus = role === 'mentee' ? 'pending' : 'none';
    const mentorStatus = role === 'mentor' ? 'pending' : 'none';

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
        profile_complete: role === 'member', // Members are complete immediately
        mentee_application_status: menteeStatus,
        mentor_application_status: mentorStatus,
      })
      .select()
      .single();

    if (userError) {
      console.error('❌ User creation error:', userError);
      return c.json({ success: false, error: 'Failed to create user account' }, 500);
    }

    // Create mentor profile if mentor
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

      // Send email to admin
      await sendEmail(
        'admin@bahujanscholars.org',
        'New Mentor Application',
        `<p>New mentor application from ${firstName} ${lastName} (${email})</p>`
      );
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

      // Send email to admin
      await sendEmail(
        'admin@bahujanscholars.org',
        'New Mentee Application',
        `<p>New mentee application from ${firstName} ${lastName} (${email})</p>`
      );
    }

    // Create directory entry for approved members
    if (role === 'member') {
      await supabase
        .from('directory_members')
        .insert({
          user_id: newUser.id,
          first_name: firstName,
          last_name: lastName,
          email: email.toLowerCase(),
          area_of_work: 'Community Member',
          current_role: 'Community Member',
          organization: 'Bahujan Scholars',
          comment: '',
          member_role: 'member',
          is_visible: true
        });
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
      error: 'An error occurred during signup' 
    }, 500);
  }
});

// Login endpoint
app.post("/make-server-929e102c/login", async (c) => {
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
app.get("/make-server-929e102c/verify", async (c) => {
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

// ============================================================================
// ADMIN ENDPOINTS
// ============================================================================

// Get pending mentors
app.get("/make-server-929e102c/admin/pending-mentors", async (c) => {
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
app.get("/make-server-929e102c/admin/pending-mentees", async (c) => {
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
app.post("/make-server-929e102c/admin/approve-mentor/:id", async (c) => {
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

    // Add to directory
    await supabase
      .from('directory_members')
      .insert({
        user_id: userId,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        area_of_work: 'Mentorship',
        current_role: 'Mentor',
        organization: 'Bahujan Scholars',
        comment: 'Approved mentor in the Bahujan Scholars program',
        member_role: 'mentor',
        is_visible: true
      });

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
app.post("/make-server-929e102c/admin/reject-mentor/:id", async (c) => {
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
app.post("/make-server-929e102c/admin/approve-mentee/:id", async (c) => {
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

    // Add to directory
    await supabase
      .from('directory_members')
      .insert({
        user_id: userId,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        area_of_work: 'Graduate Studies',
        current_role: 'Scholar',
        organization: 'Bahujan Scholars',
        comment: 'Approved scholar in the Bahujan Scholars program',
        member_role: 'mentee',
        is_visible: true
      });

    // Send approval email
    await sendEmail(
      user.email,
      'Scholar Application Approved',
      `<h2>Congratulations!</h2><p>Your scholar application has been approved. You can now log in to access your dashboard and will be matched with a mentor soon.</p>`
    );

    console.log('✅ Mentee approved:', userId);

    return c.json({ success: true, message: 'Mentee approved successfully' });

  } catch (error) {
    console.error('❌ Error approving mentee:', error);
    return c.json({ success: false, error: 'Failed to approve mentee' }, 500);
  }
});

// Reject mentee
app.post("/make-server-929e102c/admin/reject-mentee/:id", async (c) => {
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

    // Send rejection email
    await sendEmail(
      user.email,
      'Scholar Application Update',
      `<h2>Application Status</h2><p>Thank you for your interest in the scholar program. After careful review, we are unable to approve your application at this time.</p><p>Reason: ${reason || 'Did not meet requirements'}</p>`
    );

    console.log('✅ Mentee rejected:', userId);

    return c.json({ success: true, message: 'Mentee rejected' });

  } catch (error) {
    console.error('❌ Error rejecting mentee:', error);
    return c.json({ success: false, error: 'Failed to reject mentee' }, 500);
  }
});

// Get all users for admin
app.get("/make-server-929e102c/admin/users", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { data: users, error } = await supabase
      .from('users')
      .select('id, email, name, first_name, last_name, role, created_at, mentee_application_status, mentor_application_status, is_active')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return c.json({ success: true, users });

  } catch (error) {
    console.error('❌ Error fetching users:', error);
    return c.json({ success: false, error: 'Failed to fetch users' }, 500);
  }
});

// Import directory members from CSV
app.post("/make-server-929e102c/admin/import-directory", async (c) => {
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

    for (const member of members) {
      try {
        const { firstName, lastName, email, areaOfWork, currentRole, organization, comment, role } = member;

        // Check for duplicates (same name AND same email)
        const { data: existing } = await supabase
          .from('directory_members')
          .select('id')
          .eq('email', email.toLowerCase())
          .eq('first_name', firstName)
          .eq('last_name', lastName)
          .single();

        if (existing) {
          results.skipped++;
          console.log(`⏭️  Skipped duplicate: ${firstName} ${lastName} (${email})`);
          continue;
        }

        // Insert new directory member
        const { error: insertError } = await supabase
          .from('directory_members')
          .insert({
            first_name: firstName,
            last_name: lastName,
            email: email.toLowerCase(),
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

// ============================================================================
// DIRECTORY ENDPOINTS
// ============================================================================

// Get directory members
app.get("/make-server-929e102c/directory", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { data: members, error } = await supabase
      .from('directory_members')
      .select('*')
      .eq('is_visible', true)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return c.json({ success: true, members });

  } catch (error) {
    console.error('❌ Error fetching directory:', error);
    return c.json({ success: false, error: 'Failed to fetch directory' }, 500);
  }
});

// Get single directory member
app.get("/make-server-929e102c/directory/:id", async (c) => {
  try {
    const memberId = c.req.param('id');
    const authHeader = c.req.header('Authorization');
    
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { data: member, error } = await supabase
      .from('directory_members')
      .select('*')
      .eq('id', memberId)
      .single();

    if (error) throw error;

    return c.json({ success: true, member });

  } catch (error) {
    console.error('❌ Error fetching member:', error);
    return c.json({ success: false, error: 'Member not found' }, 404);
  }
});

// Update directory member
app.put("/make-server-929e102c/admin/directory/:id", async (c) => {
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
app.delete("/make-server-929e102c/admin/directory/:id", async (c) => {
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

app.get("/make-server-929e102c/admin/stats", async (c) => {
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

    return c.json({
      success: true,
      stats: {
        totalUsers: totalUsers || 0,
        pendingMentors: pendingMentors || 0,
        pendingMentees: pendingMentees || 0,
        approvedMentors: approvedMentors || 0,
        approvedMentees: approvedMentees || 0
      }
    });

  } catch (error) {
    console.error('❌ Error fetching stats:', error);
    return c.json({ success: false, error: 'Failed to fetch stats' }, 500);
  }
});

// ============================================================================
// SERVE THE APP
// ============================================================================

Deno.serve(app.fetch);
