---
name: gws-floci
description: An unofficial Workspace emulator with a site aligned to Floci’s ecosystem.
colors:
  floci-indigo: "#53549a"
  floci-indigo-dark: "#b5b4ff"
  primary-fill: "#5559a7"
  primary-hover: "#44488c"
  primary-hover-dark: "#6368c2"
  hero-link-dark: "#7a7fd6"
  action-text: "#fff"
  workspace-purple: "#7c3fd0"
  workspace-purple-dark: "#bd98ff"
  page: "#f8fafc"
  page-dark: "#0e121b"
  alternate: "#f1f5f9"
  alternate-dark: "#151a25"
  text: "#070b14"
  text-dark: "#f1f5fb"
  muted: "#475569"
  muted-dark: "#b7c3d6"
  text-dim: "#5f6e84"
  text-dim-dark: "#9cabc0"
  surface-hover: "#e2e8f0"
  surface-hover-dark: "#1d2737"
  border: "#c8d0dc"
  border-dark: "#303b4e"
  terminal: "#101318"
  terminal-bar: "#171b22"
  terminal-border: "#283141"
  terminal-text: "#e7edf5"
  terminal-muted: "#a0aab8"
  code-accent: "#a5a9f0"
  code-string: "#a5d6a7"
  terminal-note: "#ebf4ef"
  terminal-note-dark: "#162922"
typography:
  display:
    fontFamily: "Sora, sans-serif"
    fontSize: "clamp(40px, 5.2vw, 68px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-2px"
  endpoint:
    fontFamily: "Space Mono, monospace"
    fontWeight: 700
    letterSpacing: "-.04em"
  headline:
    fontFamily: "Sora, sans-serif"
    fontSize: "clamp(28px, 4vw, 44px)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-.04em"
  body:
    fontFamily: "Sora, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  navigation:
    fontFamily: "Sora, sans-serif"
    fontSize: "14px"
    fontWeight: 500
  command:
    fontFamily: "Space Mono, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.75
rounded:
  copy: "6px"
  action: "8px"
  terminal: "10px"
  circle: "50%"
spacing:
  wide-gutter: "2rem"
  narrow-gutter: "1.25rem"
  section: "clamp(40px, 6vw, 80px)"
components:
  button-primary:
    backgroundColor: "{colors.primary-fill}"
    textColor: "{colors.action-text}"
    rounded: "{rounded.action}"
    padding: "13px 28px"
  button-utility:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.action}"
  button-text:
    textColor: "{colors.floci-indigo}"
  button-copy:
    backgroundColor: "transparent"
    textColor: "{colors.terminal-muted}"
    rounded: "{rounded.copy}"
    padding: "1px 9px"
  terminal:
    backgroundColor: "{colors.terminal}"
    textColor: "{colors.terminal-text}"
    typography: "{typography.command}"
    rounded: "{rounded.terminal}"
  ecosystem-nav:
    backgroundColor: "{colors.page}"
    textColor: "{colors.muted}"
    typography: "{typography.navigation}"
  section-nav:
    backgroundColor: "{colors.page}"
    textColor: "{colors.muted}"
    height: "45px"
---

# Design System — gws-floci

## Overview

**Creative North Star:** "An independent project in the Floci ecosystem"

Use Floci’s cloud-page layout for the homepage and floci-gcp’s MkDocs Material patterns for documentation. The stamped **UNOFFICIAL** wordmark identifies gws-floci across both surfaces. Workspace purple identifies GWS, and Floci indigo connects shared controls to the ecosystem.

Large Sora headings sit above plain, compact body text. Background changes separate sections, and fine rules separate capability cards. The dark terminal gives the setup commands a distinct surface in either theme.

**Key Characteristics**

- Shared Floci navigation and indigo primary action
- Workspace purple for the endpoint and active location
- Sora for headings and interface text, with Space Mono for technical values
- Cool light and dark themes with a dark terminal in both

## Colors

### Primary

Floci indigo pairs with high-contrast action text for the filled button. It also colors general text links.

### Secondary

Workspace purple colors the displayed endpoint, current cloud destination, section indicator, Docs link, terminal edge, capability icons, and focus outline. Both accents have lighter dark-theme counterparts.

**The Accent Roles Rule.** Use Floci indigo for the shared primary action and Workspace purple for GWS identity and orientation.

### Neutral

The main and alternate backgrounds establish the page rhythm. Text and muted text distinguish headings from explanations. Fine borders define navigation and list rows. Full-width sections meet at a background transition. Terminal black, slate chrome, and pale monospace text stay consistent between themes. A green-tinted note has light and dark treatments.

## Typography

Sora supplies the reading hierarchy. Space Mono is used for the endpoint, commands, technical labels, and example method names. The site serves both fonts locally and loads the 700 face for the endpoint.

The documentation retains floci-gcp’s Material typography, with Roboto for reading and Roboto Mono for code.

- **Display.** Sora 800 at a fluid 40–68px with 1.05 line height, with the endpoint on a separate line in Space Mono 700.
- **Section heading.** Sora 800 at a fluid 28–44px with 1.12 line height.
- **Body.** Sora 400 at 16px with 1.6 line height. The desktop hero description is 18px and capped at 32em. Section paragraphs hold to 62ch.
- **Navigation.** Sora 500 at 14px for ecosystem destinations and 13px for the section bar and utility controls. Primary and secondary hero actions use Sora 700 and 600 respectively.
- **Technical text.** Space Mono 400 at 13px for shell commands and method names. The terminal title bar and section identity label use 12px.

