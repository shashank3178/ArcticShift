# ArcticShift API reliability audit

Audit baseline: `main` at `ace675fed78baf554ea9170f8251afb06ad43e1d`. Implementation updates are committed after that baseline.

## Findings and fixes

| Severity | Area | Finding | Change |
|---|---|---|---|
| Critical | Workspace/catalog | Catalog requests trusted a browser-supplied workspace ID without comparing it to the organization-owned installation. | Catalog route now loads the installation within the active organization and requires an exact workspace ID match. |
| Critical | Integration lifecycle | A successful Airbyte create call was persisted as `READY`, implying the connector had passed a database connectivity test. | New resources are stored as `UNKNOWN`; a migration also downgrades previously `READY` resources to `UNKNOWN`. Resource creation and connector health are explicitly distinct. |
| High | Pipeline configuration | The API forwarded flat stream settings. Airbyte's connection API expects stream identity and stream configuration to be separated. | Pipeline API now converts the UI's selected mode into `stream` and `config` objects, including sync mode, destination sync mode, cursor, and primary key. |
| High | Project isolation | Pipeline creation checked organization and installation but did not require both integrations to belong to the selected project. | Pipeline API now enforces project ownership for both integrations. |
| High | Sync execution | Repeated clicks could submit duplicate sync requests while an earlier job was active. | Run route checks for active local jobs and returns HTTP 409 with the existing job reference. Airbyte's own conflict response remains authoritative for races. |
| High | Job monitoring | Terminal job states were persisted locally, but the parent pipeline status was not updated. | Job polling now updates the pipeline state after a terminal Airbyte result and preserves the last known state if polling fails. |
| Medium | Installation management | Duplicate installation names/workspace registrations were not rejected. | Installation creation now detects duplicates and writes an audit event. |
| Medium | Error handling | Some connection UI error paths displayed raw server HTML. | Connection page now detects HTML error responses and displays a useful HTTP-level message instead. |
| Medium | Operations | Connector and installation deletion were not exposed through API routes. | Added organization-scoped deletion routes with dependency checks and audit events. |
| Product | Public entry | Root URL redirected directly into the workspace. | Added a public landing page with sign-in and workspace CTAs. |
| Product | Visual design | Shared UI used rounded cards and controls inconsistent with the requested sharp-edged SaaS direction. | Updated shared design tokens and controls to square/near-square geometry, clearer borders, and stronger focus states. |

## Airbyte contract checks

The implementation was checked against the official Airbyte API documentation:

- API base URLs: Cloud uses `https://api.airbyte.com/v1/`; self-managed uses `<host>/api/public/v1/`.
- Application token: `POST /applications/token`, with `client_id`, `client_secret`, and `grant-type: client_credentials`. Tokens are short-lived; the client caches them conservatively and retries one request after a 401.
- Workspace definitions: `GET /workspaces/{workspaceId}/definitions/sources` and `.../destinations`.
- Stream discovery: `GET /streams?sourceId=...&destinationId=...&ignoreCache=true`.
- Connector creation: `POST /sources` and `POST /destinations`, with `name`, `workspaceId`, `configuration`, and either connector type or custom `definitionId`.
- Connection creation: `POST /connections` with source/destination IDs and stream configuration.
- Sync execution and monitoring: `POST /jobs` followed by `GET /jobs/{jobId}`.

Official references:
- https://docs.airbyte.com/developers/api-documentation
- https://reference.airbyte.com/reference/authentication
- https://reference.airbyte.com/reference/createaccesstoken
- https://reference.airbyte.com/reference/listsourcedefinitions
- https://reference.airbyte.com/reference/getstreamproperties
- https://reference.airbyte.com/reference/createsource
- https://reference.airbyte.com/reference/createdestination
- https://reference.airbyte.com/reference/createconnection

## Verification still required

Repository writes do not provide access to the developer's local PostgreSQL, Auth0 tenant, Airbyte application secrets, or external database network. Therefore the following are **not claimed as passed**:

1. TypeScript and Next.js production build on the developer's machine.
2. Live Airbyte Cloud and self-managed authentication with real credentials.
3. Source/destination connector-specific credential checks.
4. A complete sync into the chosen destination and record-count reconciliation.
5. Browser-level responsive and accessibility testing.

The app intentionally does not label a newly created source/destination as connected. Airbyte's connector validation is performed as part of connector setup or job execution, depending on connector/API capability; a generic test endpoint is not assumed for every connector.

## Remaining engineering gaps

These are deliberately not represented as completed:

- API error envelopes are improved in the touched routes, but older routes still need migration to one shared response helper and consistent error codes.
- Token refresh after 401 and request timeouts are implemented; general 429/5xx retry with backoff and rate-limit headers remains to be added. POST requests should not be blindly retried because they can create duplicate resources.
- Installation and integration deletion are available with dependency checks; editing an installation, rotating credentials, and updating existing Airbyte connectors are not yet exposed.
- Dynamic JSON Schema forms depend on a definition response containing a specification. Standard connector configuration may still require connector-specific JSON; a generic specification lookup is not assumed.
- Self-managed Airbyte deployments with authentication disabled are not supported by the current credential-required installation schema.
- Self-managed endpoint URLs are constrained to HTTPS (except localhost during development), but production deployments should add an operator-managed host allowlist / network egress policy. Private Airbyte hosts are valid deployment targets, so a blanket private-IP block would break legitimate installations.
- Workspace resource pagination is bounded to 2,000 rows per resource request. Larger workspaces should expose a paginated UI rather than silently presenting the entire catalog as unbounded.
- A complete organization switcher is not present; current auth selects the user's first organization membership.

## Local verification checklist

Run from the repository root:

```powershell
npm install
npx prisma generate
npx prisma migrate deploy
npm run typecheck
npm test
npm run build
npm run dev
```

Then verify the full acceptance path using an Airbyte workspace and reachable databases:

1. Register the Airbyte installation and test its workspace.
2. Load source and destination definitions.
3. Create the source and destination; confirm both appear as unverified until Airbyte confirms their operational state.
4. Discover streams and select supported modes.
5. Create the pipeline and confirm the returned Airbyte connection ID.
6. Run once; confirm duplicate requests are blocked while the job is active.
7. Poll until a terminal state and inspect the job failure summary if unsuccessful.
8. Verify records in the destination independently.
