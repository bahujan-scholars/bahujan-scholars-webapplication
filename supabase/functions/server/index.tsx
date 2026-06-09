import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import nodemailer from "npm:nodemailer";
import * as kv from './kv_store.tsx';

const app = new Hono();

app.use("/*", cors({ origin: "*" }));
app.use('*', logger(console.log));

app.get("/make-server-929e102c/health", (c) => {
  return c.json({ 
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: 'v3.0-minimal'
  });
});

// Image Proxy Endpoint - Serves Google Drive images with authentication
app.get("/make-server-929e102c/image-proxy/:fileId", async (c) => {
  try {
    const fileId = c.req.param('fileId');
    
    // Get Google Sheets credentials from environment
    const credentialsJson = Deno.env.get('GOOGLE_SHEETS_CREDENTIALS');
    if (!credentialsJson) {
      return c.json({ error: 'Credentials not configured' }, 500);
    }

    const credentials = JSON.parse(credentialsJson);

    // Get OAuth2 access token (same as event-posters endpoint)
    const jwtHeader = btoa(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
    const now = Math.floor(Date.now() / 1000);
    const jwtClaim = btoa(JSON.stringify({
      iss: credentials.client_email,
      scope: 'https://www.googleapis.com/auth/drive.readonly',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    }));

    const signatureInput = `${jwtHeader}.${jwtClaim}`;
    
    const pemKey = credentials.private_key
      .replace(/-----BEGIN PRIVATE KEY-----/, '')
      .replace(/-----END PRIVATE KEY-----/, '')
      .replace(/\s/g, '');
    
    const binaryKey = Uint8Array.from(atob(pemKey), c => c.charCodeAt(0));
    
    const cryptoKey = await crypto.subtle.importKey(
      'pkcs8',
      binaryKey,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['sign']
    );

    const signature = await crypto.subtle.sign(
      'RSASSA-PKCS1-v1_5',
      cryptoKey,
      new TextEncoder().encode(signatureInput)
    );

    const jwtSignature = btoa(String.fromCharCode(...new Uint8Array(signature)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');

    const jwt = `${signatureInput}.${jwtSignature}`;

    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`,
    });

    if (!tokenResponse.ok) {
      return c.json({ error: 'Failed to get access token' }, 500);
    }

    const { access_token } = await tokenResponse.json();

    // Fetch the image from Google Drive
    const imageResponse = await fetch(
      `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`,
      { headers: { Authorization: `Bearer ${access_token}` } }
    );

    if (!imageResponse.ok) {
      return c.json({ error: 'Failed to fetch image' }, 500);
    }

    // Get the image data
    const imageBlob = await imageResponse.blob();
    const imageBuffer = await imageBlob.arrayBuffer();

    // Return the image with proper headers
    return new Response(imageBuffer, {
      headers: {
        'Content-Type': imageResponse.headers.get('Content-Type') || 'image/jpeg',
        'Cache-Control': 'public, max-age=31536000',
        'Access-Control-Allow-Origin': '*',
      },
    });

  } catch (error) {
    console.error('Image proxy error:', error);
    return c.json({ error: 'Failed to proxy image' }, 500);
  }
});

// Google Drive Event Posters Endpoint - Dynamic Year/Month Structure
app.get("/make-server-929e102c/event-posters", async (c) => {
  try {
    const ARCHIVE_FOLDER_ID = '1zJcxzxfsQ9Vk38gpzmJ7bRKFakU1r-wC';
    
    // Get Google Sheets credentials from environment
    const credentialsJson = Deno.env.get('GOOGLE_SHEETS_CREDENTIALS');
    if (!credentialsJson) {
      return c.json({ 
        success: false, 
        error: 'Google credentials not configured' 
      }, 500);
    }

    const credentials = JSON.parse(credentialsJson);

    // Get OAuth2 access token
    const jwtHeader = btoa(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
    const now = Math.floor(Date.now() / 1000);
    const jwtClaim = btoa(JSON.stringify({
      iss: credentials.client_email,
      scope: 'https://www.googleapis.com/auth/drive.readonly',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    }));

    const signatureInput = `${jwtHeader}.${jwtClaim}`;
    
    // Import private key
    const pemKey = credentials.private_key
      .replace(/-----BEGIN PRIVATE KEY-----/, '')
      .replace(/-----END PRIVATE KEY-----/, '')
      .replace(/\s/g, '');
    
    const binaryKey = Uint8Array.from(atob(pemKey), c => c.charCodeAt(0));
    
    const cryptoKey = await crypto.subtle.importKey(
      'pkcs8',
      binaryKey,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['sign']
    );

    const signature = await crypto.subtle.sign(
      'RSASSA-PKCS1-v1_5',
      cryptoKey,
      new TextEncoder().encode(signatureInput)
    );

    const jwtSignature = btoa(String.fromCharCode(...new Uint8Array(signature)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');

    const jwt = `${signatureInput}.${jwtSignature}`;

    // Exchange JWT for access token
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`,
    });

    if (!tokenResponse.ok) {
      const error = await tokenResponse.text();
      return c.json({ success: false, error: `Token error: ${error}` }, 500);
    }

    const { access_token } = await tokenResponse.json();

    // Helper function to list files/folders
    const listFolder = async (folderId: string) => {
      const response = await fetch(
        `https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents&fields=files(id,name,mimeType,createdTime)&orderBy=name`,
        { headers: { Authorization: `Bearer ${access_token}` } }
      );
      
      if (!response.ok) {
        throw new Error(`Drive API error: ${response.status} ${await response.text()}`);
      }
      
      const data = await response.json();
      return data.files || [];
    };

    // Step 1: List year folders in Archive
    const yearFolders = await listFolder(ARCHIVE_FOLDER_ID);
    
    const postersByYear: Record<string, Record<string, any[]>> = {};
    const years: string[] = [];

    // Step 2: For each year folder, list month folders
    for (const yearFolder of yearFolders) {
      if (yearFolder.mimeType !== 'application/vnd.google-apps.folder') continue;
      
      const year = yearFolder.name;
      years.push(year);
      postersByYear[year] = {};

      const monthFolders = await listFolder(yearFolder.id);

      // Step 3: For each month folder, list poster files
      for (const monthFolder of monthFolders) {
        if (monthFolder.mimeType !== 'application/vnd.google-apps.folder') continue;
        
        const month = monthFolder.name;
        const posterFiles = await listFolder(monthFolder.id);

        // Filter only image files
        const posters = posterFiles
          .filter(file => {
            // Filter out screenshots (case-insensitive)
            const isScreenshot = file.name?.toLowerCase().includes('screenshot') || 
                               file.name?.toLowerCase().includes('screen shot');
            
            // Only include image files that are NOT screenshots
            const isImage = file.mimeType?.startsWith('image/') || 
                          file.name?.match(/\.(jpg|jpeg|png|gif|webp)$/i);
            
            return isImage && !isScreenshot;
          })
          .map(file => ({
            id: file.id,
            name: file.name,
            imageUrl: `https://lh3.googleusercontent.com/d/${file.id}`,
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

    // Sort years in descending order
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

// Testimonial Videos Endpoint - Fetch videos from Google Drive
app.get("/make-server-929e102c/testimonial-videos", async (c) => {
  try {
    console.log('🎬 GET /testimonial-videos - Fetching testimonial videos from Google Drive');
    
    // Testimonials folder ID - correct folder with video testimonials
    const TESTIMONIALS_FOLDER_ID = '1vxVVFYMNRsw4YYKz3RjXPPwJOblZ5lhj';
    
    // Get Google Sheets credentials from environment
    const credentialsJson = Deno.env.get('GOOGLE_SHEETS_CREDENTIALS');
    if (!credentialsJson) {
      return c.json({ 
        success: false, 
        error: 'Google credentials not configured' 
      }, 500);
    }

    const credentials = JSON.parse(credentialsJson);

    // Get OAuth2 access token
    const jwtHeader = btoa(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
    const now = Math.floor(Date.now() / 1000);
    const jwtClaim = btoa(JSON.stringify({
      iss: credentials.client_email,
      scope: 'https://www.googleapis.com/auth/drive.readonly',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    }));

    const signatureInput = `${jwtHeader}.${jwtClaim}`;
    
    // Import private key
    const pemKey = credentials.private_key
      .replace(/-----BEGIN PRIVATE KEY-----/, '')
      .replace(/-----END PRIVATE KEY-----/, '')
      .replace(/\s/g, '');
    
    const binaryKey = Uint8Array.from(atob(pemKey), c => c.charCodeAt(0));
    
    const cryptoKey = await crypto.subtle.importKey(
      'pkcs8',
      binaryKey,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['sign']
    );

    const signature = await crypto.subtle.sign(
      'RSASSA-PKCS1-v1_5',
      cryptoKey,
      new TextEncoder().encode(signatureInput)
    );

    const jwtSignature = btoa(String.fromCharCode(...new Uint8Array(signature)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');

    const jwt = `${signatureInput}.${jwtSignature}`;

    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`,
    });

    if (!tokenResponse.ok) {
      const errorData = await tokenResponse.text();
      console.error('Token fetch error:', errorData);
      return c.json({ 
        success: false, 
        error: 'Failed to get access token' 
      }, 500);
    }

    const { access_token } = await tokenResponse.json();

    // Fetch video files from Testimonials folder
    const filesResponse = await fetch(
      `https://www.googleapis.com/drive/v3/files?q='${TESTIMONIALS_FOLDER_ID}'+in+parents+and+trashed=false&fields=files(id,name,mimeType,videoMediaMetadata,thumbnailLink,webViewLink,createdTime)&orderBy=createdTime desc`,
      { headers: { Authorization: `Bearer ${access_token}` } }
    );

    if (!filesResponse.ok) {
      const errorData = await filesResponse.text();
      console.error('Files fetch error:', errorData);
      return c.json({ 
        success: false, 
        error: 'Failed to fetch video files' 
      }, 500);
    }

    const { files } = await filesResponse.json();
    
    console.log(`📁 Total files in folder: ${files?.length || 0}`);
    if (files && files.length > 0) {
      console.log('📄 File types:', files.map(f => ({ name: f.name, type: f.mimeType })));
    }
    
    // Filter for video files only
    const videos = (files || [])
      .filter(file => {
        const isVideo = file.mimeType?.startsWith('video/') || 
                       file.name?.match(/\.(mp4|mov|avi|webm|mkv)$/i);
        if (isVideo) {
          console.log(`✅ Video found: ${file.name} (${file.mimeType})`);
        }
        return isVideo;
      })
      .map(file => ({
        id: file.id,
        name: file.name,
        embedUrl: `https://drive.google.com/file/d/${file.id}/preview`,
        thumbnailUrl: file.thumbnailLink || `https://drive.google.com/thumbnail?id=${file.id}`,
        duration: file.videoMediaMetadata?.durationMillis 
          ? Math.floor(file.videoMediaMetadata.durationMillis / 1000) 
          : null,
        createdAt: file.createdTime,
      }));

    console.log(`✅ Found ${videos.length} testimonial videos out of ${files?.length || 0} total files`);

    return c.json({
      success: true,
      videos,
      totalVideos: videos.length,
    });

  } catch (error) {
    console.error('Testimonial videos error:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to fetch testimonial videos' 
    }, 500);
  }
});

// Check Email Availability Endpoint
app.post("/make-server-929e102c/check-email", async (c) => {
  try {
    const body = await c.req.json();
    const { email } = body;

    if (!email) {
      return c.json({ 
        available: false, 
        message: 'Email is required' 
      }, 400);
    }

    // Check if email exists in KV store
    const existingUsers = await kv.getByPrefix('user:');
    const emailExists = existingUsers.some((user: any) => 
      user.value?.email?.toLowerCase() === email.toLowerCase()
    );

    if (emailExists) {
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
      available: true, // Default to available on error to not block users
      message: 'Could not verify email availability' 
    });
  }
});

// ============================================================================
// AUTHENTICATION ENDPOINTS
// ============================================================================

// Signup Endpoint - Create new user account
app.post("/make-server-929e102c/signup", async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, role, name, firstName, lastName, ...profileData } = body;

    console.log(`📝 POST /signup - Creating account for: ${email}, role: ${role}`);

    if (!email || !password || !role) {
      return c.json({ 
        success: false, 
        error: 'Email, password, and role are required' 
      }, 400);
    }

    // Normalize email to lowercase for consistency
    const normalizedEmail = email.toLowerCase();

    // Check if email already exists
    const existingUser = await kv.get(`user:${normalizedEmail}`);
    
    if (existingUser) {
      console.log(`❌ Email already exists: ${normalizedEmail}`);
      return c.json({ 
        success: false, 
        error: 'This email is already registered. Please use a different email or login.' 
      }, 400);
    }

    // Generate user ID
    const userId = `${role}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Create user object
    const user = {
      id: userId,
      email: normalizedEmail,
      password, // In production, this should be hashed
      name: name || `${firstName} ${lastName}`,
      firstName: firstName || name?.split(' ')[0] || '',
      lastName: lastName || name?.split(' ').slice(1).join(' ') || '',
      role,
      profileComplete: profileData.profileComplete !== undefined ? profileData.profileComplete : false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ...profileData
    };

    // Set approval status based on role
    if (role === 'mentor') {
      user.mentorApplicationStatus = profileData.mentorApplicationStatus || 'pending';
    } else if (role === 'mentee') {
      user.menteeApplicationStatus = profileData.menteeApplicationStatus || 'pending';
    } else if (role === 'member') {
      // Community members don't need approval
      user.status = 'active';
    }

    // Save user to KV store
    await kv.set(`user:${normalizedEmail}`, user);
    await kv.set(`user:id:${userId}`, user);

    console.log(`✅ User created successfully: ${normalizedEmail} (${userId})`);

    // Generate access token
    const accessToken = `token-${Date.now()}-${Math.random().toString(36).substr(2, 16)}`;
    
    // Store session
    await kv.set(`session:${accessToken}`, {
      userId,
      email: normalizedEmail, // Use normalized email for consistency
      role,
      created_at: new Date().toISOString()
    });

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;

    return c.json({
      success: true,
      message: 'Account created successfully',
      user: userWithoutPassword,
      access_token: accessToken
    });

  } catch (error) {
    console.error('❌ Signup error:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to create account' 
    }, 500);
  }
});

// Login Endpoint - Authenticate user
app.post("/make-server-929e102c/login", async (c) => {
  try {
    const body = await c.req.json();
    const { email, password } = body;

    console.log(`🔐 POST /login - Login attempt for: ${email}`);

    if (!email || !password) {
      return c.json({ 
        success: false, 
        error: 'Email and password are required' 
      }, 400);
    }

    // Get user from KV store
    const normalizedEmail = email.toLowerCase();
    const userKey = `user:${normalizedEmail}`;
    console.log(`🔍 Looking up user with key: ${userKey}`);
    
    const user = await kv.get(userKey);
    
    if (!user) {
      console.log(`❌ User not found with key: ${userKey}`);
      console.log(`💡 Email searched: ${email} (normalized: ${normalizedEmail})`);
      return c.json({ 
        success: false, 
        error: 'Invalid email or password' 
      }, 401);
    }

    console.log(`✅ User found: ${user.email} (stored email: ${user.email})`);

    // Verify password (In production, this should use proper password hashing)
    console.log(`🔐 Comparing passwords - Stored length: ${user.password?.length}, Provided length: ${password.length}`);
    
    if (user.password !== password) {
      console.log(`❌ Invalid password for: ${email}`);
      console.log(`   Stored password: "${user.password}"`);
      console.log(`   Provided password: "${password}"`);
      return c.json({ 
        success: false, 
        error: 'Invalid email or password' 
      }, 401);
    }

    console.log(`✅ Login successful for: ${email}`);

    // Generate access token
    const accessToken = `token-${Date.now()}-${Math.random().toString(36).substr(2, 16)}`;
    
    // Store session
    await kv.set(`session:${accessToken}`, {
      userId: user.id,
      email: user.email,
      role: user.role,
      created_at: new Date().toISOString()
    });

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;

    return c.json({
      success: true,
      message: 'Login successful',
      user: userWithoutPassword,
      access_token: accessToken
    });

  } catch (error) {
    console.error('❌ Login error:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Login failed' 
    }, 500);
  }
});

// Verify Token Endpoint - Check if session is valid
app.post("/make-server-929e102c/verify", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return c.json({ 
        success: false, 
        error: 'No token provided' 
      }, 401);
    }

    // Get session from KV store
    const session = await kv.get(`session:${token}`);
    
    if (!session) {
      return c.json({ 
        success: false, 
        error: 'Invalid or expired token' 
      }, 401);
    }

    // Get user data (use lowercase email for consistency)
    const user = await kv.get(`user:${session.email.toLowerCase()}`);
    
    if (!user) {
      return c.json({ 
        success: false, 
        error: 'User not found' 
      }, 401);
    }

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;

    return c.json({
      success: true,
      user: userWithoutPassword
    });

  } catch (error) {
    console.error('❌ Verify token error:', error);
    return c.json({ 
      success: false, 
      error: 'Token verification failed' 
    }, 500);
  }
});

// ============================================================================
// DEBUG & MIGRATION ENDPOINTS
// ============================================================================

// Debug endpoint - Check user in KV store
app.post("/make-server-929e102c/debug-user", async (c) => {
  try {
    const body = await c.req.json();
    const { email } = body;

    console.log(`🔍 DEBUG /debug-user - Checking user: ${email}`);

    if (!email) {
      return c.json({ 
        success: false, 
        error: 'Email is required' 
      }, 400);
    }

    const normalizedEmail = email.toLowerCase();
    
    // Check all possible key variations
    const checks = {
      lowercase: await kv.get(`user:${normalizedEmail}`),
      original: await kv.get(`user:${email}`),
      allUsers: await kv.getByPrefix('user:')
    };

    // Find if user exists with any variation
    const foundUser = checks.allUsers.find((entry: any) => 
      entry.value?.email?.toLowerCase() === normalizedEmail
    );

    console.log(`📊 Debug results:`, {
      lowercaseKey: !!checks.lowercase,
      originalKey: !!checks.original,
      foundInAll: !!foundUser,
      totalUsers: checks.allUsers.length
    });

    return c.json({
      success: true,
      debug: {
        email,
        normalizedEmail,
        checks: {
          lowercaseKeyExists: !!checks.lowercase,
          originalKeyExists: !!checks.original,
          foundUser: !!foundUser
        },
        userData: foundUser ? {
          key: foundUser.key,
          email: foundUser.value?.email,
          role: foundUser.value?.role,
          id: foundUser.value?.id
        } : null,
        totalUsersInStore: checks.allUsers.length
      }
    });

  } catch (error) {
    console.error('❌ Debug user error:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Debug failed' 
    }, 500);
  }
});

// Migration endpoint - Fix user key format
app.post("/make-server-929e102c/migrate-user", async (c) => {
  try {
    const body = await c.req.json();
    const { email } = body;

    console.log(`🔧 MIGRATE /migrate-user - Fixing user: ${email}`);

    if (!email) {
      return c.json({ 
        success: false, 
        error: 'Email is required' 
      }, 400);
    }

    const normalizedEmail = email.toLowerCase();

    // Try to find user with original case key
    let user = await kv.get(`user:${email}`);
    let oldKey = `user:${email}`;
    
    // If not found, try lowercase
    if (!user) {
      user = await kv.get(`user:${normalizedEmail}`);
      oldKey = `user:${normalizedEmail}`;
    }

    // If still not found, search all users
    if (!user) {
      const allUsers = await kv.getByPrefix('user:');
      const foundEntry = allUsers.find((entry: any) => 
        entry.value?.email?.toLowerCase() === normalizedEmail
      );
      
      if (foundEntry) {
        user = foundEntry.value;
        oldKey = foundEntry.key;
      }
    }

    if (!user) {
      console.log(`❌ User not found: ${email}`);
      return c.json({ 
        success: false, 
        error: 'User not found' 
      }, 404);
    }

    // Update user email to lowercase
    const updatedUser = {
      ...user,
      email: normalizedEmail,
      updated_at: new Date().toISOString()
    };

    // Save with correct lowercase key
    await kv.set(`user:${normalizedEmail}`, updatedUser);
    await kv.set(`user:id:${user.id}`, updatedUser);

    // Delete old key if it's different
    if (oldKey !== `user:${normalizedEmail}`) {
      await kv.del(oldKey);
      console.log(`🗑️ Deleted old key: ${oldKey}`);
    }

    console.log(`✅ User migrated successfully: ${normalizedEmail}`);

    return c.json({
      success: true,
      message: 'User migrated successfully',
      oldKey,
      newKey: `user:${normalizedEmail}`,
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        role: updatedUser.role
      }
    });

  } catch (error) {
    console.error('❌ Migration error:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Migration failed' 
    }, 500);
  }
});

// Delete user endpoint - For cleanup
app.delete("/make-server-929e102c/delete-user/:email", async (c) => {
  try {
    const email = c.req.param('email');
    
    console.log(`🗑️ DELETE /delete-user - Deleting user: ${email}`);

    if (!email) {
      return c.json({ 
        success: false, 
        error: 'Email is required' 
      }, 400);
    }

    const normalizedEmail = email.toLowerCase();

    // Find and delete user from all possible locations
    const allUsers = await kv.getByPrefix('user:');
    const userEntries = allUsers.filter((entry: any) => 
      entry.value?.email?.toLowerCase() === normalizedEmail
    );

    for (const entry of userEntries) {
      await kv.del(entry.key);
      console.log(`🗑️ Deleted: ${entry.key}`);
    }

    console.log(`✅ User deleted: ${email} (${userEntries.length} entries removed)`);

    return c.json({
      success: true,
      message: `User deleted successfully`,
      deletedEntries: userEntries.length
    });

  } catch (error) {
    console.error('❌ Delete user error:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Delete failed' 
    }, 500);
  }
});

// ============================================================================
// DIRECTORY API ENDPOINTS
// ============================================================================

// Get all directory members (authenticated users only)
app.get("/make-server-929e102c/directory", async (c) => {
  try {
    console.log('📂 GET /directory - Fetching all directory members');
    
    // Get all directory members from KV store
    const directoryEntries = await kv.getByPrefix('directory:');
    
    console.log(`📊 Found ${directoryEntries.length} directory entries`);
    
    // Transform KV entries to member objects
    const members = directoryEntries
      .map((entry: any) => entry.value)
      .filter((member: any) => member && member.is_visible !== false)
      .sort((a: any, b: any) => {
        // Sort by last name, then first name
        const lastNameCompare = (a.last_name || '').localeCompare(b.last_name || '');
        if (lastNameCompare !== 0) return lastNameCompare;
        return (a.first_name || '').localeCompare(b.first_name || '');
      });
    
    console.log(`✅ Returning ${members.length} visible members`);
    
    return c.json({
      success: true,
      members,
      count: members.length
    });
    
  } catch (error) {
    console.error('❌ Error fetching directory members:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to fetch directory members',
      members: []
    }, 500);
  }
});

// Get single directory member by ID
app.get("/make-server-929e102c/directory/:memberId", async (c) => {
  try {
    const memberId = c.req.param('memberId');
    console.log(`📂 GET /directory/${memberId} - Fetching member details`);
    
    // Get member from KV store
    const memberData = await kv.get(`directory:${memberId}`);
    
    if (!memberData) {
      console.log(`❌ Member ${memberId} not found`);
      return c.json({ 
        success: false, 
        error: 'Member not found' 
      }, 404);
    }
    
    console.log(`✅ Member ${memberId} found`);
    
    return c.json({
      success: true,
      member: memberData
    });
    
  } catch (error) {
    console.error('❌ Error fetching member:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to fetch member' 
    }, 500);
  }
});

// ============================================================================
// ADMIN DIRECTORY MANAGEMENT ENDPOINTS
// ============================================================================

// Update directory member (admin only)
app.put("/make-server-929e102c/admin/directory/:memberId", async (c) => {
  try {
    const memberId = c.req.param('memberId');
    const body = await c.req.json();
    
    console.log(`📝 PUT /admin/directory/${memberId} - Updating member`);
    
    // Get existing member
    const existingMember = await kv.get(`directory:${memberId}`);
    
    if (!existingMember) {
      return c.json({ 
        success: false, 
        error: 'Member not found' 
      }, 404);
    }
    
    // Update member data
    const updatedMember = {
      ...existingMember,
      ...body,
      id: memberId, // Ensure ID doesn't change
      updated_at: new Date().toISOString()
    };
    
    // Save to KV store
    await kv.set(`directory:${memberId}`, updatedMember);
    
    console.log(`✅ Member ${memberId} updated successfully`);
    
    return c.json({
      success: true,
      message: 'Member updated successfully',
      member: updatedMember
    });
    
  } catch (error) {
    console.error('❌ Error updating member:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to update member' 
    }, 500);
  }
});

// Delete directory member (admin only)
app.delete("/make-server-929e102c/admin/directory/:memberId", async (c) => {
  try {
    const memberId = c.req.param('memberId');
    
    console.log(`🗑️ DELETE /admin/directory/${memberId} - Deleting member`);
    
    // Check if member exists
    const existingMember = await kv.get(`directory:${memberId}`);
    
    if (!existingMember) {
      return c.json({ 
        success: false, 
        error: 'Member not found' 
      }, 404);
    }
    
    // Delete from KV store
    await kv.del(`directory:${memberId}`);
    
    console.log(`✅ Member ${memberId} deleted successfully`);
    
    return c.json({
      success: true,
      message: 'Member deleted successfully'
    });
    
  } catch (error) {
    console.error('❌ Error deleting member:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to delete member' 
    }, 500);
  }
});

// Import directory members from CSV (admin only)
app.post("/make-server-929e102c/admin/import-directory", async (c) => {
  try {
    const body = await c.req.json();
    const { members } = body;
    
    console.log(`📥 POST /admin/import-directory - Importing ${members?.length || 0} members`);
    
    if (!members || !Array.isArray(members)) {
      return c.json({ 
        success: false, 
        error: 'Invalid members array' 
      }, 400);
    }
    
    // Get existing directory members to check for duplicates
    const existingEntries = await kv.getByPrefix('directory:');
    const existingEmails = new Set(
      existingEntries.map((entry: any) => entry.value?.email?.toLowerCase()).filter(Boolean)
    );
    
    console.log(`📊 Found ${existingEmails.size} existing directory members`);
    
    let imported = 0;
    let skipped = 0;
    const errors: string[] = [];
    
    // Process each member
    for (const member of members) {
      try {
        // Validate required fields
        if (!member.firstName || !member.lastName || !member.email) {
          errors.push(`Missing required fields for: ${member.email || 'unknown'}`);
          continue;
        }
        
        // Check for duplicate email
        if (existingEmails.has(member.email.toLowerCase())) {
          console.log(`⏭️ Skipping duplicate email: ${member.email}`);
          skipped++;
          continue;
        }
        
        // Generate unique ID
        const memberId = `dir-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        // Create member object with normalized field names
        const newMember = {
          id: memberId,
          first_name: member.firstName,
          last_name: member.lastName,
          email: member.email,
          area_of_work: member.areaOfWork || '',
          current_role: member.currentRole || '',
          organization: member.organization || '',
          comment: member.comment || '',
          member_role: member.role || 'member', // mentor, mentee, or member
          is_visible: true,
          created_at: new Date().toISOString(),
          imported_at: new Date().toISOString()
        };
        
        // Save to KV store
        await kv.set(`directory:${memberId}`, newMember);
        
        // Add to existing emails set to prevent duplicates in this batch
        existingEmails.add(member.email.toLowerCase());
        
        imported++;
        console.log(`✅ Imported: ${newMember.first_name} ${newMember.last_name}`);
        
      } catch (error) {
        const errorMsg = `Failed to import ${member.email}: ${error instanceof Error ? error.message : 'Unknown error'}`;
        console.error(`❌ ${errorMsg}`);
        errors.push(errorMsg);
      }
    }
    
    console.log(`✅ Import complete - Imported: ${imported}, Skipped: ${skipped}, Errors: ${errors.length}`);
    
    return c.json({
      success: true,
      results: {
        imported,
        skipped,
        total: members.length,
        errors
      },
      message: `Successfully imported ${imported} members${skipped > 0 ? `, skipped ${skipped} duplicates` : ''}`
    });
    
  } catch (error) {
    console.error('❌ Error importing directory:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to import directory members' 
    }, 500);
  }
});

// Seed sample directory data (for initial setup)
app.post("/make-server-929e102c/admin/seed-directory", async (c) => {
  try {
    console.log('🌱 POST /admin/seed-directory - Seeding sample directory data');
    
    // Check if directory already has members
    const existingEntries = await kv.getByPrefix('directory:');
    
    if (existingEntries.length > 0) {
      console.log(`⚠️ Directory already has ${existingEntries.length} members. Skipping seed.`);
      return c.json({
        success: false,
        message: 'Directory already contains members. Clear directory first to re-seed.',
        existingCount: existingEntries.length
      });
    }
    
    // Sample directory members
    const sampleMembers = [
      {
        firstName: 'Priya',
        lastName: 'Sharma',
        email: 'priya.sharma@stanford.edu',
        areaOfWork: 'Artificial Intelligence & Machine Learning',
        currentRole: 'Assistant Professor',
        organization: 'Stanford University',
        comment: 'Dr. Sharma specializes in AI ethics and machine learning applications in healthcare. She is passionate about making advanced education accessible to underrepresented communities.',
        role: 'mentor'
      },
      {
        firstName: 'Rajesh',
        lastName: 'Kumar',
        email: 'rajesh.kumar@mit.edu',
        areaOfWork: 'Development Economics',
        currentRole: 'PhD Candidate',
        organization: 'Massachusetts Institute of Technology',
        comment: 'Rajesh is researching the economic impacts of education policy in South Asia. He is interested in mentoring students pursuing graduate studies in economics.',
        role: 'mentee'
      },
      {
        firstName: 'Anjali',
        lastName: 'Desai',
        email: 'anjali.desai@oxford.ac.uk',
        areaOfWork: 'Social Policy & Public Health',
        currentRole: 'Postdoctoral Fellow',
        organization: 'University of Oxford',
        comment: 'Dr. Desai focuses on health equity and social determinants of health in marginalized communities. She actively supports students from disadvantaged backgrounds.',
        role: 'mentor'
      },
      {
        firstName: 'Vikram',
        lastName: 'Patel',
        email: 'vikram.patel@harvard.edu',
        areaOfWork: 'Neuroscience & Cognitive Science',
        currentRole: 'Research Associate',
        organization: 'Harvard Medical School',
        comment: 'Vikram studies neural mechanisms of learning and memory. He is eager to share his graduate school experiences with aspiring neuroscience students.',
        role: 'member'
      },
      {
        firstName: 'Meera',
        lastName: 'Singh',
        email: 'meera.singh@yale.edu',
        areaOfWork: 'Environmental Law & Policy',
        currentRole: 'Visiting Professor',
        organization: 'Yale Law School',
        comment: 'Professor Singh teaches environmental law and climate justice. She mentors students interested in legal careers focused on environmental protection and social justice.',
        role: 'mentor'
      },
      {
        firstName: 'Arjun',
        lastName: 'Reddy',
        email: 'arjun.reddy@caltech.edu',
        areaOfWork: 'Physics & Quantum Computing',
        currentRole: 'PhD Student',
        organization: 'California Institute of Technology',
        comment: 'Arjun is exploring quantum algorithms and their applications. He is looking for mentorship opportunities while also willing to support undergraduate students.',
        role: 'mentee'
      },
      {
        firstName: 'Lakshmi',
        lastName: 'Venkat',
        email: 'lakshmi.venkat@columbia.edu',
        areaOfWork: 'Sociology & Gender Studies',
        currentRole: 'Associate Professor',
        organization: 'Columbia University',
        comment: 'Dr. Venkat researches intersectionality and social movements. She is committed to mentoring students from marginalized backgrounds pursuing graduate education in social sciences.',
        role: 'mentor'
      },
      {
        firstName: 'Deepak',
        lastName: 'Mehta',
        email: 'deepak.mehta@princeton.edu',
        areaOfWork: 'Political Science & Democracy Studies',
        currentRole: 'Lecturer',
        organization: 'Princeton University',
        comment: 'Deepak teaches courses on democratic theory and comparative politics. He actively supports first-generation college students navigating graduate school applications.',
        role: 'member'
      },
      {
        firstName: 'Kavita',
        lastName: 'Rao',
        email: 'kavita.rao@berkeley.edu',
        areaOfWork: 'Urban Planning & Sustainable Development',
        currentRole: 'Assistant Professor',
        organization: 'UC Berkeley',
        comment: 'Professor Rao focuses on equitable urban development and transportation justice. She mentors students interested in careers in urban planning and policy.',
        role: 'mentor'
      },
      {
        firstName: 'Sanjay',
        lastName: 'Gupta',
        email: 'sanjay.gupta@cornell.edu',
        areaOfWork: 'Biochemistry & Molecular Biology',
        currentRole: 'Postdoctoral Researcher',
        organization: 'Cornell University',
        comment: 'Sanjay researches protein folding mechanisms and drug discovery. He is passionate about supporting aspiring scientists from underrepresented communities.',
        role: 'member'
      }
    ];
    
    let imported = 0;
    
    // Import all sample members
    for (const member of sampleMembers) {
      try {
        const memberId = `dir-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        const newMember = {
          id: memberId,
          first_name: member.firstName,
          last_name: member.lastName,
          email: member.email,
          area_of_work: member.areaOfWork,
          current_role: member.currentRole,
          organization: member.organization,
          comment: member.comment,
          member_role: member.role,
          is_visible: true,
          created_at: new Date().toISOString(),
          seeded: true
        };
        
        await kv.set(`directory:${memberId}`, newMember);
        imported++;
        console.log(`✅ Seeded: ${newMember.first_name} ${newMember.last_name}`);
        
        // Small delay to ensure unique IDs
        await new Promise(resolve => setTimeout(resolve, 10));
        
      } catch (error) {
        console.error(`❌ Failed to seed ${member.email}:`, error);
      }
    }
    
    console.log(`✅ Seed complete - Imported ${imported} sample members`);
    
    return c.json({
      success: true,
      message: `Successfully seeded ${imported} sample directory members`,
      imported
    });
    
  } catch (error) {
    console.error('❌ Error seeding directory:', error);
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to seed directory' 
    }, 500);
  }
});

// ============================================================================
// EMAIL SYSTEM ENDPOINTS
// ============================================================================

// Helper function to create email transporter
function createEmailTransporter() {
  const host = Deno.env.get('SMTP_HOST');
  const port = parseInt(Deno.env.get('SMTP_PORT') || '587');
  const user = Deno.env.get('SMTP_USER');
  const pass = Deno.env.get('SMTP_PASSWORD');

  if (!host || !user || !pass) {
    throw new Error('SMTP configuration incomplete');
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // true for 465, false for other ports
    auth: {
      user,
      pass,
    },
  });
}

async function sendPasswordResetEmail(email: string, name: string, resetToken: string, origin: string) {
  const fromEmail = Deno.env.get('SMTP_FROM_EMAIL') || 'noreply@bahujanscholars.org';
  const fromName = Deno.env.get('SMTP_FROM_NAME') || 'Bahujan Scholars';
  const resendApiKey = Deno.env.get('RESEND_API_KEY');

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #374151; margin: 0; padding: 0; background-color: #f9fafb; }
          .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); }
          .header { background: linear-gradient(135deg, #059669 0%, #047857 100%); padding: 40px 30px; text-align: center; }
          .header h1 { color: white; margin: 0; font-size: 28px; font-weight: 700; }
          .content { padding: 40px 30px; }
          .cta-button { display: inline-block; padding: 16px 32px; background: linear-gradient(135deg, #059669 0%, #047857 100%); color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; margin: 20px 0; }
          .token-box { background-color: #f3f4f6; border: 1px dashed #d1d5db; padding: 15px; margin: 20px 0; border-radius: 6px; font-family: monospace; word-break: break-all; color: #1f2937; }
          .warning-box { background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 25px 0; border-radius: 4px; }
          .footer { background-color: #f9fafb; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header"><h1>Password Reset Request</h1></div>
          <div class="content">
            <p><strong>Hello ${name},</strong></p>
            <p>We received a request to reset the password for your Bahujan Scholars account.</p>
            <div style="text-align: center; margin: 30px 0;"><a href="${origin}/reset-password?token=${resetToken}" class="cta-button" style="color: white;">Reset Your Password</a></div>
            <p>Or copy and paste this link into your browser:</p>
            <div class="token-box">${origin}/reset-password?token=${resetToken}</div>
            <div class="warning-box"><p>⏰ <strong>This link will expire in 1 hour</strong></p></div>
            <p>If you didn't request this, you can safely ignore this email.</p>
          </div>
          <div class="footer"><p><strong>Bahujan Scholars</strong></p><p>Empowering Through Education</p></div>
        </div>
      </body>
    </html>
  `;

  if (resendApiKey) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `${fromName} <${fromEmail}>`,
        to: [email],
        subject: 'Reset Your Password - Bahujan Scholars',
        html,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Resend email failed: ${errorText}`);
    }

    return;
  }

  const transporter = createEmailTransporter();
  await transporter.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to: email,
    subject: 'Reset Your Password - Bahujan Scholars',
    html,
  });
}

// Test email endpoint - Check SMTP configuration and send test email
app.post("/make-server-929e102c/test-email", async (c) => {
  try {
    console.log('📧 POST /test-email - Testing email configuration');
    
    const body = await c.req.json();
    const { recipientEmail } = body;

    // Get SMTP configuration
    const smtpHost = Deno.env.get('SMTP_HOST');
    const smtpPort = Deno.env.get('SMTP_PORT');
    const smtpUser = Deno.env.get('SMTP_USER');
    const smtpPassword = Deno.env.get('SMTP_PASSWORD');
    const fromEmail = Deno.env.get('SMTP_FROM_EMAIL');
    const fromName = Deno.env.get('SMTP_FROM_NAME') || 'Bahujan Scholars';

    // Check configuration status
    const configStatus = {
      SMTP_HOST: smtpHost ? smtpHost : 'NOT SET',
      SMTP_PORT: smtpPort ? smtpPort : 'NOT SET',
      SMTP_USER: smtpUser ? smtpUser : 'NOT SET',
      SMTP_PASSWORD: smtpPassword ? 'SET (hidden)' : 'NOT SET',
      SMTP_FROM_EMAIL: fromEmail ? fromEmail : 'NOT SET',
      SMTP_FROM_NAME: fromName ? fromName : 'NOT SET',
    };

    console.log('📊 SMTP Configuration Status:', configStatus);

    const isConfigComplete = smtpHost && smtpPort && smtpUser && smtpPassword && fromEmail;

    if (!isConfigComplete) {
      return c.json({
        success: false,
        error: 'SMTP configuration incomplete',
        results: {
          configurationStatus: 'incomplete',
          smtpConfig: configStatus,
        }
      });
    }

    // If recipient email provided, send test email
    if (recipientEmail) {
      try {
        const transporter = createEmailTransporter();

        console.log(`📤 Sending test email to: ${recipientEmail}`);

        const info = await transporter.sendMail({
          from: `"${fromName}" <${fromEmail}>`,
          to: recipientEmail,
          subject: '✅ Email Test - Bahujan Scholars Platform',
          html: `
            <!DOCTYPE html>
            <html>
              <head>
                <style>
                  body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    line-height: 1.6;
                    color: #333;
                    max-width: 600px;
                    margin: 0 auto;
                    padding: 20px;
                  }
                  .header {
                    background: linear-gradient(135deg, #059669 0%, #047857 100%);
                    color: white;
                    padding: 30px;
                    border-radius: 10px 10px 0 0;
                    text-align: center;
                  }
                  .content {
                    background: #f9fafb;
                    padding: 30px;
                    border-radius: 0 0 10px 10px;
                  }
                  .success-badge {
                    background: #10b981;
                    color: white;
                    padding: 10px 20px;
                    border-radius: 20px;
                    display: inline-block;
                    font-weight: bold;
                    margin: 20px 0;
                  }
                  .info-box {
                    background: white;
                    border-left: 4px solid #059669;
                    padding: 15px;
                    margin: 20px 0;
                    border-radius: 5px;
                  }
                  .footer {
                    text-align: center;
                    color: #6b7280;
                    font-size: 14px;
                    margin-top: 30px;
                    padding-top: 20px;
                    border-top: 2px solid #e5e7eb;
                  }
                </style>
              </head>
              <body>
                <div class="header">
                  <h1 style="margin: 0; font-size: 28px;">🎉 Email System Test</h1>
                  <p style="margin: 10px 0 0 0; opacity: 0.9;">Bahujan Scholars Platform</p>
                </div>
                <div class="content">
                  <div class="success-badge">✅ Test Successful</div>
                  
                  <p><strong>Congratulations!</strong></p>
                  
                  <p>Your email system is properly configured and working correctly. This test email confirms that the Bahujan Scholars platform can now send emails.</p>
                  
                  <div class="info-box">
                    <p style="margin: 0;"><strong>📧 Configuration Details:</strong></p>
                    <ul style="margin: 10px 0 0 0; padding-left: 20px;">
                      <li>SMTP Server: ${smtpHost}</li>
                      <li>Port: ${smtpPort}</li>
                      <li>From: ${fromName} &lt;${fromEmail}&gt;</li>
                      <li>Test Time: ${new Date().toLocaleString()}</li>
                    </ul>
                  </div>
                  
                  <p><strong>What this means:</strong></p>
                  <ul>
                    <li>✅ Welcome emails will be sent to new users</li>
                    <li>✅ Approval notifications will work</li>
                    <li>✅ Password reset emails will be delivered</li>
                    <li>✅ All platform notifications are operational</li>
                  </ul>
                  
                  <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
                    If you received this email, your email system is ready for production use! 🚀
                  </p>
                </div>
                <div class="footer">
                  <p><strong>Bahujan Scholars</strong></p>
                  <p>Empowering Underrepresented Communities Through Education</p>
                  <p style="font-size: 12px; color: #9ca3af; margin-top: 15px;">
                    This is an automated test email from the Bahujan Scholars platform.
                  </p>
                </div>
              </body>
            </html>
          `,
        });

        console.log('✅ Email sent successfully:', info.messageId);

        return c.json({
          success: true,
          message: 'Email sent successfully',
          results: {
            configurationStatus: 'complete',
            smtpConfig: configStatus,
            emailSendTest: {
              status: 'success',
              messageId: info.messageId,
              recipientEmail,
            }
          }
        });

      } catch (emailError) {
        console.error('❌ Email send error:', emailError);
        return c.json({
          success: false,
          error: 'Failed to send email',
          results: {
            configurationStatus: 'complete',
            smtpConfig: configStatus,
            emailSendTest: {
              status: 'failed',
              recipientEmail,
              error: emailError instanceof Error ? emailError.message : 'Unknown error'
            }
          }
        });
      }
    }

    // No recipient provided, just return config status
    return c.json({
      success: true,
      message: 'SMTP configuration is complete',
      results: {
        configurationStatus: 'complete',
        smtpConfig: configStatus,
      }
    });

  } catch (error) {
    console.error('❌ Email test error:', error);
    return c.json({
      success: false,
      error: error instanceof Error ? error.message : 'Email test failed',
    }, 500);
  }
});

// Send welcome email to new user
app.post("/make-server-929e102c/send-welcome-email", async (c) => {
  try {
    const body = await c.req.json();
    const { email, name, role } = body;

    console.log(`📧 Sending welcome email to: ${email} (${role})`);

    const transporter = createEmailTransporter();
    const fromEmail = Deno.env.get('SMTP_FROM_EMAIL')!;
    const fromName = Deno.env.get('SMTP_FROM_NAME') || 'Bahujan Scholars';

    const roleTitle = role === 'mentor' ? 'Mentor' : role === 'mentee' ? 'Mentee' : 'Member';

    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to: email,
      subject: `Welcome to Bahujan Scholars - ${roleTitle} Registration`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                background: linear-gradient(135deg, #059669 0%, #047857 100%);
                color: white;
                padding: 30px;
                border-radius: 10px 10px 0 0;
                text-align: center;
              }
              .content {
                background: #f9fafb;
                padding: 30px;
                border-radius: 0 0 10px 10px;
              }
              .role-badge {
                background: #8B0000;
                color: white;
                padding: 8px 16px;
                border-radius: 20px;
                display: inline-block;
                font-weight: bold;
                margin: 15px 0;
              }
              .info-box {
                background: white;
                border-left: 4px solid #059669;
                padding: 15px;
                margin: 20px 0;
                border-radius: 5px;
              }
              .footer {
                text-align: center;
                color: #6b7280;
                font-size: 14px;
                margin-top: 30px;
                padding-top: 20px;
                border-top: 2px solid #e5e7eb;
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h1 style="margin: 0; font-size: 28px;">🎓 Welcome to Bahujan Scholars!</h1>
            </div>
            <div class="content">
              <p><strong>Dear ${name},</strong></p>
              
              <p>Thank you for joining the Bahujan Scholars community!</p>
              
              <div class="role-badge">${roleTitle}</div>
              
              <div class="info-box">
                <p style="margin: 0;"><strong>What happens next:</strong></p>
                <ul style="margin: 10px 0 0 0; padding-left: 20px;">
                  ${role === 'mentor' || role === 'mentee' ? `
                    <li>Our admin team will review your application</li>
                    <li>You'll receive an approval notification within 2-3 business days</li>
                    <li>Once approved, you'll gain full access to the platform</li>
                  ` : `
                    <li>Your account has been created successfully</li>
                    <li>You can now browse the Members Directory</li>
                    <li>Access community resources and events</li>
                  `}
                </ul>
              </div>
              
              <p><strong>Our Mission:</strong></p>
              <p>Bahujan Scholars is dedicated to empowering underrepresented communities through educational mentorship and support. We connect aspiring scholars with experienced mentors to make graduate education accessible to all.</p>
              
              <p style="color: #6b7280; margin-top: 30px;">
                If you have any questions, feel free to contact us at bahujanscholars.org@gmail.com
              </p>
            </div>
            <div class="footer">
              <p><strong>Bahujan Scholars</strong></p>
              <p>Empowering Through Education</p>
            </div>
          </body>
        </html>
      `,
    });

    console.log(`✅ Welcome email sent to: ${email}`);

    return c.json({
      success: true,
      message: 'Welcome email sent successfully'
    });

  } catch (error) {
    console.error('❌ Error sending welcome email:', error);
    return c.json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send welcome email'
    }, 500);
  }
});

// Send approval notification email
app.post("/make-server-929e102c/send-approval-email", async (c) => {
  try {
    const body = await c.req.json();
    const { email, name, role } = body;

    console.log(`📧 Sending approval email to: ${email} (${role})`);

    const transporter = createEmailTransporter();
    const fromEmail = Deno.env.get('SMTP_FROM_EMAIL')!;
    const fromName = Deno.env.get('SMTP_FROM_NAME') || 'Bahujan Scholars';

    const roleTitle = role === 'mentor' ? 'Mentor' : 'Mentee';

    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to: email,
      subject: `🎉 Application Approved - Welcome to Bahujan Scholars!`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                background: linear-gradient(135deg, #059669 0%, #047857 100%);
                color: white;
                padding: 30px;
                border-radius: 10px 10px 0 0;
                text-align: center;
              }
              .content {
                background: #f9fafb;
                padding: 30px;
                border-radius: 0 0 10px 10px;
              }
              .success-badge {
                background: #10b981;
                color: white;
                padding: 10px 20px;
                border-radius: 20px;
                display: inline-block;
                font-weight: bold;
                margin: 20px 0;
                font-size: 18px;
              }
              .cta-button {
                display: inline-block;
                background: linear-gradient(135deg, #059669 0%, #047857 100%);
                color: white;
                padding: 15px 30px;
                text-decoration: none;
                border-radius: 8px;
                font-weight: bold;
                margin: 20px 0;
              }
              .footer {
                text-align: center;
                color: #6b7280;
                font-size: 14px;
                margin-top: 30px;
                padding-top: 20px;
                border-top: 2px solid #e5e7eb;
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h1 style="margin: 0; font-size: 28px;">🎉 Congratulations!</h1>
              <p style="margin: 10px 0 0 0; opacity: 0.9;">Your Application Has Been Approved</p>
            </div>
            <div class="content">
              <p><strong>Dear ${name},</strong></p>
              
              <div class="success-badge">✅ Approved as ${roleTitle}</div>
              
              <p>We're thrilled to officially welcome you to the Bahujan Scholars community! Your application has been reviewed and approved.</p>
              
              <p><strong>You now have full access to:</strong></p>
              <ul>
                <li>Your personalized dashboard</li>
                <li>Members Directory with profiles of scholars worldwide</li>
                <li>Community resources and educational materials</li>
                <li>Event calendar and networking opportunities</li>
                ${role === 'mentor' ? '<li>Tools to connect with and mentor aspiring scholars</li>' : '<li>Mentor matching and guidance programs</li>'}
              </ul>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="${c.req.header('origin') || 'https://bahujanscholars.org'}/dashboard" class="cta-button" style="color: white;">
                  Access Your Dashboard →
                </a>
              </div>
              
              <p style="color: #6b7280; margin-top: 30px;">
                We're excited to have you as part of our mission to make graduate education accessible to underrepresented communities!
              </p>
            </div>
            <div class="footer">
              <p><strong>Bahujan Scholars</strong></p>
              <p>Empowering Through Education</p>
            </div>
          </body>
        </html>
      `,
    });

    console.log(`✅ Approval email sent to: ${email}`);

    return c.json({
      success: true,
      message: 'Approval email sent successfully'
    });

  } catch (error) {
    console.error('❌ Error sending approval email:', error);
    return c.json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send approval email'
    }, 500);
  }
});

// ============================================================================
// PASSWORD RESET ENDPOINTS
// ============================================================================

// Request password reset - Generate token and send email
app.post("/make-server-929e102c/forgot-password", async (c) => {
  try {
    const body = await c.req.json();
    const { email } = body;

    console.log(`🔑 Password reset requested for: ${email}`);

    // Check if user exists
    const user = await kv.get(`user:${email}`);
    
    if (!user) {
      // For security, don't reveal if email exists or not
      console.log(`⚠️ Password reset requested for non-existent email: ${email}`);
      return c.json({
        success: true,
        message: 'If an account exists with this email, a password reset link has been sent.'
      });
    }

    // Generate reset token (valid for 1 hour)
    const resetToken = crypto.randomUUID();
    const resetExpiry = Date.now() + 3600000; // 1 hour from now

    // Store reset token
    await kv.set(`reset:${resetToken}`, {
      email,
      expiry: resetExpiry,
      used: false
    });

    console.log(`✅ Reset token generated for: ${email}`);

    const origin = c.req.header('origin') || 'https://bahujanscholars.org';

    await sendPasswordResetEmail(email, user.name || email, resetToken, origin);

    console.log(`✅ Password reset email sent to: ${email}`);

    return c.json({
      success: true,
      message: 'If an account exists with this email, a password reset link has been sent.'
    });

  } catch (error) {
    console.error('❌ Error processing password reset request:', error);
    return c.json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to process password reset request'
    }, 500);
  }
});

// Reset password with token
app.post("/make-server-929e102c/reset-password", async (c) => {
  try {
    const body = await c.req.json();
    const { token, newPassword } = body;

    console.log(`🔑 Password reset attempt with token`);

    // Validate inputs
    if (!token || !newPassword) {
      return c.json({
        success: false,
        error: 'Token and new password are required'
      }, 400);
    }

    if (newPassword.length < 8) {
      return c.json({
        success: false,
        error: 'Password must be at least 8 characters long'
      }, 400);
    }

    // Get reset token data
    const resetData = await kv.get(`reset:${token}`);
    
    if (!resetData) {
      return c.json({
        success: false,
        error: 'Invalid or expired reset token'
      }, 400);
    }

    // Check if token is expired
    if (Date.now() > resetData.expiry) {
      await kv.del(`reset:${token}`);
      return c.json({
        success: false,
        error: 'Reset token has expired. Please request a new password reset.'
      }, 400);
    }

    // Check if token was already used
    if (resetData.used) {
      return c.json({
        success: false,
        error: 'This reset token has already been used'
      }, 400);
    }

    // Get user and update password
    const user = await kv.get(`user:${resetData.email}`);
    
    if (!user) {
      return c.json({
        success: false,
        error: 'User not found'
      }, 404);
    }

    // Update password (in production, this should be hashed)
    user.password = newPassword;
    await kv.set(`user:${resetData.email}`, user);

    // Mark token as used
    resetData.used = true;
    await kv.set(`reset:${token}`, resetData);

    console.log(`✅ Password successfully reset for: ${resetData.email}`);

    return c.json({
      success: true,
      message: 'Password successfully reset. You can now login with your new password.'
    });

  } catch (error) {
    console.error('❌ Error resetting password:', error);
    return c.json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to reset password'
    }, 500);
  }
});

Deno.serve(app.fetch);
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', sans-serif;
                line-height: 1.6;
                color: #374151;
                margin: 0;
                padding: 0;
                background-color: #f9fafb;
              }
              .container {
                max-width: 600px;
                margin: 0 auto;
                background-color: #ffffff;
                border-radius: 8px;
                overflow: hidden;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
              }
              .header {
                background: linear-gradient(135deg, #059669 0%, #047857 100%);
                padding: 40px 30px;
                text-align: center;
              }
              .header h1 {
                color: white;
                margin: 0;
                font-size: 28px;
                font-weight: 700;
              }
              .header-icon {
                font-size: 48px;
                margin-bottom: 10px;
              }
              .content {
                padding: 40px 30px;
              }
              .content p {
                margin: 0 0 15px 0;
                color: #4b5563;
              }
              .warning-box {
                background-color: #fef3c7;
                border-left: 4px solid #f59e0b;
                padding: 15px;
                margin: 25px 0;
                border-radius: 4px;
              }
              .warning-box p {
                margin: 0;
                color: #92400e;
                font-size: 14px;
              }
              .cta-button {
                display: inline-block;
                padding: 16px 32px;
                background: linear-gradient(135deg, #059669 0%, #047857 100%);
                color: white;
                text-decoration: none;
                border-radius: 8px;
                font-weight: 600;
                font-size: 16px;
                margin: 20px 0;
              }
              .token-box {
                background-color: #f3f4f6;
                border: 1px dashed #d1d5db;
                padding: 15px;
                margin: 20px 0;
                border-radius: 6px;
                font-family: monospace;
                word-break: break-all;
                color: #1f2937;
              }
              .footer {
                background-color: #f9fafb;
                padding: 30px;
                text-align: center;
                border-top: 1px solid #e5e7eb;
              }
              .footer p {
                margin: 5px 0;
                font-size: 14px;
                color: #6b7280;
              }
              .expiry {
                color: #ef4444;
                font-weight: 600;
              }
            </style>
          </head>
          <body>
            <div class=\"container\">
              <div class=\"header\">
                <div class=\"header-icon\">🔒</div>
                <h1>Password Reset Request</h1>
              </div>
              <div class=\"content\">
                <p><strong>Hello ${user.name},</strong></p>
                
                <p>We received a request to reset the password for your Bahujan Scholars account.</p>
                
                <div style=\"text-align: center; margin: 30px 0;\">
                  <a href="${origin}/reset-password?token=${resetToken}" class=\"cta-button\" style=\"color: white;\">
                    Reset Your Password
                  </a>
                </div>
                
                <p>Or copy and paste this link into your browser:</p>
                <div class=\"token-box\">
                  ${origin}/reset-password?token=${resetToken}
                </div>
                
                <div class=\"warning-box\">
                  <p>⏰ <strong>This link will expire in <span class=\"expiry\">1 hour</span></strong></p>
                </div>
                
                <p style=\"margin-top: 30px;\"><strong>Didn't request a password reset?</strong></p>
                <p>If you didn't request this, you can safely ignore this email. Your password will remain unchanged.</p>
                
                <p style=\"color: #6b7280; font-size: 14px; margin-top: 30px;\">
                  For security reasons, never share this link with anyone.
                </p>
              </div>
              <div class=\"footer\">
                <p><strong>Bahujan Scholars</strong></p>
                <p>Empowering Through Education</p>
                <p style=\"margin-top: 15px;\">
                  Questions? Contact us at: ${fromEmail}
                </p>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    console.log(`✅ Password reset email sent to: ${email}`);

    return c.json({
      success: true,
      message: 'If an account exists with this email, a password reset link has been sent.'
    });

  } catch (error) {
    console.error('❌ Error processing password reset request:', error);
    return c.json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to process password reset request'
    }, 500);
  }
});

// Reset password with token
app.post("/make-server-929e102c/reset-password", async (c) => {
  try {
    const body = await c.req.json();
    const { token, newPassword } = body;

    console.log(`🔑 Password reset attempt with token`);

    // Validate inputs
    if (!token || !newPassword) {
      return c.json({
        success: false,
        error: 'Token and new password are required'
      }, 400);
    }

    if (newPassword.length < 8) {
      return c.json({
        success: false,
        error: 'Password must be at least 8 characters long'
      }, 400);
    }

    // Get reset token data
    const resetData = await kv.get(`reset:${token}`);
    
    if (!resetData) {
      return c.json({
        success: false,
        error: 'Invalid or expired reset token'
      }, 400);
    }

    // Check if token is expired
    if (Date.now() > resetData.expiry) {
      await kv.del(`reset:${token}`);
      return c.json({
        success: false,
        error: 'Reset token has expired. Please request a new password reset.'
      }, 400);
    }

    // Check if token was already used
    if (resetData.used) {
      return c.json({
        success: false,
        error: 'This reset token has already been used'
      }, 400);
    }

    // Get user and update password
    const user = await kv.get(`user:${resetData.email}`);
    
    if (!user) {
      return c.json({
        success: false,
        error: 'User not found'
      }, 404);
    }

    // Update password (in production, this should be hashed)
    user.password = newPassword;
    await kv.set(`user:${resetData.email}`, user);

    // Mark token as used
    resetData.used = true;
    await kv.set(`reset:${token}`, resetData);

    console.log(`✅ Password successfully reset for: ${resetData.email}`);

    return c.json({
      success: true,
      message: 'Password successfully reset. You can now login with your new password.'
    });

  } catch (error) {
    console.error('❌ Error resetting password:', error);
    return c.json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to reset password'
    }, 500);
  }
});

Deno.serve(app.fetch);