## Layout

Content is centered with a maximum width of 1100px and 32px gutters on wide screens. The sticky navigation pairs a header at least 60px high with a 45px section bar. The desktop hero uses 1:1.05 columns and a fluid 32–56px gap, with the terminal in the second column. Section bands use 100px vertical padding and 32px gutters.

- **960px and below.** The header uses 20px gutters. Page content keeps the cloud-page 32px gutters. The hamburger opens the ecosystem menu, which includes GitHub and the theme control. The section bar stays inline.
- **900px and below.** Hero columns stack with a 36px gap. The hero starts 15px below the navigation and ends with 64px of padding. The actions keep their natural widths and wrap where needed.
- **600px and below.** The section bar uses 8px horizontal padding and 5px link padding, command lines may wrap, and each API method sits beneath its service name.
- **480px and below.** The hero heading becomes 36px with the endpoint at 82% of that size.
- **360px and below.** The section identity label drops out to make space for the anchor links.

## Elevation & Depth

Cool surface changes define page bands. Fine borders define navigation. The terminal uses an ambient shadow (`0 10px 24px rgb(9 13 22 / 12%)`) to distinguish the command surface. Current navigation items use thin inset marks as location indicators.

## Shapes

Buttons and utility controls have gently rounded 8px corners. The copy control has a 6px radius. A terminal uses a 10px outer radius, with the top and bottom corners split between the terminal and note when paired. Window indicators and the GWS section marker are circular.

## Components

### Actions

The filled primary button uses Floci’s #5559a7 indigo and white text in both themes, with 13px by 28px padding. Hover uses the theme’s primary hover color and raises the button by 1px when motion is enabled. The secondary hero action uses Floci’s cloud-page link colors and gains an underline on hover. Outlined utility controls use a stronger border and gain indigo borders on hover. Keyboard focus uses a 2px Workspace-purple outline offset by 3px, inset for links within the navigation and for scrollable command text.

### Navigation

The ecosystem header groups Floci destinations, then GitHub and the theme control. The current GWS item uses purple text and a 2px bottom mark on desktop or a left mark in the expanded mobile menu. The local section bar keeps text links inline with a right-aligned Docs link. A purple bottom mark follows the current section. The theme follows the system preference until the visitor chooses an override.

### Terminal

A compact title bar places decorative window indicators on the left, context in the center, and Copy on the right. Code stays selectable and scrollable. Syntax colors follow Floci’s terminal palette, with lavender accents and green strings and endpoints. Copy transfers plain text and reports the result. If clipboard access fails, the terminal selects the commands and displays manual copy instructions. The lead terminal adds a 2px Workspace-purple top edge and joins to the green-tinted note.

### Scroll reveals

Section introductions and content groups fade in and rise 24px as they enter the viewport. The transition takes 550 ms, with a 100 ms delay on the content group. Content is visible without JavaScript and when reduced motion is enabled.

### Docker quick start

The Docker guide opens with links to the checkout and released-image workflows. Both have copyable examples in two columns that stack at 720px and below.

### Example tabs

Monospace tabs sit inside the dark terminal header. The selected tab uses pale text and an indigo underline. Only the selected example is visible with JavaScript enabled, and Copy uses the active example’s source text.

### Capability cards

Flat rectangular cards share square edges and thin borders. Each pairs a purple line icon and capability name with a monospace protocol or method and first release. The entire card links to Google’s documentation and gains a tinted background on hover. The grid uses the shared minimum cell width of 200px and switches to two columns on mobile.

### Project affiliation

Use the supplied [stamped SVG](site/assets/gws-floci.svg) as the gws-floci mark. The homepage header and footer logos link to gws-floci Home. The footer’s All Products link leads to Floci.

The homepage and docs Home share a raised, muted-blue “A friend of Floci” note that slides down to the center of the viewport over the page. Dismiss tips the note and drops it past the bottom edge. With reduced motion, the note appears and closes immediately. The note has a keyboard-accessible Dismiss button, and dismissal is shared across both pages through browser storage. Docs Home also states the project’s unofficial status in its introduction, and the README uses a permanent GitHub callout. [Notice styles](site/assets/affiliation.css) · [Notice behavior](site/assets/affiliation.js)

### Why and closing

Why uses four benefit columns with thin dividers, followed by “Thank you, Floci!” The README carries the matching thank-you with its GitHub-only block art. The separate closing section pairs a GitHub action and sibling links with a terminal-style facts panel. Both sections stack on mobile.

### Section links and footer

Heading permalinks appear on hover or keyboard focus and copy the section URL. The footer pairs the stamped wordmark with ecosystem destinations and puts license and project metadata on a separate line.

## Do's and Don'ts

### Do

- Do pair the shared Floci action color with the Workspace accent roles.
- Do keep long commands readable with controlled scrolling or wrapping.
- Do link capability cards to Google’s documentation and link separately to gws-floci support and limits.

### Don't

- Don't recolor the shared filled primary action with Workspace purple.
- Don't use terminal window indicators to represent service health.
