# Migration engine public API

The adapter targets documented public API routes only. Cloud base URL is `https://api.airbyte.com/v1`; authenticated self-managed uses `https://HOST/api/public/v1`. Local development may use a configurable localhost endpoint.

Application credentials are exchanged at POST `/applications/token` using `client_id`, `client_secret`, and `grant-type: client_credentials`. The current official reference states Cloud access tokens are valid for 3 minutes; the adapter refreshes before expiry and retries a 401 once. A 403 is a permission error.

Verified operations used here: GET `/workspaces`, GET `/workspaces/{workspaceId}/definitions/sources`, GET `/workspaces/{workspaceId}/definitions/destinations`, POST `/sources`, POST `/destinations`, and POST `/connections`. The current official API reference index does not list a public Jobs API. Accordingly, the run endpoint returns HTTP 501 and does not call an undocumented job route; live job creation and status monitoring are not claimed as implemented.

## Safety

The official create-connection reference documents defaults including full-refresh overwrite and manual schedule. ArcticShift explicitly supplies schedule, namespace, data residency, and schema-update behavior. Connector stream configuration is connector-specific. This first release does not yet implement stream discovery and explicit per-stream sync mode selection. Production pipeline creation and sync must remain disabled until this is added and destructive effects are reviewed. No destructive reset is silently triggered.

A created connection is not evidence of a successful migration. Job state must come from a documented upstream job API; no logs, records, or job statuses are fabricated.
