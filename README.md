# The Computational Chronicle

Bivamshu Khadka's portfolio and journal, built with React, TypeScript, Vite,
Tailwind CSS, Supabase and Tiptap.

## Setup

1. Run `npm install`.
2. Copy `.env.example` to `.env` and fill in your Supabase URL and anon key.
3. In `supabase/migrations/0001_admin_access.sql`, replace `YOUR_LOGIN_EMAIL`,
   then run it in the Supabase SQL editor. The `articles` table must already exist.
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
