import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";

const app = new Hono();

// Enable CORS
app.use("/*", cors({ origin: "*" }));

const FOLDER_ID = '1zJcxzxfsQ9Vk38gpzmJ7bRKFakU1r-wC';

interface EventPoster {
  id: string;
  name: string;
  imageUrl: string;
  thumbnailUrl: string;
  year?: string;
  month?: string;
  createdAt: string;
  downloadUrl: string;
}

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

async function fetchPosters(): Promise<Record<string, Record<string, EventPoster[]>>> {
  const accessToken = await getAccessToken();
  
  // Get year folders
  const yearResponse = await fetch(
    `https://www.googleapis.com/drive/v3/files?q='${FOLDER_ID}'+in+parents+and+mimeType='application/vnd.google-apps.folder'&fields=files(id,name)`,
    { headers: { 'Authorization': `Bearer ${accessToken}` } }
  );
  const yearData = await yearResponse.json();
  const postersByYear: Record<string, Record<string, EventPoster[]>> = {};
  
  for (const yearFolder of yearData.files || []) {
    // Get month folders within each year
    const monthResponse = await fetch(
      `https://www.googleapis.com/drive/v3/files?q='${yearFolder.id}'+in+parents+and+mimeType='application/vnd.google-apps.folder'&fields=files(id,name)`,
      { headers: { 'Authorization': `Bearer ${accessToken}` } }
    );
    const monthData = await monthResponse.json();
    
    const monthsObj: Record<string, EventPoster[]> = {};
    
    for (const monthFolder of monthData.files || []) {
      // Get images within each month folder
      const imagesResponse = await fetch(
        `https://www.googleapis.com/drive/v3/files?q='${monthFolder.id}'+in+parents+and+mimeType+contains+'image/'&fields=files(id,name,mimeType,createdTime)`,
        { headers: { 'Authorization': `Bearer ${accessToken}` } }
      );
      const imagesData = await imagesResponse.json();
      const posters: EventPoster[] = [];
      
      for (const item of imagesData.files || []) {
        // Filter out screenshots (case-insensitive check)
        const isScreenshot = item.name?.toLowerCase().includes('screenshot') || 
                           item.name?.toLowerCase().includes('screen shot');
        
        if (item.mimeType?.startsWith('image/') && !isScreenshot) {
          posters.push({
            id: item.id,
            name: item.name,
            imageUrl: `https://drive.google.com/uc?export=view&id=${item.id}`,
            thumbnailUrl: `https://drive.google.com/uc?export=view&id=${item.id}`,
            year: yearFolder.name,
            month: monthFolder.name,
            createdAt: item.createdTime,
            downloadUrl: `https://drive.google.com/uc?export=download&id=${item.id}`
          });
        }
      }
      
      if (posters.length > 0) {
        monthsObj[monthFolder.name] = posters;
      }
    }
    
    if (Object.keys(monthsObj).length > 0) {
      postersByYear[yearFolder.name] = monthsObj;
    }
  }
  
  return postersByYear;
}

app.get("/", async (c) => {
  try {
    const postersByYear = await fetchPosters();
    return c.json({ success: true, postersByYear });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

Deno.serve(app.fetch);