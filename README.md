# The Computational Chronicle

Bivamshu Khadka's portfolio and journal, built with React, TypeScript, Vite,
Tailwind CSS, Supabase and Tiptap.

## Setup

1. Run `npm install`.
2. Copy `.env.example` to `.env` and fill in your Supabase URL and anon key.
3. On a new Supabase project, run `supabase/migrations/0000_articles.sql` in the
   SQL editor and add your login under Authentication > Users. Then replace
   `YOUR_LOGIN_EMAIL` in `0001_admin_access.sql` and run that too.
4. Run `npm run dev`.

Other commands: `npm run build`, `npm run lint`, `npm run preview`.

## Editing content

- **Articles:** sign in at `/admin/login`.
- **Everything else:** edit the files in `src/data`.
- **Resume:** put the PDF in `public/` and set `pdfUrl` in `src/data/resume.ts`.

## Deployment

Set both environment variables on the host, build with `npm run build` and
serve `dist`. Client-side routes are handled by `vercel.json` on Vercel and
`public/_redirects` on Netlify.
