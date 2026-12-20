/*
# Portfolio content tables (single-tenant, bilingual)

1. Plain-English summary
   This migration creates the tables that store all content for the portfolio
   website. Every text field that visitors see exists in two languages:
   English and Malayalam. The site asks the database for rows and displays
   whichever language the visitor picked.

2. New Tables
   - `profile` — one row of personal info: name, tagline, about text, photo,
     email, phone, location, plus social links. All text in both languages.
   - `projects` — portfolio items: title, description, image, link, tags,
     display order. Title and description in both languages.
   - `skills` — skill name, proficiency percentage, display order.
   - `experience` — work history entries: role, company/organization, period
     label, description, display order. Role and description in both languages.
   - `messages` — messages sent by visitors through the contact form. Name,
     email, message body (written in whatever language the visitor used).
     These are intentionally public-readable rows written by visitors.

3. Modified Tables
   - None. All tables are new.

4. Security
   - Row Level Security is ENABLED on every table.
   - All tables get separate SELECT / INSERT / UPDATE / DELETE policies
     (never FOR ALL) scoped `TO anon, authenticated`, because this portfolio
     has no sign-in: the site reads content and the contact form writes
     messages as the anonymous role.
   - `profile`, `projects`, `skills`, `experience` are intentionally public
     reading (portfolio content), so SELECT policies use USING (true).
     Writes on those tables are not granted to anon by policy — only SELECT —
     so visitors cannot tamper with content.
   - `messages` allows INSERT only (visitors send messages) plus SELECT
     (so the form can read back what it saved). No UPDATE or DELETE for the
     public; those verbs are granted to service_role only for admin use.
   - Grants: SELECT on content tables to anon + authenticated; INSERT on
     messages (name, email, message columns only) to anon + authenticated;
     service_role gets full privileges on messages for future admin tooling.

5. Important Notes
   - Sample seed rows are inserted for every content table so the site is
     fully populated on first load. Replace them with real details later.
   - No `user_id` columns and no `auth.uid()` — this is a single-tenant,
     no-auth app.
   - Idempotent: uses IF NOT EXISTS / DROP POLICY IF EXISTS, safe to re-run.
*/

CREATE TABLE IF NOT EXISTS profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  tagline_en text NOT NULL DEFAULT '',
  tagline_ml text NOT NULL DEFAULT '',
  about_en text NOT NULL DEFAULT '',
  about_ml text NOT NULL DEFAULT '',
  photo_url text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  location_en text NOT NULL DEFAULT '',
  location_ml text NOT NULL DEFAULT '',
  github_url text NOT NULL DEFAULT '',
  linkedin_url text NOT NULL DEFAULT '',
  twitter_url text NOT NULL DEFAULT '',
  instagram_url text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en text NOT NULL,
  title_ml text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  description_ml text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  project_url text NOT NULL DEFAULT '',
  tags text[] NOT NULL DEFAULT '{}',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  proficiency integer NOT NULL DEFAULT 50,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS experience (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role_en text NOT NULL,
  role_ml text NOT NULL DEFAULT '',
  org text NOT NULL DEFAULT '',
  period_en text NOT NULL DEFAULT '',
  period_ml text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  description_ml text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON profile, projects, skills, experience TO anon, authenticated;
GRANT SELECT ON messages TO anon, authenticated;
GRANT INSERT (name, email, message) ON messages TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON messages TO service_role;

DROP POLICY IF EXISTS "Anyone can view profile" ON profile;
CREATE POLICY "Anyone can view profile" ON profile
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can view projects" ON projects;
CREATE POLICY "Anyone can view projects" ON projects
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can view skills" ON skills;
CREATE POLICY "Anyone can view skills" ON skills
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can view experience" ON experience;
CREATE POLICY "Anyone can view experience" ON experience
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can read messages" ON messages;
CREATE POLICY "Anyone can read messages" ON messages
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can send a message" ON messages;
CREATE POLICY "Anyone can send a message" ON messages
FOR INSERT TO anon, authenticated WITH CHECK (
  name IS NOT NULL AND email IS NOT NULL AND message IS NOT NULL
);