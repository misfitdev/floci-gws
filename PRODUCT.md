# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Application developers testing a Google Workspace integration locally or in CI are the primary audience. They need to identify the exact API methods and behavior their tests depend on, then run those tests against a local endpoint.

## Product Purpose

gws-floci emulates selected Google Workspace REST APIs for local development and integration testing. A developer should be able to check coverage, point their Workspace client at the emulator, and exercise the workflows their application depends on without using a live Workspace tenant for those local tests.

## Positioning

gws-floci is an unofficial, independently maintained open-source project with its own releases. It uses the Floci name with the lead maintainer’s support and extends the ecosystem with a Workspace emulator. Describe the relationship publicly as “A friend of Floci” and state that gws-floci is independent of the official Floci project.

gws-floci serves documented Workspace API methods and models stateful workflows for a single test organization. It also provides a local OpenID Connect issuer for application sign-in and a separate configuration for testing service-account domain-wide delegation. Developers can run it on its own or alongside floci-gcp for applications that use both Workspace and Google Cloud APIs.

## Operating Context

- The documented Docker Compose quickstart uses an `example.test` organization and local test authentication. Applications configure each Workspace SDK client with an explicit emulator endpoint.
- API calls with local test authentication, application sign-in through the local OIDC issuer, and delegated access with scope and subject checks have distinct setup paths.
- State can be kept in memory or persisted with SQLite. The standalone and joint Docker workflows cover different integration scenarios.

## Capabilities and Constraints

- The service guides cover Directory v1, Groups Settings v1, Admin Reports v1 and Directory watches, Data Transfer v1, selected Cloud Identity v1 operations, and selected Sheets v4 operations.
- Compatibility claims apply to documented methods and behaviors. Drive and Calendar ownership fixtures support the modeled offboarding workflow. The documented coverage is limited to that workflow for those services.
- Emulator endpoints are for private development and test environments. Use disposable test data and credentials.

## Evidence on Hand

- The [README](README.md#supported-api-surfaces) links to the method guides and their limits.
- The [coverage guide](docs/COVERAGE.md) maps questions to official-client tests, container workflows, and other verification. The [compatibility audit](docs/API_PARITY_AUDIT.md) records method-specific evidence and differences.

## Product Principles

- Help developers determine whether their exact integration is covered before they invest in setup.
- Make the required endpoint and authentication mode explicit for each workflow.
- State compatibility at the method and behavior level, with a link to the evidence or limits.
- Distinguish local tests, hosted CI, recorded Google observations, and fresh live verification in published claims.
