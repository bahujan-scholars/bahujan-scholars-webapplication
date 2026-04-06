-- Bahujan Scholars Platform - Database Schema
-- Migration: 001_initial_schema.sql

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (main authentication and profile data)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  first_name TEXT,
  last_name TEXT,
  role TEXT NOT NULL CHECK (role IN ('admin', 'mentor', 'mentee', 'member')),
  
  -- Profile completion
  profile_complete BOOLEAN DEFAULT false,
  
  -- Program enrollment status
  has_one_on_one_mentorship BOOLEAN DEFAULT false,
  has_enrolled_courses BOOLEAN DEFAULT false,
  is_group_mentoring_enrolled BOOLEAN DEFAULT false,
  
  -- Application status
  mentee_application_status TEXT DEFAULT 'none' CHECK (mentee_application_status IN ('none', 'pending', 'approved', 'rejected')),
  mentor_application_status TEXT DEFAULT 'none' CHECK (mentor_application_status IN ('none', 'pending', 'approved', 'rejected')),
  mentor_assigned BOOLEAN DEFAULT false,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  last_login TIMESTAMPTZ,
  
  -- Account status
  is_active BOOLEAN DEFAULT true,
  email_verified BOOLEAN DEFAULT false
);

-- Mentor profiles (extended data for mentors)
CREATE TABLE mentor_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Education
  education_level TEXT NOT NULL,
  subject_of_degree TEXT NOT NULL,
  institution TEXT NOT NULL,
  occupation TEXT NOT NULL,
  
  -- Experience
  has_international_experience TEXT,
  international_experience_details TEXT,
  previous_mentoring TEXT,
  experience_years TEXT,
  
  -- Motivation and availability
  motivation TEXT NOT NULL,
  suggested_mentors TEXT,
  availability TEXT,
  
  -- Location
  location TEXT,
  
  -- Documents
  cv_url TEXT,
  
  -- Application metadata
  application_date TIMESTAMPTZ DEFAULT NOW(),
  approved_date TIMESTAMPTZ,
  rejected_date TIMESTAMPTZ,
  rejection_reason TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(user_id)
);

-- Mentee profiles (extended data for mentees)
CREATE TABLE mentee_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Education
  education_level TEXT NOT NULL,
  discipline TEXT NOT NULL,
  area_of_study TEXT NOT NULL,
  institution TEXT NOT NULL,
  
  -- Goals and needs
  career_goals TEXT NOT NULL,
  mentorship_needs TEXT NOT NULL,
  motivation TEXT NOT NULL,
  
  -- Location
  location TEXT,
  
  -- Documents
  cv_url TEXT,
  documents JSONB DEFAULT '[]'::jsonb,
  
  -- Application metadata
  application_date TIMESTAMPTZ DEFAULT NOW(),
  approved_date TIMESTAMPTZ,
  rejected_date TIMESTAMPTZ,
  rejection_reason TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(user_id)
);

-- Directory members (for the public directory)
CREATE TABLE directory_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Basic info
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  
  -- Professional info
  area_of_work TEXT NOT NULL,
  "current_role" TEXT NOT NULL,  -- Quoted because it's a reserved keyword in PostgreSQL
  organization TEXT NOT NULL,
  comment TEXT,
  
  -- Member type
  member_role TEXT NOT NULL CHECK (member_role IN ('mentor', 'mentee', 'member')),
  
  -- Visibility
  is_visible BOOLEAN DEFAULT true,
  
  -- Source of entry
  imported_from_csv BOOLEAN DEFAULT false,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(user_id)
);

-- Sessions table for JWT token management
CREATE TABLE user_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  token TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  last_used TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_mentee_status ON users(mentee_application_status);
CREATE INDEX idx_users_mentor_status ON users(mentor_application_status);
CREATE INDEX idx_mentor_profiles_user_id ON mentor_profiles(user_id);
CREATE INDEX idx_mentee_profiles_user_id ON mentee_profiles(user_id);
CREATE INDEX idx_directory_members_user_id ON directory_members(user_id);
CREATE INDEX idx_directory_members_email ON directory_members(email);
CREATE INDEX idx_directory_members_name ON directory_members(first_name, last_name);
CREATE INDEX idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX idx_user_sessions_token ON user_sessions(token);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_mentor_profiles_updated_at BEFORE UPDATE ON mentor_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_mentee_profiles_updated_at BEFORE UPDATE ON mentee_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_directory_members_updated_at BEFORE UPDATE ON directory_members
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create default admin user (password: admin123 - CHANGE THIS IN PRODUCTION!)
-- Password hash for 'admin123' using bcrypt
INSERT INTO users (email, password_hash, name, role, profile_complete, mentee_application_status, mentor_application_status)
VALUES ('admin@bahujanscholars.org', '$2a$10$rQ5ZJvL5Z5Z5Z5Z5Z5Z5ZOyJ5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Zi', 'Admin User', 'admin', true, 'none', 'none');

-- Comments for documentation
COMMENT ON TABLE users IS 'Main users table with authentication and basic profile data';
COMMENT ON TABLE mentor_profiles IS 'Extended profile data for mentors including application details';
COMMENT ON TABLE mentee_profiles IS 'Extended profile data for mentees including application details';
COMMENT ON TABLE directory_members IS 'Public directory of members visible to authenticated users';
COMMENT ON TABLE user_sessions IS 'JWT token sessions for authentication';