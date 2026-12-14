-- Primary application schema for the SDLC Blueprint service.
-- Declared in .fides/datamap.yml and .noru/privacy-datamap.yml for GDPR Art. 30 & Privacy Data Map sync.

CREATE TABLE accounts (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  last_login_ip INET,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE support_tickets (
  id UUID PRIMARY KEY,
  account_id UUID NOT NULL REFERENCES accounts(id),
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  ai_summary TEXT,
  reviewed_by TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
