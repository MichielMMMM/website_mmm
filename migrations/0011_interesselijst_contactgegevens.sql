ALTER TABLE waitlist_signups
  ADD COLUMN first_name TEXT
  CHECK (first_name IS NULL OR length(trim(first_name)) BETWEEN 1 AND 80);

ALTER TABLE waitlist_signups
  ADD COLUMN last_name TEXT
  CHECK (last_name IS NULL OR length(trim(last_name)) BETWEEN 1 AND 80);

ALTER TABLE waitlist_signups
  ADD COLUMN phone TEXT
  CHECK (phone IS NULL OR length(trim(phone)) BETWEEN 5 AND 40);
