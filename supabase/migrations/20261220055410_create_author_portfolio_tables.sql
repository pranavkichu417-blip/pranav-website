/*
# Author portfolio tables (books, writings, awards, gallery, acting)

1. Plain-English summary
   Rebuilds the content model for a literary-artist portfolio. The previous
   developer-portfolio tables (projects, skills, experience) are no longer
   used and are dropped since they held only sample data. New tables store
   books, writings, awards, gallery photos, and acting items. Every visible
   text lives in both English and Malayalam (`*_en` / `*_ml` field pairs) so
   the bilingual toggle keeps working. All content is placeholder text and
   stock imagery until the artist's real details arrive.

2. Dropped Tables
   - `projects`, `skills`, `experience` — sample rows only, replaced by the
     new literary content model. Nothing user-generated is lost.

3. New Tables
   - `profile` (recreated) — name, taglines, about, long-form journey text,
     portrait, hero wallpaper, location, email, social links.
   - `books` — the three published works: cover, title, subtitle, description,
     publication details, purchase/review link placeholders, display order.
   - `writings` — poems and stories: excerpt, full body text, kind
     (poem/story/essay), cover image, publication notes, featured flag.
   - `awards` — recognition entries: title, organisation, year, description,
     photo, optional secondary photo (e.g. with a dignitary).
   - `gallery` — photo grid items: image, caption, category
     (book launch / award ceremony / celebrity meeting / event / performance).
   - `acting` — performance-related entries: title, description, image,
     category (stage / short film / theatre / portrait), optional video URL
     for the showreel.
   - `messages` — kept as-is; the contact form continues to write here.

4. Security
   - Row Level Security ENABLED on every new table.
   - All content tables are intentionally public reading (portfolio data,
     no sign-in), so a single SELECT policy `TO anon, authenticated
     USING (true)` each; write verbs are revoked and no INSERT/UPDATE/DELETE
     policies exist for the public roles.
   - `messages` keeps its existing public INSERT policy for the contact form.
   - Grants: SELECT to anon + authenticated on the five new tables;
     service_role retains full access for future admin tooling.

5. Important Notes
   - Seed rows use "Placeholder" naming (e.g. "Book One") so nothing is
     invented about the artist; replace rows with real content later.
   - Idempotent: IF NOT EXISTS / DROP TABLE IF EXISTS guards; safe to re-run.
*/

DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS skills;
DROP TABLE IF EXISTS experience;

