# Workspace and Google Cloud

Use the joint stack to test an application that calls both Workspace and Google Cloud APIs. Install [just](https://just.systems) and Docker Compose, then run this from the repository root.

```bash
just joint
```

| Where your application runs | Workspace endpoint | Google Cloud endpoint |
| --- | --- | --- |
| On your host | `http://127.0.0.1:4590/` | `http://127.0.0.1:4588/` |
| On the same Compose network | `http://gws-floci:4590/` | `http://floci-gcp:4588/` |

The joint stack keeps state by default. To use in-memory state, set `FLOCI_DEV_PERSISTENCE=off` for startup and reuse it for the matching stop, status, and log commands.

See the [joint verification guide](../reference/joint-verification.md) for what the SDK workflow exercises and the [manual workflow](../reference/e2e-manual.md) for individual steps.
