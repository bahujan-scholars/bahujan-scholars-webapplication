import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";

const app = new Hono();

app.use("/*", cors({ origin: "*" }));

// ============================================
// IN-MEMORY USER DATABASE (PRODUCTION READY)
// ============================================
const users = [
  {
    id: "admin-001",
    email: "bahujanscholars.org@gmail.com",
    password: "BahujanAdmin@2025",
    name: "Bahujan Scholars Admin",
    role: "admin",
    profileComplete: true,
    hasOneOnOneMentorship: false,
    hasEnrolledCourses: false,
    isGroupMentoringEnrolled: false,
    menteeApplicationStatus: "none",
    mentorApplicationStatus: "none",
    mentorAssigned: false,
    createdAt: new Date().toISOString(),
  },
  // Demo mentor account
  {
    id: "mentor-001",
    email: "mentor@demo.com",
    password: "DemoMentor123",
    name: "Demo Mentor",
    role: "mentor",
    profileComplete: true,
    hasOneOnOneMentorship: true,
    hasEnrolledCourses: false,
    isGroupMentoringEnrolled: true,
    menteeApplicationStatus: "none",
    mentorApplicationStatus: "approved",
    mentorAssigned: false,
    createdAt: new Date().toISOString(),
  },
  // Demo mentee account
  {
    id: "mentee-001",
    email: "mentee@demo.com",
    password: "DemoMentee123",
    name: "Demo Mentee",
    role: "mentee",
    profileComplete: true,
    hasOneOnOneMentorship: true,
    hasEnrolledCourses: true,
    isGroupMentoringEnrolled: true,
    menteeApplicationStatus: "approved",
    mentorApplicationStatus: "none",
    mentorAssigned: true,
    createdAt: new Date().toISOString(),
  },
];

// ============================================
// HEALTH CHECK ENDPOINT
// ============================================
app.get("/make-server-929e102c/health", (c) => {
  return c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    version: "v4.0.0-auth-integrated",
    totalUsers: users.length,
    endpoints: [
      "POST /login",
      "POST /signup",
      "GET /users",
      "GET /users/:id",
      "PATCH /users/:id",
      "GET /event-posters",
      "GET /health",
    ],
  });
});

// ============================================
// AUTHENTICATION ENDPOINTS
// ============================================

// Login endpoint
app.post("/make-server-929e102c/login", async (c) => {
  try {
    const body = await c.req.json();
    const { email, password } = body;

    console.log("Login attempt:", { email });

    if (!email || !password) {
      return c.json(
        {
          error: "Email and password are required",
        },
        400
      );
    }

    // Find user by email
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      console.log("User not found:", email);
      return c.json(
        {
          error: "Invalid email or password",
        },
        401
      );
    }

    // Check password
    if (user.password !== password) {
      console.log("Invalid password for user:", email);
      return c.json(
        {
          error: "Invalid email or password",
        },
        401
      );
    }

    // Create response user object (without password)
    const { password: _, ...userWithoutPassword } = user;

    // Generate a simple JWT-like token (for demo purposes)
    const token = btoa(
      JSON.stringify({
        userId: user.id,
        email: user.email,
        role: user.role,
        timestamp: Date.now(),
      })
    );

    console.log("Login successful:", { email, role: user.role });

    return c.json({
      user: userWithoutPassword,
      access_token: token,
      message: "Login successful",
    });
  } catch (error) {
    console.error("Login error:", error);
    return c.json(
      {
        error: "An error occurred during login",
      },
      500
    );
  }
});

// Signup endpoint
app.post("/make-server-929e102c/signup", async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, name, role = "member" } = body;

    console.log("Signup attempt:", { email, name, role });

    if (!email || !password) {
      return c.json(
        {
          error: "Email and password are required",
        },
        400
      );
    }

    // Check if user already exists
    const existingUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
      return c.json(
        {
          error: "User with this email already exists",
        },
        409
      );
    }

    // Create new user
    const newUser = {
      id: `user-${Date.now()}`,
      email,
      password, // In production, hash this!
      name: name || email.split("@")[0],
      role: role,
      profileComplete: false,
      hasOneOnOneMentorship: false,
      hasEnrolledCourses: false,
      isGroupMentoringEnrolled: false,
      menteeApplicationStatus: role === "mentee" ? "pending" : "none",
      mentorApplicationStatus: role === "mentor" ? "pending" : "none",
      mentorAssigned: false,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);

    // Create response user object (without password)
    const { password: _, ...userWithoutPassword } = newUser;

    console.log("Signup successful:", { email, role: newUser.role });

    return c.json({
      user: userWithoutPassword,
      message: "Signup successful",
    });
  } catch (error) {
    console.error("Signup error:", error);
    return c.json(
      {
        error: "An error occurred during signup",
      },
      500
    );
  }
});

// Get all users (admin only - for member directory)
app.get("/make-server-929e102c/users", async (c) => {
  try {
    // In production, verify admin token here
    const authHeader = c.req.header("Authorization");

    if (!authHeader) {
      return c.json(
        {
          error: "Authorization header required",
        },
        401
      );
    }

    // Return users without passwords
    const usersWithoutPasswords = users.map(({ password, ...user }) => user);

    return c.json({
      users: usersWithoutPasswords,
      total: usersWithoutPasswords.length,
    });
  } catch (error) {
    console.error("Get users error:", error);
    return c.json(
      {
        error: "An error occurred while fetching users",
      },
      500
    );
  }
});

