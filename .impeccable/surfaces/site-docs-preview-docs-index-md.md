---
version: 1
slug: "site-docs-preview-docs-index-md"
primary_target: "site/docs-preview/docs/index.md"
related_targets: ["mkdocs.yml", "site/docs-preview/docs/assets/extra.css"]
---

# floci-gws documentation

- **Surface and mode.** `site/docs-preview/docs/index.md`, Read. Help developers start a local Workspace test environment, configure their SDK endpoint, and find the exact method and its limits.
- **Visual reference.** Use the [GCP docs](https://floci.io/floci-gcp/) and their [MkDocs configuration](https://github.com/floci-io/floci-gcp/blob/1350f1a0fdc22439df0d27b508a8e6b08591fc26/mkdocs.yml). Inherit the Material header, tabs, left navigation, article, table of contents, search, copy buttons, theme toggle, and mobile drawer. Keep Floci indigo on the header and Workspace purple on the logo dots, active trail, and article links.
- **Navigation.** Home introduces the docs. Getting Started covers startup, container and macOS releases, and the joint GCP stack. Configuration covers authentication, OIDC, delegation, storage, and container security. Capabilities includes the six service guides plus Coverage and Evidence. Contributing includes verification workflows.
- **Home and affiliation.** Follow the upstream centered logo and tagline, capability table, Why section, copyable Quick Start, and paired Material buttons. Use the stamped floci-gws SVG in the header and on Home. State unofficial status in the Home introduction and show the shared muted-blue “A friend of Floci” notice. The thank-you note belongs on the landing page and in the README. [GCP docs Home](https://floci.io/floci-gcp/) · [Azure docs Home](https://floci.io/floci-az/)
- **Review boundary.** Render existing repository guides from their canonical Markdown. Preserve local-only authentication and the distinctions between local testing, recorded evidence, and fresh verification. Keep Floci CLI instructions out of the documentation and examples.
- **Preview.** Install `site/docs-preview/requirements.txt` in a Python environment, then run `bash site/build.sh /absolute/path/to/preview/site` to package the homepage and docs. The canonical URL defaults to `http://127.0.0.1:18743/docs/`. Set `FLOCI_GWS_DOCS_URL` to the full docs URL, including its trailing slash, when serving the build elsewhere so Material can use instant navigation. The Pages workflow sets it from the configured Pages base URL.