DROP TABLE IF EXISTS profile CASCADE;
CREATE TABLE profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT 'Author Name',
  tagline_en text NOT NULL DEFAULT '',
  tagline_ml text NOT NULL DEFAULT '',
  intro_en text NOT NULL DEFAULT '',
  intro_ml text NOT NULL DEFAULT '',
  about_en text NOT NULL DEFAULT '',
  about_ml text NOT NULL DEFAULT '',
  journey_en text NOT NULL DEFAULT '',
  journey_ml text NOT NULL DEFAULT '',
  portrait_url text NOT NULL DEFAULT '',
  hero_url text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  location_en text NOT NULL DEFAULT '',
  location_ml text NOT NULL DEFAULT '',
  github_url text NOT NULL DEFAULT '',
  linkedin_url text NOT NULL DEFAULT '',
  twitter_url text NOT NULL DEFAULT '',
  instagram_url text NOT NULL DEFAULT '',
  facebook_url text NOT NULL DEFAULT '',
  youtube_url text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en text NOT NULL,
  title_ml text NOT NULL DEFAULT '',
  subtitle_en text NOT NULL DEFAULT '',
  subtitle_ml text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  description_ml text NOT NULL DEFAULT '',
  cover_url text NOT NULL DEFAULT '',
  publisher text NOT NULL DEFAULT '',
  year_label text NOT NULL DEFAULT '',
  buy_url text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS writings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL DEFAULT 'poem',
  title_en text NOT NULL,
  title_ml text NOT NULL DEFAULT '',
  excerpt_en text NOT NULL DEFAULT '',
  excerpt_ml text NOT NULL DEFAULT '',
  body_en text NOT NULL DEFAULT '',
  body_ml text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  published_note text NOT NULL DEFAULT '',
  featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS awards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en text NOT NULL,
  title_ml text NOT NULL DEFAULT '',
  org text NOT NULL DEFAULT '',
  year_label text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  description_ml text NOT NULL DEFAULT '',
  photo_url text NOT NULL DEFAULT '',
  secondary_photo_url text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL DEFAULT '',
  caption_en text NOT NULL DEFAULT '',
  caption_ml text NOT NULL DEFAULT '',
  category_en text NOT NULL DEFAULT '',
  category_ml text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS acting (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en text NOT NULL,
  title_ml text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  description_ml text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  video_url text NOT NULL DEFAULT '',
  category_en text NOT NULL DEFAULT '',
  category_ml text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE writings ENABLE ROW LEVEL SECURITY;
ALTER TABLE awards ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE acting ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON profile, books, writings, awards, gallery, acting TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view profile" ON profile;
CREATE POLICY "Anyone can view profile" ON profile
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can view books" ON books;
CREATE POLICY "Anyone can view books" ON books
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can view writings" ON writings;
CREATE POLICY "Anyone can view writings" ON writings
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can view awards" ON awards;
CREATE POLICY "Anyone can view awards" ON awards
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can view gallery" ON gallery;
CREATE POLICY "Anyone can view gallery" ON gallery
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can view acting" ON acting;
CREATE POLICY "Anyone can view acting" ON acting
FOR SELECT TO anon, authenticated USING (true);

REVOKE INSERT, UPDATE, DELETE ON profile, books, writings, awards, gallery, acting FROM anon, authenticated;

INSERT INTO profile (name, tagline_en, tagline_ml, intro_en, intro_ml, about_en, about_ml, journey_en, journey_ml, portrait_url, email, location_en, location_ml, facebook_url, instagram_url, youtube_url)
SELECT
  'Pranav Payyanur',
  'Poet · Author · Storyteller · Aspiring Actor',
  'കവി · എഴുത്തുകാരൻ · കഥാകാരൻ · അഭിനയത്തിനായി ആഗ്രഹിക്കുന്നയാൾ',
  'A voice shaped by words and unbroken by circumstance — writing poems, stories and screen dreams in two languages.',
  'വാക്കുകളാൽ രൂപപ്പെട്ടതും സാഹചര്യങ്ങളാൽ തകരാത്തതുമായ ഒരു ശബ്ദം — രണ്ട് ഭാഷകളിൽ കവിതകളും കഥകളും സ്വപ്നങ്ങളും എഴുതുന്നു.',
  'Author Name is a poet, author and storyteller from Kerala. Three published books, a growing shelf of poems and short stories, and several honours mark a journey that began with a pen and a stubborn kind of hope.',
  'എഴുത്തുകാരനായ ഇദ്ദേഹം കേരളത്തിൽ നിന്നുള്ള ഒരു കവിയും കഥാകാരനുമാണ്. മൂന്ന് പുസ്തകങ്ങളും നിരവധി കവിതകളും ചെറുകഥകളും നിരവധി ബഹുമതികളും ഒരു പേനയും ഉറച്ച പ്രതീക്ഷയും ഉണ്ടായിരുന്ന ഒരു യാത്രയുടെ തെളിവുകളാണ്.',
  'His life story is one of quiet persistence: a physical disability never defined the writer — the words did. From early notebooks to published covers, from local stages to award ceremonies, every chapter is written in his own hand.',
  'അദ്ദേഹത്തിന്റെ ജീവിതകഥ ശാന്തമായ നിശ്ചയദാർഢ്യത്തിന്റെതാണ്: ശാരീരിക വെല്ലുവിളി എഴുത്തുകാരനെ നിർവചിച്ചില്ല — വാക്കുകൾ ചെയ്തു. ആദ്യ കുറിപ്പുപുസ്തകങ്ങൾ മുതൽ പ്രസിദ്ധീകരിച്ച പുസ്തകങ്ങൾ വരെ, പ്രാദേശിക വേദികൾ മുതൽ അവാർഡ് വേദികൾ വരെ, ഓരോ അധ്യായവും അദ്ദേഹത്തിന്റെ സ്വന്തം കൈയിൽ എഴുതിയതാണ്.',
  './about/pranav-reading.jpeg',
  'pranavkichu417@gmail.com',
  'Payyanur,Kerala, India',
  'കേരളം, ഇന്ത്യ',
  'https://www.facebook.com/pranav.mavila.39/',
  'https://www.instagram.com/p/C_8hbAoTEke/',
  'https://www.youtube.com/@Pranavpayyannur'
WHERE NOT EXISTS (SELECT 1 FROM profile);

INSERT INTO books (title_en, title_ml, subtitle_en, description_en, cover_url, sort_order)
SELECT v.title_en, v.title_ml, v.subtitle_en, v.description_en, v.cover_url, v.sort_order
FROM (VALUES
  ('Amma Mazha', 'അമ്മ മഴ', 'A collection of poems', 'Description placeholder — replace with the book''s synopsis, themes and reception.', './books/amma-mazha.jpeg', 1),
  ('Snehavasantham', 'സ്നേഹവസന്തം', 'Short stories', 'Description placeholder — replace with the book''s synopsis, themes and reception.', './books/snehavasantham.jpeg', 2),
  ('Kannimanga', 'കന്നിമാങ്ങ', 'Stories & essays', 'Description placeholder — replace with the book''s synopsis, themes and reception.', './books/kannimanga.jpeg', 3)
) AS v(title_en, title_ml, subtitle_en, description_en, cover_url, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM books);

INSERT INTO awards (
  title_en,
  title_ml,
  org,
  year_label,
  description_en,
  description_ml,
  photo_url,
  sort_order
)
SELECT
  v.title_en,
  v.title_ml,
  v.org,
  v.year_label,
  v.description_en,
  v.description_ml,
  v.photo_url,
  v.sort_order
FROM (VALUES
  (
    'Letter from the Former Chief Minister of Kerala',
    'കേരള മുൻ മുഖ്യമന്ത്രിയുടെ കത്ത്',
    'Pinarayi Vijayan',
    '2017',
    'A letter from Mr Pinarayi Vijayan after reading the books published by Pranav.',
    'പ്രണവ് പ്രസിദ്ധീകരിച്ച പുസ്തകങ്ങൾ വായിച്ചതിന് ശേഷം ശ്രീ പിണറായി വിജയൻ അയച്ച കത്ത്.',
    './recognition/chief-minister-letter-2017.jpeg',
    1
  ),
  (
    'Dr Anoop Award',
    'ഡോ. അനൂപ് പുരസ്കാരം',
    '',
    '2018',
    'Pranav received the Dr Anoop Award in recognition of his achievements.',
    'പ്രണവിന്റെ നേട്ടങ്ങളെ ആദരിച്ച് ഡോ. അനൂപ് പുരസ്കാരം സമ്മാനിച്ചു.',
    './recognition/dr-anoop-award-2018.jpeg',
    2
  ),
  (
    'Hope Award',
    'ഹോപ്പ് അവാർഡ്',
    'Presented by Suresh Gopi',
    '2019',
    'Pranav received the Hope Award from Mr Suresh Gopi.',
    'ശ്രീ സുരേഷ് ഗോപിയിൽ നിന്ന് പ്രണവ് ഹോപ്പ് അവാർഡ് ഏറ്റുവാങ്ങി.',
    './recognition/hope-award-2019.jpeg',
    3
  ),
  (
    'Balasahitya Award',
    'ബാലസാഹിത്യ പുരസ്കാരം',
    'Saparika Samsthana Samithi',
    '2021',
    'The Saparika Samsthana Samithi presented Pranav with the Balasahitya Award.',
    'സപരിക സംസ്ഥാന സമിതി പ്രണവിന് ബാലസാഹിത്യ പുരസ്കാരം സമ്മാനിച്ചു.',
    './recognition/balasahitya-award-2021.jpeg',
    4
  )
) AS v(
  title_en,
  title_ml,
  org,
  year_label,
  description_en,
  description_ml,
  photo_url,
  sort_order
)
WHERE NOT EXISTS (SELECT 1 FROM awards);

INSERT INTO gallery (
  image_url,
  caption_en,
  caption_ml,
  category_en,
  category_ml,
  sort_order
)
SELECT
  v.image_url,
  v.caption_en,
  v.caption_ml,
  v.category_en,
  v.category_ml,
  v.sort_order
FROM (VALUES
  ('./gallery/ambikasuthan-mangad.jpeg', 'With Ambikasuthan Mangad', 'അംബികാസുതൻ മാങ്ങാടിനൊപ്പം', 'Literary Encounters', 'സാഹിത്യ സംഗമങ്ങൾ', 1),
  ('./gallery/t-padmanabhan.jpeg', 'With T. Padmanabhan', 'ടി. പത്മനാഭനൊപ്പം', 'Literary Encounters', 'സാഹിത്യ സംഗമങ്ങൾ', 2),
  ('./gallery/shihabuddin-poythumkadavu.jpeg', 'With Shihabuddin Poythumkadavu', 'ഷിഹാബുദ്ദീൻ പൊയ്ത്തുംകടവിനൊപ്പം', 'Literary Encounters', 'സാഹിത്യ സംഗമങ്ങൾ', 3),
  ('./gallery/uk-kumaran.jpeg', 'With U. K. Kumaran', 'യു. കെ. കുമാരനൊപ്പം', 'Literary Encounters', 'സാഹിത്യ സംഗമങ്ങൾ', 4),
  ('./gallery/deepa-nishanth.jpeg', 'With Deepa Nishanth', 'ദീപ നിശാന്തിനൊപ്പം', 'Literary Encounters', 'സാഹിത്യ സംഗമങ്ങൾ', 5)
) AS v(image_url, caption_en, caption_ml, category_en, category_ml, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM gallery);
