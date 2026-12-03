<p align="center"><img src="public/arcticshift-horizontal-color.svg" alt="ArcticShift" width="320"></p>

# ArcticShift

A multi-tenant data migration control plane built with Next.js, TypeScript, PostgreSQL, Prisma, Auth0, and a server-side public API adapter.

## Included

- Auth0-managed login/logout and protected application routes
- PostgreSQL schema for users, organizations, memberships, projects, installations, integrations, pipelines, jobs, audit events, and notifications
- Organization-scoped API handlers and role checks
- AES-256-GCM encryption for per-installation API credentials
- Server-side Airbyte public API token handling, workspace connector metadata, source/destination creation, and JSON-Schema-driven connector form rendering when a specification is available
- Responsive ArcticShift-branded dashboard, projects, installations, integrations, pipeline and activity views
- Local PostgreSQL development setup and grouped setup, architecture, REST API, and integration documentation under docs/

## Quick start

See [docs/SETUP.md](docs/SETUP.md). Install PostgreSQL 18 locally, create an `arcticshift` database and database user, copy `.env.example` to `.env.local`, set `DATABASE_URL` and the Auth0/encryption secrets, then run `npm install`, `npm run db:deploy`, and `npm run dev`.

## Live service requirements and known limitations

A live Auth0 tenant, PostgreSQL database, and external migration installation credentials are required for end-to-end use. Connector configuration forms render JSON Schema fields when a specification is present in the definition metadata; otherwise the UI provides a JSON configuration fallback. The supported Airbyte public API does not expose the legacy standard-connector specification lookup or global connector catalog, so universal schema-driven forms require an approved connector-spec registry or a decision to use deprecated APIs. No live Auth0 tenant or Airbyte credentials were supplied, so live sign-in and resource creation remain to be verified. See docs/STATUS.md for exact limitations and verification requirements. See [docs/ENGINE-API.md](docs/ENGINE-API.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), and [docs/API.md](docs/API.md).

## Documentation

- [Setup and deployment](docs/SETUP.md)
- [Architecture and security](docs/ARCHITECTURE.md)
- [REST API](docs/API.md)
- [Migration API integration](docs/ENGINE-API.md)

Brand SVGs are copied into public/ for application and favicon use. Source logo files remain in arcticshift-logos-svg/.
