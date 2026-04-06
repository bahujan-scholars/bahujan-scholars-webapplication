// ============================================================================
// BAHUJAN SCHOLARS - COMPLETE BACKEND
// Authentication + YouTube + Google Drive + Directory Management
// ============================================================================

import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as bcrypt from "https://deno.land/x/bcrypt@v0.4.1/mod.ts";

const app = new Hono();

// Supabase client
const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// YouTube & Google Drive config
const YOUTUBE_API_KEY = 'AIzaSyBKe4rXViYFp25pemj84bSUkPDaRXeQ6AI';
const CHANNEL_HANDLE = '@BahujanScholars-up6ek';
const TESTIMONIALS_FOLDER_ID = '1vxVVFYMNRsw4YYKz3RjXPPwJOblZ5lhj';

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
      return null;
    }
    return payload.userId;
  } catch {
    return null;
  }
}

// Send email notification
async function sendEmail(to: string, subject: string, html: string) {
  console.log(`📧 Email to ${to}: ${subject}`);
  console.log(html);
}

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

// Format ISO 8601 duration
function formatDuration(duration: string): string {
  const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
  if (!match) return '0:00';
  
  const hours = (match[1] || '').replace('H', '');
  const minutes = (match[2] || '').replace('M', '');
  const seconds = (match[3] || '').replace('S', '');
  
  if (hours) {
    return `${hours}:${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`;
  } else if (minutes) {
    return `${minutes}:${seconds.padStart(2, '0')}`;
  } else {
    return `0:${seconds.padStart(2, '0')}`;
  }
}

// Format view count
function formatViewCount(count: string): string {
  const num = parseInt(count);
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return count;
}

