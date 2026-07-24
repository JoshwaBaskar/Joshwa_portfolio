# Joshwa B — Portfolio

Personal portfolio site for Joshwa B, built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Supabase.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion, GSAP, Three.js (`@react-three/fiber`)
- **Backend:** Supabase (Postgres + Auth + Storage)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. In the Supabase SQL Editor, run `supabase/schema.sql` to create the
   `projects`, `certificates`, `tech_stack`, and `comments` tables (plus
   RLS policies and a storage bucket for comment images).
3. Run `supabase/seed.sql` to populate the initial portfolio content
   (projects, certificates, tech stack) pulled from Joshwa's resume.
   Update the `live_url` / `github_url` placeholders with real links
   once available.
4. Under **Authentication > Users**, create an admin user (email +
   password) — this is the account used to sign in at `/admin/login`.

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
from your Supabase project's **Settings > API** page.

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Admin Panel

Visit `/admin/login` to manage projects, certificates, tech stack, and
comments. Access is protected by Supabase Auth and Next.js middleware.

## Deploy

The easiest way to deploy is [Vercel](https://vercel.com/new). Add the
two Supabase environment variables in your Vercel project settings
before deploying.
