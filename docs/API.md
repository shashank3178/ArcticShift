# ArcticShift REST API

All routes are same-origin and protected by an Auth0 session except Auth0-managed `/auth/*` routes. Validation errors return 400, unauthenticated requests 401, permission failures 403, missing resources 404, and upstream errors 502.

- GET /api/users/me — profile and memberships
- GET, POST /api/organizations — list or create organization
- GET, POST /api/projects — list or create projects
- GET, PATCH, DELETE /api/projects/:id — project detail and management
- GET, POST /api/engine-installations — list or configure installations
- POST /api/engine-installations/:id/test — live connectivity check
- GET /api/integrations — configured resources
- GET /api/integrations/catalog?installationId=&workspaceId= — live connector definitions
- POST /api/integrations — create a source or destination (direction header SOURCE or DESTINATION)
- GET, POST /api/pipelines — list or create a connection
- POST /api/pipelines/:id/run — currently returns 501 because the current public reference index does not document a sync job endpoint
- GET /api/jobs — local job snapshots only
- GET /api/jobs/:id — local snapshot only; no live refresh

Developer, Admin, and Owner roles may write. Project deletion requires Admin or Owner. Organization creation grants the creator Owner.
