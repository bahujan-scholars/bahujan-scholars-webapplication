-- Backfill existing profile phone values to include country code inline.
-- Keeps country_code columns for compatibility, but normalizes displayed/stored phone numbers.

UPDATE mentor_profiles
SET phone = concat_ws(' ', nullif(trim(country_code), ''), nullif(trim(phone), ''))
WHERE nullif(trim(phone), '') IS NOT NULL
  AND nullif(trim(country_code), '') IS NOT NULL
  AND left(trim(phone), length(trim(country_code))) <> trim(country_code);

UPDATE mentee_profiles
SET phone = concat_ws(' ', nullif(trim(country_code), ''), nullif(trim(phone), ''))
WHERE nullif(trim(phone), '') IS NOT NULL
  AND nullif(trim(country_code), '') IS NOT NULL
  AND left(trim(phone), length(trim(country_code))) <> trim(country_code);

UPDATE member_profiles
SET mobile = concat_ws(' ', nullif(trim(country_code), ''), nullif(trim(mobile), ''))
WHERE nullif(trim(mobile), '') IS NOT NULL
  AND nullif(trim(country_code), '') IS NOT NULL
  AND left(trim(mobile), length(trim(country_code))) <> trim(country_code);
