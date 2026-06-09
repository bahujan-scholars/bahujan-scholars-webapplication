-- Expand profile persistence to support all signup fields across roles

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Mentor profile additions
ALTER TABLE mentor_profiles
  ADD COLUMN IF NOT EXISTS phone TEXT,
  ADD COLUMN IF NOT EXISTS country TEXT;

-- Mentee profile additions
ALTER TABLE mentee_profiles
  ADD COLUMN IF NOT EXISTS phone TEXT,
  ADD COLUMN IF NOT EXISTS city TEXT,
  ADD COLUMN IF NOT EXISTS country TEXT,
  ADD COLUMN IF NOT EXISTS social_engagement TEXT,
  ADD COLUMN IF NOT EXISTS currently_pursuing TEXT,
  ADD COLUMN IF NOT EXISTS pursuing_degree_name TEXT,
  ADD COLUMN IF NOT EXISTS pursuing_institution TEXT,
  ADD COLUMN IF NOT EXISTS mentor_interest TEXT;

-- Community/member profile table for full community signup data
CREATE TABLE IF NOT EXISTS member_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,

  education_level TEXT,
  institution_name TEXT,
  subject_area TEXT,

  current_status TEXT,
  other_status_text TEXT,

  student_degree_program TEXT,
  student_college TEXT,

  faculty_position TEXT,
  faculty_discipline TEXT,
  faculty_college TEXT,

  professional_position TEXT,
  professional_area TEXT,

  associated_institution TEXT,
  research_area TEXT,

  city TEXT,
  country TEXT,
  mobile TEXT,

  mentor_interest TEXT,

  application_date TIMESTAMPTZ DEFAULT NOW(),
  approved_date TIMESTAMPTZ,
  rejected_date TIMESTAMPTZ,
  rejection_reason TEXT,

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(user_id)
);

CREATE INDEX IF NOT EXISTS idx_member_profiles_user_id ON member_profiles(user_id);

DROP TRIGGER IF EXISTS update_member_profiles_updated_at ON member_profiles;
CREATE TRIGGER update_member_profiles_updated_at BEFORE UPDATE ON member_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
