# AGENTS.md — Stack & Service Reference

This file describes the technologies used in this project and the role each one plays. Intended for AI agents and developers working in this codebase.

---

## Frontend — `apps/web`

| Technology | Role |
|------------|------|
| **Next.js 14** (App Router) | React framework — handles routing, SSR/SSG, and API routes |
| **React 18** | UI component model |
| **Tailwind CSS** | Utility-first styling |
| **TypeScript** | Type safety across the frontend |

---

## Backend — `apps/api`

| Technology | Role |
|------------|------|
| **Fastify** | HTTP server — fast, schema-driven, plugin-based Node.js framework |
| **TypeScript** | Type safety on the backend |
| **Zod** | Runtime schema validation for request/response payloads |
| **Prisma** | ORM — database schema, migrations, and typed queries |

---

## Database

| Technology | Role |
|------------|------|
| **PostgreSQL** | Primary relational database |
| **Prisma Migrate** | Schema versioning and migration management |

---

## Infrastructure & DevOps

| Technology | Role |
|------------|------|
| **Docker** | Containerizes each service for consistent environments |
| **Docker Compose** | Runs all services locally in one command |
| **Terraform** | Provisions and manages cloud infrastructure as code |
| **GitHub Actions** | CI/CD pipeline — runs on every push/PR |

---

## Services Overview

```
┌─────────────────────────────────────────────┐
│                  User Browser               │
└────────────────┬────────────────────────────┘
                 │
        ┌────────▼────────┐
        │   Next.js Web   │  (apps/web)
        │   Port 3000     │
        └────────┬────────┘
                 │ HTTP/REST
        ┌────────▼────────┐
        │  Fastify API    │  (apps/api)
        │  Port 4000      │
        └────────┬────────┘
                 │
        ┌────────▼────────┐
        │  PostgreSQL DB  │
        │  Port 5432      │
        └─────────────────┘
```

---

## CI/CD Pipeline (planned)

```
Push to GitHub
     │
     ▼
[Lint + Type Check]
     │
     ▼
[Unit Tests]
     │
     ▼
[Build Docker Images]
     │
     ▼
[Integration Tests] (against test DB)
     │
     ▼
[Deploy to Staging]
     │
     ▼
[E2E Tests on Staging]
     │
     ▼
[Promote to Production]
```

---

## Environment Variables

Each service uses a `.env` file (not committed). A `.env.example` file is provided per service.

Key variables:
- `DATABASE_URL` — PostgreSQL connection string
- `API_URL` — Backend URL consumed by the frontend
- `NODE_ENV` — `development` | `staging` | `production`

---

## Conventions

- All services are written in **TypeScript**
- API responses follow a consistent shape: `{ data, error, meta }`
- Database migrations live in `apps/api/prisma/migrations/`
- Infrastructure changes require a `terraform plan` review before `apply`
