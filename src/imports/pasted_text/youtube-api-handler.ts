import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";

const app = new Hono();
const YOUTUBE_API_KEY = 'AIzaSyBKe4rXViYFp25pemj84bSUkPDaRXeQ6AI';
const CHANNEL_HANDLE = '@BahujanScholars-up6ek';
const TESTIMONIALS_FOLDER_ID = '1vxVVFYMNRsw4YYKz3RjXPPwJOblZ5lhj';

// Configure CORS to allow all origins and methods
app.use("/*", cors({
  origin: "*",
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization"],
  exposeHeaders: ["Content-Length"],
  maxAge: 600,
  credentials: false,
}));

app.get("/make-server-929e102c/health", (c) => {
  return c.json({ 
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

// Debug endpoint to test channel lookup
app.get("/make-server-929e102c/youtube/debug-channel", async (c) => {
  try {
    const results: any = {
      attempts: []
    };
    
    // Method 1: forHandle
    try {
      const url = `https://www.googleapis.com/youtube/v3/channels?part=id,snippet&forHandle=BahujanScholars-up6ek&key=${YOUTUBE_API_KEY}`;
      const response = await fetch(url);
      const text = await response.text();
      
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        data = { error: 'Not JSON', responseText: text.substring(0, 500) };
      }
      
      results.attempts.push({
        method: 'forHandle',
        status: response.status,
        url: url.replace(YOUTUBE_API_KEY, 'API_KEY_HIDDEN'),
        data: data
      });
    } catch (e) {
      results.attempts.push({
        method: 'forHandle',
        error: e instanceof Error ? e.message : 'Unknown error'
      });
    }
    
    // Method 2: Search
    try {
      const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=Bahujan+Scholars&type=channel&key=${YOUTUBE_API_KEY}`;
      const response = await fetch(url);
      const text = await response.text();
      
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        data = { error: 'Not JSON', responseText: text.substring(0, 500) };
      }
      
      results.attempts.push({
        method: 'search',
        status: response.status,
        url: url.replace(YOUTUBE_API_KEY, 'API_KEY_HIDDEN'),
        data: data
      });
    } catch (e) {
      results.attempts.push({
        method: 'search',
        error: e instanceof Error ? e.message : 'Unknown error'
      });
    }
    
    // Method 3: Direct API test
    try {
      const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=dQw4w9WgXcQ&key=${YOUTUBE_API_KEY}`;
      const response = await fetch(url);
      const text = await response.text();
      
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        data = { error: 'Not JSON', responseText: text.substring(0, 500) };
      }
      
      results.attempts.push({
        method: 'api_test',
        description: 'Testing if API key works at all',
        status: response.status,
        url: url.replace(YOUTUBE_API_KEY, 'API_KEY_HIDDEN'),
        data: data
      });
    } catch (e) {
      results.attempts.push({
        method: 'api_test',
        error: e instanceof Error ? e.message : 'Unknown error'
      });
    }
    
    return c.json(results);
  } catch (error) {
    return c.json({ 
      error: error instanceof Error ? error.message : 'Debug failed' 
    }, 500);
  }
});

// YouTube Videos Endpoint
app.get("/make-server-929e102c/youtube/videos", async (c) => {
  try {
    const maxResults = c.req.query('maxResults') || '20';
    
    // Try to get channel ID using the channel handle
    // Note: forHandle might not work, so we'll try forUsername as fallback
    let channelId = null;
    
    // Method 1: Try with forHandle (newer API)
    try {
      const channelResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/channels?part=id,snippet&forHandle=BahujanScholars-up6ek&key=${YOUTUBE_API_KEY}`
      );
      
      const channelData = await channelResponse.json();
      
      if (channelData.items && channelData.items.length > 0) {
        channelId = channelData.items[0].id;
      }
    } catch (e) {
      console.log('forHandle method failed, trying alternative');
    }
    
    // Method 2: Try with forUsername if forHandle didn't work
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
    
    // Method 3: Search for the channel by name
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
      throw new Error('Could not find channel. Please verify the channel handle or name.');
    }
    
    console.log('Found channel ID:', channelId);
    
    // Fetch videos from the channel
    const searchResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&maxResults=${maxResults}&order=date&type=video&key=${YOUTUBE_API_KEY}`
    );
    
    if (!searchResponse.ok) {
      const errorText = await searchResponse.text();
      console.error('Search response error:', errorText);
      throw new Error('Failed to fetch videos from channel');
    }
    
    const searchData = await searchResponse.json();
    
    if (!searchData.items || searchData.items.length === 0) {
      return c.json({ success: true, videos: [] });
    }
    
    // Get video IDs to fetch additional details (duration, view count, etc.)
    const videoIds = searchData.items.map((item: any) => item.id.videoId).join(',');
    
    const videosResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&id=${videoIds}&key=${YOUTUBE_API_KEY}`
    );
    
    if (!videosResponse.ok) {
      const errorText = await videosResponse.text();
      console.error('Videos response error:', errorText);
      throw new Error('Failed to fetch video details');
    }
    
    const videosData = await videosResponse.json();
    
    // Format the video data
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

// Helper function to format ISO 8601 duration to readable format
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

// Helper function to format view count
function formatViewCount(count: string): string {
  const num = parseInt(count);
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return count;
}

// Helper function to get Google Drive access token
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

// Testimonial Videos Endpoint
app.options("/make-server-929e102c/testimonial-videos", (c) => {
  // Manually set CORS headers for preflight
  c.header("Access-Control-Allow-Origin", "*");
  c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  c.header("Access-Control-Max-Age", "600");
  return c.text("", 204);
});

app.get("/make-server-929e102c/testimonial-videos", async (c) => {
  try {
    const accessToken = await getAccessToken();
    
    // Fetch video files from the testimonials folder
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
    
    // Manually set CORS headers
    c.header("Access-Control-Allow-Origin", "*");
    c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    
    return c.json({ success: true, videos });
  } catch (error) {
    console.error('Testimonial Videos Error:', error);
    
    // Manually set CORS headers even for error responses
    c.header("Access-Control-Allow-Origin", "*");
    c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    
    return c.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to fetch testimonial videos' 
    }, 500);
  }
});

// Helper function to format duration from milliseconds
function formatDurationMs(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Google Drive Event Posters Endpoint - Dynamic Year/Month Structure
app.get("/make-server-929e102c/event-posters", async (c) => {
  try {
    const ARCHIVE_FOLDER_ID = '1zJcxzxfsQ9Vk38gpzmJ7bRKFakU1r-wC';
    
    // Get access token
    const accessToken = await getAccessToken();

    // Helper function to list files/folders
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

Deno.serve(app.fetch);