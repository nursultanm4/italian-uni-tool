This is a monorepo with two apps and shared infrastructure config.

```
italian-uni-tool/
├── apps/
│   ├── web/          Next.js 14 frontend — user-facing UI, port 3000
│   └── api/          Fastify backend — REST API, port 4000
├── infra/            Terraform configs for GCP (coming soon)
├── .github/
│   └── workflows/    GitHub Actions CI/CD pipeline
└── docker-compose.yml  Runs all services locally together
```

**apps/web** — Next.js 14 (App Router), React, Tailwind CSS, TypeScript. Fetches data from the API and renders it. No direct DB access.

**apps/api** — Fastify, TypeScript, Zod (request validation), Prisma ORM. The only service that talks to the database.

**Database** — PostgreSQL. Locally via Docker. In production via Supabase (free tier).

**Shared** — Root `package.json` uses npm workspaces. Running `npm install` at the root installs deps for both apps.

---

The app helps Central Asian students navigate applying to Italian universities: finding programs, checking entry requirements (GPA equivalency, IELTS/TOLC/CISIA, portfolios), and understanding the Universitaly portal.

The app is the vehicle. The real goal is learning production infrastructure:
- Docker containerizes each service so the environment is identical everywhere
- GitHub Actions runs checks on every push so broken code never reaches users
- Terraform provisions cloud infrastructure as code so infra is version-controlled
- Staged rollouts (staging → production) so changes are validated before users see them

---

### Run locally (without Docker)

```bash
# Start Postgres via Docker only
docker compose up postgres -d

# Run API
cd apps/api
npm run dev        # starts Fastify on port 4000

# Run web (separate terminal)
cd apps/web
npm run dev        # starts Next.js on port 3000
```

### Run everything with Docker

```bash
docker compose up --build
# web → http://localhost:3000
# api → http://localhost:4000
```

### Type check

```bash
cd apps/api && npx tsc --noEmit
cd apps/web && npx tsc --noEmit
```

### Database

```bash
cd apps/api
npm run db:migrate    # run migrations
npm run db:studio     # open Prisma Studio (visual DB browser)
npm run db:generate   # regenerate Prisma client after schema changes
```

### Environment variables

Each app has a `.env.example`. Copy it to `.env` (api) or `.env.local` (web) before running locally.

Key variables:
- `DATABASE_URL` — Postgres connection string (api)
- `API_URL` — backend URL (web, defaults to http://localhost:4000)

### CI/CD

GitHub Actions runs on every push:
1. Type-check both apps
2. Build Docker images

Workflow file: `.github/workflows/ci.yml`
