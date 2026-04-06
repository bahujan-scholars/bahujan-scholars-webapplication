import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";

const app = new Hono();

app.use("/*", cors({ origin: "*" }));

// In-memory user database (for demo - replace with real database in production)
// Password is stored as-is for demo purposes - use proper hashing in production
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

// Health check endpoint
app.get("/make-server-929e102c/health", (c) => {
  return c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    version: "v1.0.0-auth",
    totalUsers: users.length,
  });
});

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
    const token = btoa(JSON.stringify({
      userId: user.id,
      email: user.email,
      role: user.role,
      timestamp: Date.now(),
    }));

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
      role: role as "mentor" | "mentee" | "member" | "admin",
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

Deno.serve(app.fetch);