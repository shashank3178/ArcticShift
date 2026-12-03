# Local setup

## Requirements

- Node.js 20.9+ and npm
- Docker Engine / Docker Desktop
- Auth0 tenant and Regular Web Application
- External migration service account/application with API permissions

## Auth0

Create a Regular Web Application in Auth0. Set Allowed Callback URLs to `http://localhost:3000/auth/callback`, Allowed Logout URLs and Allowed Web Origins to `http://localhost:3000`. Use Authorization Code Flow with PKCE and OIDC. Copy the tenant domain, client ID, and client secret. The official `@auth0/nextjs-auth0` v4 server SDK handles sign-in, callback, session cookies, and logout at `/auth/*`.

## Database and environment

```bash
cp .env.example .env.local
openssl rand -hex 32 # AUTH0_SECRET
openssl rand -hex 32 # APP_ENCRYPTION_KEY
```

Set DATABASE_URL, APP_BASE_URL, AUTH0_DOMAIN, AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET, AUTH0_SECRET, and a 64-hex-character APP_ENCRYPTION_KEY. Never commit secrets.

```bash
docker compose up -d db
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

## Connect an installation

Create an API application in the external migration service UI and grant only the permissions required to list workspaces, definitions, sources, destinations, connections, and jobs, and to create source/destination/connection/job resources. In ArcticShift add an installation. Cloud uses `https://api.airbyte.com/v1`. Self-managed uses the configured `https://HOST/api/public/v1` endpoint. Provide workspace ID and credentials, then test connectivity. HTTP is allowed only for localhost development; production requires HTTPS.

## Production deployment

Provision managed PostgreSQL, put secrets in a managed secret store, set APP_BASE_URL to the public HTTPS origin, and configure matching Auth0 callback/logout/origin URLs. Run `npx prisma migrate deploy` during release and `npm run build`. Enable TLS, backups, monitoring, log redaction, and a shared encrypted token cache for horizontally scaled instances.

## Validation

Run `npm run typecheck && npm test && npm run build`. Contract-test against a non-production migration workspace before enabling production syncs.
