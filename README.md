# Tranquil Peeplz — Website

Marketing site, blog and job board for **Tranquil Peeplz**, a Bangalore-based
recruitment and staffing agency. Built with Next.js (App Router), Tailwind CSS 4,
Drizzle ORM and Postgres.

> The old Express + Tailwind site was retired. This rewrite lives on the `next`
> branch until it is merged into `master`.

## Stack

| Layer      | Choice                                              |
| ---------- | --------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Cache Components)           |
| Styling    | Tailwind CSS 4 via `@tailwindcss/turbopack`         |
| Database   | Postgres (Aiven) + Drizzle ORM                      |
| Validation | Zod                                                 |
| Email      | Nodemailer over the SMTP credentials in `.env`      |
| Auth       | Signed HMAC session cookie for `/admin`             |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Environment is read from `.env` (git-ignored). See `.env.example` for the
variables that must be set: `DATABASE_URL`, `ADMIN_PASSCODE`, `SESSION_SECRET`,
`OWNER_EMAIL`, `EMAIL_FROM`, `SMTP_*`.

## Routes

**Marketing** — `/`, `/about-us`, `/for-employer`, `/for-job-seeker`,
`/staffing-recruitment-agency`, `/hiring-recruitment-agency`,
`/workforce-transformation`, `/contact-us`, `/privacy-policy`

**Job board** — `/job-search` (filterable), `/jobs/[slug]` (detail + apply),
`/post-a-job` (public submission, requires admin approval)

**Blog** — `/blog`, `/blog/[slug]`

**Admin** — `/admin` (passcode login), `/admin/dashboard?tab=…` for
`jobs`, `applications`, `messages` and `blog`

## Database

```bash
npm run db:push     # apply schema to DATABASE_URL
npm run db:seed     # seed demo companies + open roles (idempotent)
npm run db:studio   # browse the data
```

Schema lives in `src/lib/db/schema.ts`. Blog posts are **not** seeded — write
them in `/admin/dashboard?tab=blog`.

Job lifecycle: `pending` → `open` → `closed`. Public submissions land as
`pending` and are approved from the admin panel.

## Scripts

| Command             | Purpose                          |
| ------------------- | -------------------------------- |
| `npm run dev`       | Dev server with Turbopack        |
| `npm run build`     | Production build                 |
| `npm run start`     | Serve the production build       |
| `npm run lint`      | ESLint                           |
| `npm run db:push`   | Sync schema to the database      |
| `npm run db:seed`   | Seed demo jobs                   |
| `npm run db:studio` | Drizzle Studio                   |
| `npm run smoke`     | E2E check of all server actions  |
| `npm run smoke:clean` | Delete the records smoke created |

## Smoke test

With the production server running (`npm run build && npm run start`):

```bash
npm run smoke         # 10 checks: forms, auth gating, admin moderation
npm run smoke:clean   # remove the test rows it created
```

It replays the no-JS form encoding Next.js renders, so it needs no browser.

## Brand assets

Logos, favicon, the brand guideline PDF and the Chantilly display font are
committed under `assets/`. Fonts are self-hosted through `next/font/local`
from `src/app/layout.tsx`; logos are copied into `public/`.

## Deployment

Vercel, region `iad1`. Push to `next` for a preview deployment; `master`
remains production until the merge.

Project-specific bits that must stay in place:

- `vercel.json` pins `"framework": "nextjs"` — the Vercel project was
  created for the old Express app and would otherwise search for an
  `app/index/server.ts` entrypoint after the build and fail.
- `package.json` keeps a `vercel-build` script — the project's build
  command is `npm run vercel-build`.
- Environment variables must exist in **Preview** scope as well as
  Production (`vercel env add <name> preview`); preview builds read
  `DATABASE_URL` at build time and the full set at runtime.
- Preview deployments are gated by Vercel Authentication (Deployment
  Protection) because they run against the real database — log in to
  your Vercel account to review them.
