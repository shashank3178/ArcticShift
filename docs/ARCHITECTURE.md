# Architecture and security

ArcticShift is a control plane. Browser requests go to same-origin Next.js route handlers. Handlers authenticate the Auth0 session, resolve organization membership on the server, validate input, and then call Prisma and the isolated migration adapter.

## Trust boundaries

- Auth0 authenticates people; external migration application credentials authenticate ArcticShift to the migration API. These are independent systems.
- Immutable Auth0 `sub` maps to PostgreSQL User.auth0Subject.
- Organization-owned queries include the organization ID derived from the authenticated membership. Browser-supplied IDs are never authorization proof.
- Engine client ID and secret use AES-256-GCM encryption with APP_ENCRYPTION_KEY. Plaintext is used only in the server process for token exchange.
- The external engine is authoritative for connector execution and job state. PostgreSQL stores references and synchronized snapshots.

## Adapter

MigrationEngineClient owns token acquisition, expiry caching, one-time 401 refresh, timeouts, and HTTP error handling. engineFor looks up an enabled installation constrained by organization. Do not call the migration API from browser code.

## Production considerations

- Auth0 and PostgreSQL are required for live operation.
- Process-local token cache is suitable for a single instance; replace with a shared encrypted cache or supported credential provider when horizontally scaling.
- Connector-specific forms need schema-driven rendering. The first release retrieves live definitions but does not invent a universal connector form.
- Stream discovery and per-stream sync mode selection are mandatory before production use. Review destructive effects explicitly.
