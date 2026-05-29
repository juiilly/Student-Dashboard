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
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

## Architecture Notes

`app/page.tsx` is a Server Component that streams the dashboard through a `Suspense` boundary. `components/dashboard-shell.tsx` calls `fetchCourses()` on the server, so course data is fetched before the motion UI receives a typed serializable payload. The Supabase client lives in `lib/supabase-server.ts` and is protected with `server-only`.

Framer Motion is isolated to client components: `AnimatedBentoGrid`, `HeroTile`, `CourseCard`, `ActivityTile`, `CourseStatusTile`, and `Sidebar`. Entrance and hover effects use `transform` and `opacity`, while the progress bars animate with `scaleX` instead of width to avoid layout shifts. The sidebar active state uses a shared `layoutId` highlight for snap-style navigation feedback.

If Supabase credentials are missing or the query fails, the app renders the rest of the dashboard plus an error tile. Dynamic course cards are only rendered from Supabase rows, so the course area remains faithful to the assignment requirement.

## Responsive Behavior

- Desktop: fixed left sidebar and four-column Bento grid.
- Tablet: icon-only left navigation and two-column grid.
- Mobile: bottom navigation and single-column Bento stack.

## Deployment

Deploy on Vercel and add `SUPABASE_URL` and `SUPABASE_ANON_KEY` as environment variables. The Supabase table must have the public read policy from `supabase/seed.sql` for anon-key reads to work.

## Data Model

The `courses` table contains:

- `id uuid primary key`
- `title text`
- `progress integer`
- `icon_name text`
- `created_at timestamptz`

The `icon_name` field maps to exported Lucide icon component names such as `Atom`, `BrainCircuit`, `Sparkles`, and `Network`.
