# Quick Start

Run floci-gws in Docker Compose and point your Workspace client at the local emulator. You'll need Docker with Compose and a checkout of [floci-gws](https://github.com/misfitdev/floci-gws).

On an Apple Silicon Mac, you can also [verify and run the native release binary](../reference/release.md#verify-and-run-on-apple-silicon).

## Docker Compose

From the repository root, build and start the emulator:

```bash
docker compose up -d --build --wait \
  floci-gws
```

This starts a single test organization, `example.test`, with local test authentication and in-memory state.

!!! note "Use a private test endpoint"
    The default Compose port binds to loopback. Keep the emulator on a private development or test network when using local authentication.

## Verify it's running

```bash
curl --fail http://127.0.0.1:4590/healthz
```

A successful request confirms that the emulator is reachable. To exercise Workspace calls with official Go clients, run the [standalone smoke workflow](../reference/standalone-verification.md).

## Connect your application

Configure each Workspace SDK client with an explicit emulator endpoint. Check the service guide for its base path and supported methods.

| Where your application runs | Workspace endpoint |
| --- | --- |
| On your host | `http://127.0.0.1:4590/` |
| On the same Compose network | `http://floci-gws:4590/` |

Local test authentication is for testing Workspace API calls. For application sign-in or delegated service-account access, follow the [authentication mode guide](../configuration/authentication.md).

## Start with persistence

Use the Compose override to keep state in SQLite:

```bash
docker compose -f docker-compose.yml \
  -f docker/compose.persistence.yaml \
  up -d --build --wait floci-gws
```

The database and its journal live in a named volume under `/state`. Keep that volume to retain state across restarts. See [Persistent state](../reference/persistence.md) for recovery and storage limits.

## Stop the emulator

```bash
docker compose down
```

For the SQLite setup, use the same Compose files you started with:

```bash
docker compose -f docker-compose.yml \
  -f docker/compose.persistence.yaml down
```

## Next steps

- [Find supported Workspace methods](../capabilities/index.md)
- [Run Workspace and Google Cloud together](workspace-and-gcp.md)
- [Check compatibility evidence](../reference/coverage.md)
