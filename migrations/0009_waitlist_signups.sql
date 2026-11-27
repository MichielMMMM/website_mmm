CREATE TABLE waitlist_signups (
  id TEXT PRIMARY KEY NOT NULL,
  full_name TEXT NOT NULL CHECK (length(trim(full_name)) BETWEEN 2 AND 200),
  email TEXT NOT NULL UNIQUE CHECK (length(email) BETWEEN 5 AND 254 AND email = lower(trim(email))),
  consent_text TEXT NOT NULL,
  consent_version TEXT NOT NULL,
  consented_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX waitlist_signups_consented_at ON waitlist_signups (consented_at);
