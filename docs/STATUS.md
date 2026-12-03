# Delivery status

ArcticShift now includes an end-to-end application flow for creating Airbyte-backed connectors and migration connections:

- Configure an Airbyte Cloud or self-managed installation and test workspace access.
- Load the workspace connector-definition catalog.
- Create source and destination resources through the public Airbyte API using connector type slugs or workspace custom definition IDs. Connector configuration is supplied as JSON because Airbyte connector schemas vary.
- Discover source/destination stream properties through the documented `GET /v1/streams` endpoint.
- Select streams, read modes, destination write modes, cursor fields, schedule, and namespace. Append is the default write mode; overwrite must be selected explicitly.
- Create a real Airbyte connection with explicit stream configuration.
- Start a real sync using `POST /v1/jobs` with `jobType: sync`, persist the returned job ID, and refresh job status from the Airbyte API.

This is an integration implementation, not a certified production release. GitHub Actions runs TypeScript checks, tests, and a production build on pushes and pull requests. No live Airbyte credentials or database were supplied in this workspace, so the upstream workflow and application build have not been executed here. Validate with a non-production Airbyte workspace before using real customer data.

Remaining production work includes: connector-spec-driven dynamic forms and preflight validation (the public API does not expose the legacy check-connection operation); OAuth connector authorization flows; more complete stream mode/primary-key compatibility validation; job log/attempt detail and polling; organization switcher and member administration; full audit coverage; distributed rate limiting/token cache; automated database/auth/tenant-isolation/E2E tests; CI deployment verification; and production hardening.

Important: the public Jobs API supports sync and reset operations. ArcticShift only exposes sync. It intentionally does not expose reset, which can clear destination data. The UI defaults to append and warns when overwrite is chosen. Always review destination behavior and use a staging workspace before the first production run.
