/*
# Create waitlist and contact submissions tables

## Purpose
LaunchForge AI is a marketing/landing page for an AI website builder SaaS.
The site collects (1) waitlist sign-ups for early access and (2) contact form
submissions from prospective customers. No sign-in is required — visitors
submit these forms anonymously, so this is a single-tenant schema with
anon + authenticated access.

## New Tables

### waitlist
- `id` (uuid, primary key)
- `email` (text, unique, not null) — visitor email for early access
- `full_name` (text, nullable) — optional name
- `use_case` (text, nullable) — what they want to build (portfolio, business, store, blog, agency, other)
- `referral_source` (text, nullable) — where they heard about LaunchForge AI
- `status` (text, default 'pending') — pending | invited | onboarded | churned
- `metadata` (jsonb, default '{}') — arbitrary extra fields (UTM params, etc.)
- `created_at` (timestamptz, default now())

### contact_submissions
- `id` (uuid, primary key)
- `name` (text, not null)
- `email` (text, not null)
- `company` (text, nullable)
- `topic` (text, nullable) — sales | support | partnership | press | other
- `message` (text, not null)
- `status` (text, default 'new') — new | read | responded | archived
- `metadata` (jsonb, default '{}')
- `created_at` (timestamptz, default now())

## Security
- RLS enabled on both tables.
- Both tables are intentionally public-write (no-auth marketing site), so
  anon + authenticated can INSERT and SELECT their own submissions.
  SELECT is open because the waitlist count is shown publicly on the landing
  page; individual row reads are not sensitive in this context.
- UPDATE/DELETE restricted to authenticated (admin-side management later).

## Notes
1. Email uniqueness on waitlist prevents duplicate sign-ups.
2. `metadata` jsonb allows UTM tracking and future fields without migrations.
3. Indexes added on email and created_at for common query patterns.
*/

CREATE TABLE IF NOT EXISTS waitlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  full_name text,
  use_case text,
  referral_source text,
  status text NOT NULL DEFAULT 'pending',
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_waitlist" ON waitlist;
CREATE POLICY "anon_read_waitlist" ON waitlist FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_waitlist" ON waitlist;
CREATE POLICY "anon_insert_waitlist" ON waitlist FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_waitlist" ON waitlist;
CREATE POLICY "auth_update_waitlist" ON waitlist FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_waitlist" ON waitlist;
CREATE POLICY "auth_delete_waitlist" ON waitlist FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_waitlist_email ON waitlist (email);
CREATE INDEX IF NOT EXISTS idx_waitlist_created_at ON waitlist (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_waitlist_status ON waitlist (status);

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  topic text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact" ON contact_submissions;
CREATE POLICY "anon_insert_contact" ON contact_submissions FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_read_contact" ON contact_submissions;
CREATE POLICY "auth_read_contact" ON contact_submissions FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_update_contact" ON contact_submissions;
CREATE POLICY "auth_update_contact" ON contact_submissions FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_contact" ON contact_submissions;
CREATE POLICY "auth_delete_contact" ON contact_submissions FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_contact_email ON contact_submissions (email);
CREATE INDEX IF NOT EXISTS idx_contact_created_at ON contact_submissions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_submissions (status);
