-- Backfill missing role-specific profile rows for existing users.
-- Safe to run multiple times (idempotent via WHERE NOT EXISTS checks).

-- 1) Ensure every mentor has a mentor_profiles row.
INSERT INTO mentor_profiles (
  user_id,
  education_level,
  subject_of_degree,
  institution,
  occupation,
  has_international_experience,
  international_experience_details,
  previous_mentoring,
  experience_years,
  motivation,
  suggested_mentors,
  availability,
  location,
  cv_url,
  application_date,
  created_at,
  updated_at
)
SELECT
  u.id,
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  COALESCE(u.created_at, NOW()),
  NOW(),
  NOW()
FROM users u
WHERE u.role = 'mentor'
  AND NOT EXISTS (
    SELECT 1
    FROM mentor_profiles mp
    WHERE mp.user_id = u.id
  );

-- 2) Ensure every mentee has a mentee_profiles row.
INSERT INTO mentee_profiles (
  user_id,
  education_level,
  discipline,
  area_of_study,
  institution,
  career_goals,
  mentorship_needs,
  motivation,
  location,
  cv_url,
  documents,
  application_date,
  created_at,
  updated_at
)
SELECT
  u.id,
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '[]'::jsonb,
  COALESCE(u.created_at, NOW()),
  NOW(),
  NOW()
FROM users u
WHERE u.role = 'mentee'
  AND NOT EXISTS (
    SELECT 1
    FROM mentee_profiles mp
    WHERE mp.user_id = u.id
  );

-- 3) Ensure every member has a member_profiles row.
INSERT INTO member_profiles (
  user_id,
  application_date,
  created_at,
  updated_at
)
SELECT
  u.id,
  COALESCE(u.created_at, NOW()),
  NOW(),
  NOW()
FROM users u
WHERE u.role = 'member'
  AND NOT EXISTS (
    SELECT 1
    FROM member_profiles mp
    WHERE mp.user_id = u.id
  );
