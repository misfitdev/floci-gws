# floci-gws

<div>
  <floci-affiliation-notice class="affiliation-notice" role="note" aria-label="Project affiliation">
    <strong>A friend of Floci</strong>
    <button type="button" class="affiliation-dismiss" hidden>Dismiss</button>
    <p>floci-gws is an independent open-source project with its own maintainers and releases, separate from the official Floci project.</p>
  </floci-affiliation-notice>
</div>

<p class="docs-home-logo">
  <img src="assets/floci-gws.svg" alt="floci-gws, unofficial Floci project" width="500">
</p>

<p align="center"><em>Light, fluffy, and always free</em></p>

---

floci-gws is an unofficial Floci project and a free, open-source Google Workspace emulator for local development and CI. Test Workspace API calls, application sign-in, and delegated service-account access against a local test organization.

## Supported capabilities

| API | Notable operations |
| --- | --- |
| [Directory v1](reference/directory-support.md) | Manage users, groups, memberships, aliases, and organizational units. |
| [Groups Settings v1](reference/group-settings-support.md) | Read and update group policies. |
| [Admin Reports v1 and Directory watches](reference/reports-support.md) | List audit activity and receive local webhook notifications. |
| [Data Transfer v1](reference/data-transfer-support.md) | Test ownership transfers with Drive and Calendar fixtures. |
| [Cloud Identity v1](reference/cloud-identity-support.md) | Look up groups and work with selected labels and metadata. |
| [Sheets v4](reference/sheets-support.md) | Work with spreadsheet metadata, selected values operations, and org charts. |

Each guide lists supported methods and their limits. See [Coverage and Evidence](reference/coverage.md) for what was verified and how.

## Why floci-gws?

**Local test organization.** Run Workspace integration tests without a subscription or a verified domain.

**Authentication for different test cases.** Choose [local API authentication, application sign-in, or domain-wide delegation](configuration/authentication.md).

**Memory or SQLite.** Start with in-memory state or [persist test data](reference/persistence.md) across restarts.

**Works alongside floci-gcp.** Run [Workspace and Google Cloud together](getting-started/workspace-and-gcp.md) when your application uses both.

## Quick Start

Run these commands from a [repository checkout](https://github.com/misfitdev/floci-gws) with Docker Compose installed.

```bash
docker compose up -d --build --wait \
  floci-gws
curl --fail http://127.0.0.1:4590/healthz
```

The emulator listens at `http://127.0.0.1:4590/` and starts with the `example.test` organization. Configure each Workspace SDK client with its [emulator endpoint](getting-started/quick-start.md#connect-your-application).

[Get started →](getting-started/quick-start.md){ .md-button .md-button--primary }
[View capabilities →](capabilities/index.md){ .md-button }
