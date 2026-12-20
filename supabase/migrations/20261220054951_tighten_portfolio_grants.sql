/*
# Tighten grants on portfolio content tables

1. Plain-English summary
   The database platform gives new tables broad default write permissions.
   Row Level Security already blocks unauthorized writes, but this migration
   also removes the unnecessary write privileges from the public roles so
   visitors can only ever read portfolio content and send messages.

2. Changes
   - Revoke INSERT, UPDATE, DELETE on `profile`, `projects`, `skills`,
     `experience` from `anon` and `authenticated`. They keep SELECT only.
   - Revoke UPDATE, DELETE on `messages` from `anon` and `authenticated`
     (visitors send new messages; they cannot edit or erase them).
   - `service_role` keeps full access for future admin tooling.

3. Security
   - No policy changes. RLS remains the enforcement layer; this is
     defense-in-depth at the privilege level.
*/

REVOKE INSERT, UPDATE, DELETE ON profile, projects, skills, experience FROM anon, authenticated;
REVOKE UPDATE, DELETE ON messages FROM anon, authenticated;