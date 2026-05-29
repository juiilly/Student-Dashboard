# Student Dashboard

A dark, animated Next.js App Router dashboard prototype. It uses Server Components for Supabase reads, Tailwind CSS for the Bento layout, Framer Motion for performant interactions, and Lucide React for icons.

## Stack

- Next.js App Router with TypeScript
- Supabase PostgreSQL via `@supabase/supabase-js`
- Tailwind CSS
- Framer Motion
- Lucide React

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Create a Supabase project, open the SQL editor, and run `supabase/seed.sql`. Then place your values in `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Architecture Notes

`app/page.tsx` is a Server Component that streams the dashboard through a `Suspense` boundary. `components/dashboard-shell.tsx` calls `fetchCourses()` on the server, so course data is fetched before the motion UI receives a typed serializable payload.

Framer Motion is isolated to client components: `AnimatedBentoGrid`, `CourseCard`, `ActivityTile`, and `Sidebar`. Entrance and hover effects use `transform` and `opacity`, while the progress bars animate with `scaleX` instead of width to avoid layout shifts.

If Supabase credentials are missing or the query fails, the app renders seeded preview courses plus an error tile. That keeps the prototype reviewable while making the required environment setup explicit.

## Data Model

The `courses` table contains:

- `id uuid primary key`
- `title text`
- `progress integer`
- `icon_name text`
- `created_at timestamptz`

The `icon_name` field maps to exported Lucide icon component names such as `Atom`, `BrainCircuit`, `Sparkles`, and `Network`.
