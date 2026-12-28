# Agent guide

Bun monorepo for an app that helps Central Asian students apply to Italian universities.

- `apps/web`: Next.js 16 (App Router), React 19, Tailwind CSS 4. Fetches data from the API and has no database access.
- `apps/api`: Fastify 5, Zod, Prisma 7. The only service that talks to PostgreSQL.

## Running locally

`docker compose up --build` starts the database, applies migrations and seeds, and serves the web app on port 3000 and the API on port 4000. Environment variables are listed in each app's `.env.example`.

Database tests are skipped unless `TEST_DATABASE_URL` points to a migrated and seeded database.

## Before pushing

```bash
bun run lint
bun run typecheck
bun run test
```

## Conventions

- Validate all API input with Zod. Validation errors become 400 responses in `apps/api/src/app.ts`.
- Routes depend on the `UniversityRepository` interface, so route tests need no database.
- The Prisma client is generated into `apps/api/src/generated` and is not committed.
- After changing `schema.prisma`, run `bun run db:migrate` in `apps/api` and commit the migration.
- Tailwind is configured in `apps/web/src/app/globals.css`. There is no config file.
- Read web environment variables at request time. The Docker image is built without them.
- Never commit `.env` files. Add new variables to the matching `.env.example`.
