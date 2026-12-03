# Local setup

## Requirements

- Node.js 20.9+ and npm
- PostgreSQL 18 (local Windows installation or another PostgreSQL 18 server)
- Auth0 tenant and Regular Web Application
- External migration service account/application with API permissions

## PostgreSQL

Install PostgreSQL 18 and make sure its Windows service is running. Open SQL Shell (psql) or pgAdmin and create a dedicated application role and database. For example, run the following SQL as a PostgreSQL administrator (change the password to a strong local secret):

```sql
CREATE ROLE arcticshift LOGIN PASSWORD 'replace-with-a-strong-password';
CREATE DATABASE arcticshift OWNER arcticshift;
```

If the role or database already exists, do not run the corresponding CREATE statement again. Ensure the application role owns the database or has the required schema privileges.

Copy `.env.example` to `.env`. Set `DATABASE_URL` to the credentials and port configured by your PostgreSQL installation. For the example role above and the default PostgreSQL port:

```env
DATABASE_URL="postgresql://arcticshift:replace-with-a-strong-password@localhost:5432/arcticshift?schema=public"
```

If the password contains URL-reserved characters (such as `@`, `:`, `/`, `#`, or `%`), percent-encode those characters in the connection URL. Keep `.env` private and never commit it.

## Auth0

Create a Regular Web Application in Auth0. Set Allowed Callback URLs to `http://localhost:3000/auth/callback`, Allowed Logout URLs and Allowed Web Origins to `http://localhost:3000`. Use Authorization Code Flow with PKCE and OIDC. Copy the tenant domain, client ID, and client secret. The official `@auth0/nextjs-auth0` v4 server SDK handles sign-in, callback, session cookies, and logout at `/auth/*`.

## Application environment

```powershell
Copy-Item .env.example .env
# Generate values for AUTH0_SECRET and APP_ENCRYPTION_KEY:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Set `DATABASE_URL`, `APP_BASE_URL`, `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID`, `AUTH0_CLIENT_SECRET`, `AUTH0_SECRET`, and `APP_ENCRYPTION_KEY`. The encryption key must be exactly 64 hexadecimal characters (32 random bytes); do not leave the example placeholder in place. Generate it with the command above and paste its output as the value of `APP_ENCRYPTION_KEY` in your root `.env` file. Generate separate random values for `AUTH0_SECRET` and `APP_ENCRYPTION_KEY`. Keep the encryption key stable: changing it makes previously encrypted Airbyte credentials unreadable. If you have not saved any installations yet, you can safely generate a new key now. Never commit secrets.

If the key is missing or malformed, the server reports a validation error naming `APP_ENCRYPTION_KEY` and the required format. Fix the value in `.env`, then fully restart the Next.js development server so it reloads the environment.

## Install, migrate, and run

```powershell
npm install
npx prisma generate
npm run db:deploy
npm run dev
```

For future schema changes during development, use `npm run db:migrate` to create and apply a migration. Use `npm run db:deploy` to apply checked-in migrations to an existing database.

## Connect an installation

Create an API application in the external migration service UI and grant only the permissions required to list workspaces, definitions, sources, destinations, connections, and jobs, and to create source/destination/connection/job resources. In ArcticShift add an installation. Cloud uses `https://api.airbyte.com/v1`. Self-managed uses the configured `https://HOST/api/public/v1` endpoint. Provide workspace ID and credentials, then test connectivity. HTTP is allowed only for localhost development; production requires HTTPS.

## Production deployment

Provision managed PostgreSQL, put secrets in a managed secret store, set APP_BASE_URL to the public HTTPS origin, and configure matching Auth0 callback/logout/origin URLs. Run `npx prisma migrate deploy` during release and `npm run build`. Enable TLS, backups, monitoring, log redaction, and a shared encrypted token cache for horizontally scaled instances.

## Validation

Run `npm run typecheck && npm test && npm run build`. Contract-test against a non-production migration workspace before enabling production syncs.
