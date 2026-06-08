# Italian Uni Tool

A web application that helps Central Asia students navigate the process of applying to Italian universities.

## What This App Does

1. **Find Universities & Programs** — Browse Italian universities offering specific programs, with rankings, reputation info, and city guides.
2. **Check Entry Requirements** — GPA equivalency tools, language certificate requirements (IELTS / TOLC / CISIA), portfolio checklists, and motivational letter guidance.
3. **Understand the Application Portal** — Step-by-step guidance on Universitaly (national portal) vs university-specific portals, including account creation walkthroughs.

---

- **CI/CD pipeline** — automated build, test, and deploy on every push
- **Containerized microservices** — each service runs in Docker, isolated and independently deployable
- **Automated testing** — unit, integration, and end-to-end tests run in the pipeline before anything ships
- **Staged rollouts** — changes go staging → production, not straight to users
- **Infrastructure as Code** — all cloud resources provisioned and version-controlled via Terraform

---

## Tech Stack

See [AGENTS.md](./AGENTS.md) for the full stack and service breakdown.

---

## Project Structure (planned)

```
italian-uni-tool/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # Fastify backend
├── infra/            # Terraform configs
├── .github/
│   └── workflows/    # CI/CD pipeline definitions
├── docker/           # Dockerfiles per service
└── docs/             # Learning notes and architecture decisions
```

---

## Development Phases

| Phase | Focus |
|-------|-------|
| 1 | App scaffold — Next.js frontend + Fastify API + PostgreSQL |
| 2 | Docker — containerize each service locally |
| 3 | CI/CD — GitHub Actions pipeline (lint → test → build → deploy) |
| 4 | Terraform — provision cloud infra (DB, hosting, networking) |
| 5 | Staged rollouts — staging env, env promotion, feature flags |

---

## Getting Started

> Setup instructions will be added as each phase is completed.
