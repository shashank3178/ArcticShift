# Migration engine public API

The adapter targets Airbyte public API routes only. Cloud base URL is `https://api.airbyte.com/v1`; authenticated self-managed base URL is `https://HOST/api/public/v1`.

Application credentials are exchanged at POST `/applications/token` using `client_id`, `client_secret`, and `grant-type: client_credentials`. Airbyte Cloud access tokens last 3 minutes; the adapter refreshes before expiry and retries a 401 once.

## Implemented operations

- GET `/workspaces` for installation health checks.
- GET `/workspaces/{workspaceId}/definitions/sources` and `/definitions/destinations` for workspace connector definitions.
- POST `/sources` and POST `/destinations` to create connector resources. Standard connector types are supplied as `configuration.sourceType` or `configuration.destinationType`; custom workspace connectors use `definitionId`.
- GET `/streams?sourceId=...&destinationId=...` to discover compatible stream properties.
- POST `/connections` with explicit stream configurations, schedule, namespace, data residency and schema-update behavior.
- POST `/jobs` with `{ connectionId, jobType: "sync" }` to start a sync; GET `/jobs/{jobId}` to refresh its status.

## Safety and limitations

The connection API defaults all streams to full-refresh overwrite when stream settings are omitted. ArcticShift always sends the user's explicit stream selection and mode. Append is the UI default; overwrite is an explicit choice. Deduplicated modes require a primary key. Incremental mode requires a source-defined or user-selected cursor.

The public API does not expose the legacy connector check-connection operation or the legacy connector spec form API. The current UI therefore accepts connector configuration as JSON and surfaces Airbyte API errors rather than pretending to validate credentials locally. OAuth setup flows and fully schema-generated connector forms are not yet included.

ArcticShift only triggers sync jobs. It does not call reset, refresh, or undocumented configuration endpoints. Job status is refreshed from the public job endpoint; full attempt logs and stream-level metrics are not included.

A created connection or accepted job is not evidence that data has migrated successfully. Confirm final status and inspect the destination before relying on migrated data.
