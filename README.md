# Fabric Care Guide

A Next.js (App Router) guide to common fabrics and how to wash them, with a signed-in "My closet" where users save the fabrics they own and keep personal care notes.

- **Fabric guide** (`/`, `/fabrics/[slug]`) – public washing, drying, ironing and bleach advice.
- **Care symbols** (`/care-symbols`) – laundry label symbol reference.
- **My closet** (`/closet`) – protected; requires a verified Neon Auth session.

## Stack

- Next.js App Router, Tailwind CSS
- Neon Auth (`@neondatabase/auth`) email/password sign-up and sign-in
- Neon Postgres via `@neondatabase/serverless` (server only)

## Environment variables (server only)

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon Postgres connection string |
| `NEON_AUTH_BASE_URL` | Neon Auth base URL |
| `NEON_AUTH_COOKIE_SECRET` | Secret (32+ chars) for signing session cookies |

## Database migrations

App-owned migrations live in `db/migrations/*.sql` and are applied by `scripts/migrate.mjs`, which runs automatically before `next build` (skipped when `DATABASE_URL` is unset). Applied migrations are tracked in `app_schema_migrations`. The managed `neon_auth` schema is never modified.

```bash
npm run db:migrate
```

## Development

```bash
npm install
npm run dev
```
