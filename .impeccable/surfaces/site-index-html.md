---
version: 1
slug: "site-index-html"
primary_target: "site/index.html"
related_targets: ["site/style.css", "site/site.js"]
---

# Static homepage

**Audience and mode.** Persuade. The homepage helps application developers decide whether gws-floci covers the Workspace APIs they need for local development or CI.

## Direction contract

**Thesis.** Present an independent project with Floci’s cloud-page structure, typography, and controls. Use the stamped gws-floci wordmark in the header and footer. [Floci AWS reference](https://floci.io/aws/)

**Visual direction.** Follow the shared [CloudHero component](https://github.com/floci-io/floci-io.github.io/blob/HEAD/src/components/CloudHero.astro), using Sora 800 for the display heading and the actual Space Mono 700 face for the port. Use the long-label heading scale, Sora 700 for the primary action, Sora 600 for the secondary link, and Space Mono 400 for terminal commands. Keep the cool background, desktop nav treatment, mobile hamburger, and cloud-specific accent for the port and terminal.

**Visitor path.** Identify the local endpoint and select Get started or jump directly to a section. Follow the cloud page order of Quick Start, Examples, Capabilities, and Why, with the shared cloud-page section captions above each heading. Examples uses the integrated dark code tabs from the Azure page. Capabilities presents Google sign-in, domain-wide delegation, and six API surfaces in cloud-style cards. Keep release and license links available.

**First viewport.** Use the gws-floci Home link as the active item in the shared header, including the desktop link groups, theme toggle, and mobile hamburger. Add the cloud subpage’s inline anchor bar for Quick Start, Examples, Capabilities, and Why. Use the two-line heading “GWS on” and “localhost:4590.” Put the copyable Docker Compose quickstart at the top right on desktop and below the hero actions on mobile.

Match the AWS page’s Sora 500 navigation weights. Underline the active GWS item and place a right-aligned Docs link in the section bar. Use purple for the port and GWS accents, with the shared Floci indigo reserved for the primary button.

**Form.** Floci cloud subpage, `seed: none (pinned)`. The user’s direction is “i want the site to match this” and “update our design plan to match the floci cloud subpages.” This replaces the Workspace Route Map concept.

## Constraints

- Use `4590` while it is the documented and configured default. Treat `4611` as a proposed change and update the displayed endpoint and all quickstart examples together if the runtime default changes.
- The hero snippet clones the repository, starts Compose using the file in that clone, and checks the local health endpoint. Copy transfers the full sequence to the clipboard. The example carries no live status or borrowed AWS claims.
- Use “Every way to run it.” for Quick Start. Show copyable Docker Compose commands for standalone in-memory and SQLite modes and for the joint Workspace and GCP startup. Include the released-image workflow and health check. Stack the two columns on narrow screens. Examples contains copyable Directory Go SDK, OIDC discovery, and delegation verification blocks. Use supported GWS workflows without Floci CLI instructions.
- The capability cards show the protocol or a documented method and its first published release. Each links to Google's corresponding documentation. Surface the emulator's coverage and verification evidence within Docs.
- Why is a standalone section with four benefits, thin dividers, and “Thank you, Floci!” Follow it with the shared Floci closing block, with a GitHub action, sibling emulator links, and a facts panel.
- Explore Floci opens the thank-you receipt with three marching ASCII clouds. Keep the explicit Continue to Floci action, the direct link fallback, and the still receipt for reduced motion.
- Keep the shared dismissible “A friend of Floci” note centered above the homepage and docs Home, with a slide-in entrance and a downward exit. Check that dismissal persists across both pages.
- Package the homepage and docs in one GitHub Pages artifact. Use a relative Docs link and check the packaged site under the configured Pages base path.

## Upstream comparison

Use the [shared CloudPage layout](https://github.com/floci-io/floci-io.github.io/blob/f5ea68769addbbff83296390e85e888c2bbeff11/src/layouts/CloudPage.astro) and its imported components as the checklist. Compare the rendered GWS and sibling pages at the same desktop and mobile widths, including hover, keyboard focus, light and dark themes, and reduced motion. Check the header, section navigation, hero and terminal notes, Quick Start and Examples, capability cards and release labels, Why, closing block, footer, heading permalinks, and scroll behavior. Use Azure’s integrated code tabs for Examples. Omit migration sections and CLI instructions when the corresponding GWS feature does not exist.
