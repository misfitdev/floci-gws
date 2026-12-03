# Authentication Modes

Choose the setup based on what your application needs to test.

| What you are testing | Setup |
| --- | --- |
| Local Workspace API calls | The default Compose setup uses `FLOCI_GWS_AUTH_MODE=local`. Use a private development or test endpoint and configure each Workspace SDK client explicitly. See [Quick Start](../getting-started/quick-start.md). |
| Application sign-in | Configure the local OpenID Connect issuer, register the exact redirect URI, and seed an active Directory test account. See [Application Sign-in](../reference/oidc-support.md). |
| A service account acting on behalf of a Workspace user | Use `FLOCI_GWS_AUTH_MODE=enforcing` and register the service-account key and permitted scopes. See [Domain-wide Delegation](../reference/dwd-support.md). |

When running Workspace alongside Google Cloud, configure the GCP SDK endpoints and credentials separately. See [Workspace and Google Cloud](../getting-started/workspace-and-gcp.md).
