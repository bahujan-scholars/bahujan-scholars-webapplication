-- Add missing profile columns so all captured signup fields can be persisted.

ALTER TABLE mentor_profiles
  ADD COLUMN IF NOT EXISTS country_code TEXT,
  ADD COLUMN IF NOT EXISTS consent_accepted BOOLEAN DEFAULT false;

ALTER TABLE mentee_profiles
  ADD COLUMN IF NOT EXISTS country_code TEXT,
  ADD COLUMN IF NOT EXISTS current_position TEXT,
  ADD COLUMN IF NOT EXISTS professional_institution TEXT,
  ADD COLUMN IF NOT EXISTS area_of_expertise TEXT,
  ADD COLUMN IF NOT EXISTS confirmation_name TEXT,
  ADD COLUMN IF NOT EXISTS consent_accepted BOOLEAN DEFAULT false;

ALTER TABLE member_profiles
  ADD COLUMN IF NOT EXISTS country_code TEXT,
  ADD COLUMN IF NOT EXISTS consent_accepted BOOLEAN DEFAULT false;
