# Project memory

## Product intent & audience

- Personal portfolio for Pranav Payyanur, bilingual (English / Malayalam) with a full-site language toggle persisted per visitor.
- Content (profile, about, skills, projects, experience, contact) stored in Supabase with separate English and Malayalam fields; contact form saves visitor messages to the database.
- Pranav is a contemporary Malayalam writer and differently-abled individual; portfolio celebrates his literary achievements (three published books) over physical limitations.
- Real identity content now live: his name and supplied photograph used across homepage cover, portrait, header nav, and footer.

## Brand personality & voice

- Celebratory and respectful personal-brand portfolio for a Malayalam writer.
- Biography wording treats disability as part of his journey, not his whole identity; person-first, dignified tone.

## Visual design & UX direction

- Clean teal-on-dark aesthetic with smooth scrolling, hover effects, and section reveal animations.
- Inter for body; dedicated Malayalam typeface wired via Tailwind config.
- Fixed top bar with language toggle plus mobile menu variant.
- Sections: hero (cover photo + tagline), about with his real bio, skills with animated progress bars, projects, experience timeline, contact, footer.
- Icons via lucide-react (per `.bolt/prompt` conventions).

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, `@/` alias, Supabase for data.
- Bilingual content modeled in the database (per-language fields), updatable without code changes.
- RLS enabled; extra write-verb grants revoked beyond platform defaults for defense-in-depth.
- Supplied portrait is stored as the profile image and reused as the homepage cover so the first screen identifies him immediately.
- Header/nav name derives from the profile row for consistency across languages.

## Open questions & assumptions

- Remaining placeholders: projects, experience details, skills, social links — need real content from the user.
- Whether the user wants a private admin page for editing content himself (offered, not confirmed); any auth surface is undesigned, and credentials must stay in secure storage, never in code or memory.
- Exact visual identity (colors, fonts, personal branding) not confirmed beyond the implemented teal-on-dark look.
- Profile image path/format chosen by inference; confirm the user is satisfied with how the cover and portrait render across screen sizes.