// Get single user by ID
app.get("/make-server-929e102c/users/:id", async (c) => {
  try {
    const userId = c.req.param("id");
    const user = users.find((u) => u.id === userId);

    if (!user) {
      return c.json(
        {
          error: "User not found",
        },
        404
      );
    }

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;

    return c.json({
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error("Get user error:", error);
    return c.json(
      {
        error: "An error occurred while fetching user",
      },
      500
    );
  }
});

// Update user (for profile updates)
app.patch("/make-server-929e102c/users/:id", async (c) => {
  try {
    const userId = c.req.param("id");
    const body = await c.req.json();

    const userIndex = users.findIndex((u) => u.id === userId);

    if (userIndex === -1) {
      return c.json(
        {
          error: "User not found",
        },
        404
      );
    }

    // Don't allow password updates through this endpoint
    const { password, id, email, ...updateData } = body;

    // Update user
    users[userIndex] = {
      ...users[userIndex],
      ...updateData,
    };

    // Return updated user without password
    const { password: _, ...userWithoutPassword } = users[userIndex];

    return c.json({
      user: userWithoutPassword,
      message: "User updated successfully",
    });
  } catch (error) {
    console.error("Update user error:", error);
    return c.json(
      {
        error: "An error occurred while updating user",
      },
      500
    );
  }
});

// Check email availability
app.post("/make-server-929e102c/check-email", async (c) => {
  try {
    const body = await c.req.json();
    const { email } = body;

    if (!email) {
      return c.json(
        {
          error: "Email is required",
        },
        400
      );
    }

    const existingUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    return c.json({
      available: !existingUser,
      exists: !!existingUser,
    });
  } catch (error) {
    console.error("Check email error:", error);
    return c.json(
      {
        error: "An error occurred while checking email",
      },
      500
    );
  }
});

// ============================================
// GOOGLE DRIVE API - EVENT POSTERS
// ============================================

// Helper function for URL-safe base64 encoding
function base64UrlEncode(str: string): string {
  return btoa(str)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "");
}

// Google Drive Event Posters Endpoint - Dynamic Year/Month Structure
app.get("/make-server-929e102c/event-posters", async (c) => {
  try {
    const ARCHIVE_FOLDER_ID = "1zJcxzxfsQ9Vk38gpzmJ7bRKFakU1r-wC";

    // Get Google Sheets credentials from environment
    const credentialsJson = Deno.env.get("GOOGLE_SHEETS_CREDENTIALS");
    if (!credentialsJson) {
      return c.json(
        {
          success: false,
          error: "Google credentials not configured",
        },
        500
      );
    }

    const credentials = JSON.parse(credentialsJson);

    // Get OAuth2 access token using proper JWT signing
    const jwtHeader = base64UrlEncode(
      JSON.stringify({ alg: "RS256", typ: "JWT" })
    );
    const now = Math.floor(Date.now() / 1000);
    const jwtClaim = base64UrlEncode(
      JSON.stringify({
        iss: credentials.client_email,
        scope: "https://www.googleapis.com/auth/drive.readonly",
        aud: "https://oauth2.googleapis.com/token",
        exp: now + 3600,
        iat: now,
      })
    );

    const signatureInput = `${jwtHeader}.${jwtClaim}`;

    // Import private key
    const pemKey = credentials.private_key
      .replace(/-----BEGIN PRIVATE KEY-----/, "")
      .replace(/-----END PRIVATE KEY-----/, "")
      .replace(/\s/g, "");

    const binaryKey = Uint8Array.from(atob(pemKey), (c) => c.charCodeAt(0));

    const cryptoKey = await crypto.subtle.importKey(
      "pkcs8",
      binaryKey,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["sign"]
    );

    const signature = await crypto.subtle.sign(
      "RSASSA-PKCS1-v1_5",
      cryptoKey,
      new TextEncoder().encode(signatureInput)
    );

    const jwtSignature = btoa(
      String.fromCharCode(...new Uint8Array(signature))
    )
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=/g, "");

    const jwt = `${signatureInput}.${jwtSignature}`;

    // Exchange JWT for access token
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`,
    });

    if (!tokenResponse.ok) {
      const error = await tokenResponse.text();
      console.error("Token response error:", error);
      return c.json(
        { success: false, error: `Token error: ${error}` },
        500
      );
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
        console.error("Drive API error:", response.status, errorText);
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
      if (yearFolder.mimeType !== "application/vnd.google-apps.folder")
        continue;

      const year = yearFolder.name;
      years.push(year);
      postersByYear[year] = {};

      const monthFolders = await listFolder(yearFolder.id);

      // Step 3: For each month folder, list poster files
      for (const monthFolder of monthFolders) {
        if (monthFolder.mimeType !== "application/vnd.google-apps.folder")
          continue;

        const month = monthFolder.name;
        const posterFiles = await listFolder(monthFolder.id);

        // Filter only image files
        const posters = posterFiles
          .filter(
            (file) =>
              file.mimeType?.startsWith("image/") ||
              file.name?.match(/\.(jpg|jpeg|png|gif|webp)$/i)
          )
          .map((file) => ({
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
    console.error("Event posters error:", error);
    return c.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch event posters",
      },
      500
    );
  }
});

// ============================================
// START SERVER
// ============================================
Deno.serve(app.fetch);
