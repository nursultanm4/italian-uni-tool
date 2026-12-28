# Italian Uni Tool

[![CI](https://github.com/nursultanm4/italian-uni-tool/actions/workflows/ci.yml/badge.svg)](https://github.com/nursultanm4/italian-uni-tool/actions/workflows/ci.yml)

A web app that helps students from Central Asia apply to Italian universities: compare universities, convert grades, and follow the steps from documents to visa.

## Features

- **University catalogue**: search by city, field of study or name, sort by tuition, and save favourites.
- **Grade converter**: estimate a 5-point, 4.0 GPA or 100-point average on the Italian 18–30 scale.
- **Application checklist**: track documents, tests, portal steps and visa. Progress is stored in the browser, with no account needed.
- **Application guide**: entry requirements, Universitaly pre-enrolment and the study visa.
- **Optional Google sign-in**: keeps a separate checklist for each account on a shared browser.

Tuition, requirements and ranking order are indicative sample data. Check each university's website before applying.

## Stack

| Part     | Technology                                                        |
| -------- | ----------------------------------------------------------------- |
| Web      | Next.js 16 (App Router), React 19, Tailwind CSS 4, NextAuth       |
| API      | Fastify 5, Zod, Prisma 7                                          |
| Database | PostgreSQL 16                                                     |
| Tooling  | Bun workspaces, TypeScript, Biome, Docker Compose, GitHub Actions |

```mermaid
flowchart LR
  Browser --> Web["web: Next.js, port 3000"]
  Web --> API["api: Fastify, port 4000"]
  API --> DB[("PostgreSQL")]
```

Pages are rendered on the server, which fetches the catalogue from the API. Only the API talks to the database.

## Getting started

### With Docker

```bash
docker compose up --build
```

This starts PostgreSQL, applies migrations, seeds the catalogue and runs both apps. Open <http://localhost:3000>.

### Without Docker for the apps

Requires [Bun](https://bun.sh) 1.4+ and Node.js 22.18+.

```bash
bun install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local

docker compose up postgres --detach
cd apps/api
bun run db:generate && bun run db:deploy && bun run db:seed
cd ../..

bun run dev
```

## Configuration

| Variable                                                      | App | Purpose                                                 |
| ------------------------------------------------------------- | --- | ------------------------------------------------------- |
| `DATABASE_URL`                                                | api | PostgreSQL connection string (required)                 |
| `WEB_URL`                                                     | api | Origin allowed by CORS, default `http://localhost:3000` |
| `PORT`                                                        | api | Port to listen on, default `4000`                       |
| `API_URL`                                                     | web | API address, default `http://localhost:4000`            |
| `NEXTAUTH_URL`                                                | web | Public URL of the web app, used for sign-in             |
| `NEXTAUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | web | Google sign-in, hidden unless all three are set         |

For Google sign-in, add `http://localhost:3000/api/auth/callback/google` as a redirect URI in the Google Cloud console.

## API

| Endpoint                    | Description                                                                                        |
| --------------------------- | -------------------------------------------------------------------------------------------------- |
| `GET /api/universities`     | List universities. Filters: `q`, `program`, `maxTuition`. `sort` is `ranking`, `tuition` or `name` |
| `GET /api/universities/:id` | One university                                                                                     |
| `GET /health`               | Returns 503 when the database is unreachable                                                       |

```bash
curl "http://localhost:4000/api/universities?program=Data%20Science&maxTuition=2000&sort=tuition"
```

## Development

| Command             | What it does                    |
| ------------------- | ------------------------------- |
| `bun run lint`      | Check formatting and lint rules |
| `bun run format`    | Apply formatting and safe fixes |
| `bun run typecheck` | Type-check both apps            |
| `bun run test`      | Run the tests                   |

Database tests are skipped unless `TEST_DATABASE_URL` points to a migrated and seeded database. CI runs them against PostgreSQL, then builds the images and smoke-tests the full stack.

```
apps/
├── api/
│   ├── prisma/       Schema, migrations and seed data
│   ├── src/          Config, app setup and university routes
│   └── test/
└── web/
    ├── src/app/      Pages and the auth route
    ├── src/components/
    ├── src/lib/      API client, auth options and grade conversion
    └── test/
```
