<p align="center"><img src="public/arcticshift-horizontal-color.svg" alt="ArcticShift" width="320"></p>

# ArcticShift

A multi-tenant data migration control plane built with Next.js, TypeScript, PostgreSQL, Prisma, Auth0, and a server-side public API adapter.

## Included

- Auth0-managed login/logout and protected application routes
- PostgreSQL schema for users, organizations, memberships, projects, installations, integrations, pipelines, jobs, audit events, and notifications
- Organization-scoped API handlers and role checks
- AES-256-GCM encryption for per-installation API credentials
- Server-side public API token handling, live connector discovery, source/destination creation, and connection configuration adapter
- Responsive ArcticShift-branded dashboard, projects, installations, integrations, pipeline and activity views
- Docker Compose for PostgreSQL and grouped setup, architecture, REST API, and integration documentation under docs/

## Quick start

See [docs/SETUP.md](docs/SETUP.md). Copy `.env.example` to `.env.local`, set Auth0 and encryption secrets, start PostgreSQL with `docker compose up -d db`, run `npm install`, `npx prisma migrate dev --name init`, then `npm run dev`.

## Live service requirements and known limitations

A live Auth0 tenant, PostgreSQL database, and external migration installation credentials are required for end-to-end use. Connector definitions and configured resources can be retrieved live. Connector-specific schema-driven configuration forms and stream discovery/selection are not complete, so pipeline creation is intentionally blocked until explicit stream sync modes are supplied. The current official public API reference index does not list a Jobs API; ArcticShift's run endpoint returns HTTP 501 rather than calling an undocumented route or pretending a sync ran. Live job monitoring is therefore not complete. See [docs/ENGINE-API.md](docs/ENGINE-API.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), and [docs/API.md](docs/API.md).

## Documentation

- [Setup and deployment](docs/SETUP.md)
- [Architecture and security](docs/ARCHITECTURE.md)
- [REST API](docs/API.md)
- [Migration API integration](docs/ENGINE-API.md)

Brand SVGs are copied into public/ for application and favicon use. Source logo files remain in arcticshift-logos-svg/.
