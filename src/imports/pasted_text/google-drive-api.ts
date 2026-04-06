import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";

const app = new Hono();

app.use("/*", cors({ origin: "*" }));

app.get("/make-server-929e102c/health", (c) => {
  return c.json({ 
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: 'v3.1-fixed-jwt'
  });
});

// Helper function for URL-safe base64 encoding
function base64UrlEncode(str: string): string {
  return btoa(str)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}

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

    // Get OAuth2 access token using proper JWT signing
    const jwtHeader = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
    const now = Math.floor(Date.now() / 1000);
    const jwtClaim = base64UrlEncode(JSON.stringify({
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
      console.error('Token response error:', error);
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