// Format duration from milliseconds
function formatDurationMs(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// ============================================================================
// HEALTH CHECK
// ============================================================================

app.get("/make-server-929e102c/health", (c) => {
  return c.json({ 
    status: 'ok',
    timestamp: new Date().toISOString(),
    services: ['auth', 'youtube', 'google-drive', 'admin', 'directory']
  });
});

app.get("/health", (c) => {
  return c.json({ 
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

// ============================================================================
// AUTHENTICATION ENDPOINTS
// ============================================================================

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
      educationLevel,
      subjectOfDegree,
      occupation,
      institution,
      hasInternationalExperience,
      internationalExperienceDetails,
      motivation,
      suggestedMentors,
      discipline,
      areaOfStudy,
      careerGoals,
      mentorshipNeeds,
      location,
      documents
    } = body;

    console.log('📝 Signup attempt:', { email, role });

    if (!email || !password) {
      return c.json({ success: false, error: 'Email and password are required' }, 400);
    }

    if (!firstName || !lastName) {
      return c.json({ success: false, error: 'First name and last name are required' }, 400);
    }

    const { data: existingUser } = await supabase
      .from('users')
      .select('id, email')
      .eq('email', email.toLowerCase())
      .single();

    if (existingUser) {
      return c.json({ success: false, error: 'User with this email already exists' }, 409);
    }

    const passwordHash = await bcrypt.hash(password);
    const menteeStatus = role === 'mentee' ? 'pending' : 'none';
    const mentorStatus = role === 'mentor' ? 'pending' : 'none';

    const { data: newUser, error: userError } = await supabase
      .from('users')
      .insert({
        email: email.toLowerCase(),
        password_hash: passwordHash,
        name: `${firstName} ${lastName}`,
        first_name: firstName,
        last_name: lastName,
        role: role,
        profile_complete: role === 'member',
        mentee_application_status: menteeStatus,
        mentor_application_status: mentorStatus,
      })
      .select()
      .single();

    if (userError) {
      console.error('❌ User creation error:', userError);
      return c.json({ success: false, error: 'Failed to create user account' }, 500);
    }

    if (role === 'mentor') {
      await supabase.from('mentor_profiles').insert({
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

      await sendEmail('admin@bahujanscholars.org', 'New Mentor Application',
        `<p>New mentor application from ${firstName} ${lastName} (${email})</p>`);
    }

    if (role === 'mentee') {
      await supabase.from('mentee_profiles').insert({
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

      await sendEmail('admin@bahujanscholars.org', 'New Mentee Application',
        `<p>New mentee application from ${firstName} ${lastName} (${email})</p>`);
    }

    if (role === 'member') {
      await supabase.from('directory_members').insert({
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

    const token = generateToken(newUser.id);

    await supabase.from('user_sessions').insert({
      user_id: newUser.id,
      token: token,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    });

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
    return c.json({ success: false, error: 'An error occurred during signup' }, 500);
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

    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email.toLowerCase())
      .single();

    if (userError || !user) {
      return c.json({ success: false, error: 'Invalid email or password' }, 401);
    }

    const isValidPassword = await bcrypt.compare(password, user.password_hash);

    if (!isValidPassword) {
      return c.json({ success: false, error: 'Invalid email or password' }, 401);
    }

    if (!user.is_active) {
      return c.json({ success: false, error: 'Account is deactivated' }, 403);
    }

    const token = generateToken(user.id);

    await supabase.from('user_sessions').insert({
      user_id: user.id,
      token: token,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    });

    await supabase.from('users')
      .update({ last_login: new Date().toISOString() })
      .eq('id', user.id);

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
    return c.json({ success: false, error: 'An error occurred during login' }, 500);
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

    const { data: session } = await supabase
      .from('user_sessions')
      .select('*')
      .eq('token', token)
      .eq('user_id', userId)
      .single();

    if (!session) {
      return c.json({ success: false, error: 'Session not found' }, 401);
    }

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
// YOUTUBE API ENDPOINTS
// ============================================================================

// YouTube Videos Endpoint
app.get("/make-server-929e102c/youtube/videos", async (c) => {
  try {
    const maxResults = c.req.query('maxResults') || '20';
    
    let channelId = null;
    
    // Try forHandle
    try {
      const channelResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/channels?part=id,snippet&forHandle=BahujanScholars-up6ek&key=${YOUTUBE_API_KEY}`
      );
      const channelData = await channelResponse.json();
      if (channelData.items && channelData.items.length > 0) {
        channelId = channelData.items[0].id;
      }
    } catch (e) {
      console.log('forHandle method failed');
    }
    
    // Try forUsername
    if (!channelId) {
      try {
        const channelResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/channels?part=id,snippet&forUsername=BahujanScholars-up6ek&key=${YOUTUBE_API_KEY}`
        );
        const channelData = await channelResponse.json();
        if (channelData.items && channelData.items.length > 0) {
          channelId = channelData.items[0].id;
        }
      } catch (e) {
        console.log('forUsername method failed');
      }
    }
    
    // Try search
    if (!channelId) {
      const searchResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=Bahujan+Scholars&type=channel&key=${YOUTUBE_API_KEY}`
      );
      const searchData = await searchResponse.json();
      if (searchData.items && searchData.items.length > 0) {
        channelId = searchData.items[0].snippet.channelId;
      }
    }
    
    if (!channelId) {
      throw new Error('Could not find channel');
    }
    
    console.log('Found channel ID:', channelId);
    
    const searchResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&maxResults=${maxResults}&order=date&type=video&key=${YOUTUBE_API_KEY}`
    );
    
    if (!searchResponse.ok) {
      throw new Error('Failed to fetch videos from channel');
    }
    
    const searchData = await searchResponse.json();
    
    if (!searchData.items || searchData.items.length === 0) {
      return c.json({ success: true, videos: [] });
    }
    
    const videoIds = searchData.items.map((item: any) => item.id.videoId).join(',');
    
    const videosResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&id=${videoIds}&key=${YOUTUBE_API_KEY}`
    );
    
    if (!videosResponse.ok) {
      throw new Error('Failed to fetch video details');
    }
    
    const videosData = await videosResponse.json();
    
    const videos = videosData.items.map((video: any) => ({
      id: video.id,
      title: video.snippet.title,
      description: video.snippet.description,
      thumbnail: video.snippet.thumbnails.medium.url,
      thumbnailHigh: video.snippet.thumbnails.high?.url || video.snippet.thumbnails.medium.url,
      publishedAt: video.snippet.publishedAt,
      duration: formatDuration(video.contentDetails.duration),
      viewCount: formatViewCount(video.statistics.viewCount),
      likeCount: video.statistics.likeCount || '0',
      videoUrl: `https://www.youtube.com/watch?v=${video.id}`
    }));
    
    return c.json({ success: true, videos });
    
  } catch (error) {
    console.error('YouTube API Error:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to fetch YouTube videos' 
    }, 500);
  }
});

// ============================================================================
// GOOGLE DRIVE - TESTIMONIAL VIDEOS
// ============================================================================

app.options("/make-server-929e102c/testimonial-videos", (c) => {
  c.header("Access-Control-Allow-Origin", "*");
  c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  c.header("Access-Control-Max-Age", "600");
  return c.text("", 204);
});

app.get("/make-server-929e102c/testimonial-videos", async (c) => {
  try {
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
    
    c.header("Access-Control-Allow-Origin", "*");
    c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    
    return c.json({ success: true, videos });
  } catch (error) {
    console.error('Testimonial Videos Error:', error);
    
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

    years.sort((a, b) => parseInt(b) - parseInt(a));

    return c.json({
      success: true,
      postersByYear,
      availableYears: years,
      totalYears: years.length,
      message: `Found ${years.length} years with event posters`,
    });

  } catch (error) {
    console.error('Event posters error:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to fetch event posters' 
    }, 500);
  }
});

// ============================================================================
// ADMIN ENDPOINTS
// ============================================================================

app.get("/make-server-929e102c/admin/pending-mentors", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { data: mentors, error } = await supabase
      .from('users')
      .select(`*, mentor_profiles (*)`)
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

app.get("/make-server-929e102c/admin/pending-mentees", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { data: mentees, error } = await supabase
      .from('users')
      .select(`*, mentee_profiles (*)`)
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

app.post("/make-server-929e102c/admin/approve-mentor/:id", async (c) => {
  try {
    const userId = c.req.param('id');
    const authHeader = c.req.header('Authorization');
    
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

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

    await supabase.from('mentor_profiles')
      .update({ approved_date: new Date().toISOString() })
      .eq('user_id', userId);

    await supabase.from('directory_members').insert({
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

    await sendEmail(user.email, 'Mentor Application Approved',
      `<h2>Congratulations!</h2><p>Your mentor application has been approved. You can now log in to access your dashboard.</p>`);

    console.log('✅ Mentor approved:', userId);

    return c.json({ success: true, message: 'Mentor approved successfully' });

  } catch (error) {
    console.error('❌ Error approving mentor:', error);
    return c.json({ success: false, error: 'Failed to approve mentor' }, 500);
  }
});

app.post("/make-server-929e102c/admin/reject-mentor/:id", async (c) => {
  try {
    const userId = c.req.param('id');
    const body = await c.req.json();
    const { reason } = body;
    
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { data: user, error: updateError } = await supabase
      .from('users')
      .update({ mentor_application_status: 'rejected' })
      .eq('id', userId)
      .select()
      .single();

    if (updateError) throw updateError;

    await supabase.from('mentor_profiles').update({ 
      rejected_date: new Date().toISOString(),
      rejection_reason: reason || 'Application did not meet requirements'
    }).eq('user_id', userId);

    await sendEmail(user.email, 'Mentor Application Update',
      `<h2>Application Status</h2><p>Thank you for your interest in becoming a mentor. After careful review, we are unable to approve your application at this time.</p><p>Reason: ${reason || 'Did not meet requirements'}</p>`);

    console.log('✅ Mentor rejected:', userId);

    return c.json({ success: true, message: 'Mentor rejected' });

  } catch (error) {
    console.error('❌ Error rejecting mentor:', error);
    return c.json({ success: false, error: 'Failed to reject mentor' }, 500);
  }
});

app.post("/make-server-929e102c/admin/approve-mentee/:id", async (c) => {
  try {
    const userId = c.req.param('id');
    const authHeader = c.req.header('Authorization');
    
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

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

    await supabase.from('mentee_profiles')
      .update({ approved_date: new Date().toISOString() })
      .eq('user_id', userId);

    await supabase.from('directory_members').insert({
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

    await sendEmail(user.email, 'Scholar Application Approved',
      `<h2>Congratulations!</h2><p>Your scholar application has been approved. You can now log in to access your dashboard and will be matched with a mentor soon.</p>`);

    console.log('✅ Mentee approved:', userId);

    return c.json({ success: true, message: 'Mentee approved successfully' });

  } catch (error) {
    console.error('❌ Error approving mentee:', error);
    return c.json({ success: false, error: 'Failed to approve mentee' }, 500);
  }
});

app.post("/make-server-929e102c/admin/reject-mentee/:id", async (c) => {
  try {
    const userId = c.req.param('id');
    const body = await c.req.json();
    const { reason } = body;
    
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { data: user, error: updateError } = await supabase
      .from('users')
      .update({ mentee_application_status: 'rejected' })
      .eq('id', userId)
      .select()
      .single();

    if (updateError) throw updateError;

    await supabase.from('mentee_profiles').update({ 
      rejected_date: new Date().toISOString(),
      rejection_reason: reason || 'Application did not meet requirements'
    }).eq('user_id', userId);

    await sendEmail(user.email, 'Scholar Application Update',
      `<h2>Application Status</h2><p>Thank you for your interest in the scholar program. After careful review, we are unable to approve your application at this time.</p><p>Reason: ${reason || 'Did not meet requirements'}</p>`);

    console.log('✅ Mentee rejected:', userId);

    return c.json({ success: true, message: 'Mentee rejected' });

  } catch (error) {
    console.error('❌ Error rejecting mentee:', error);
    return c.json({ success: false, error: 'Failed to reject mentee' }, 500);
  }
});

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

app.post("/make-server-929e102c/admin/import-directory", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const body = await c.req.json();
    const { members } = body;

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

app.get("/make-server-929e102c/admin/stats", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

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
// DIRECTORY ENDPOINTS
// ============================================================================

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
// SERVE THE APP
// ============================================================================

Deno.serve(app.fetch);
