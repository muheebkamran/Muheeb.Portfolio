# Agent 2 — SOURCE / a readable developer workspace

**Direction:** dark terminal / developer. **Thesis:** show how Muheeb thinks through a workspace people can read immediately. The memorable detail is a narrow “source gutter”: file-like labels and connecting rules frame ordinary prose, project evidence and learning notes. Visitors never need to type a command.

## Concept and visual identity

- **Palette:** ink `#0B1118`, raised panels `#151E29`, main text `#F3F5F7`, supporting text `#B4C0CF`, cyan `#70DFE8` for links, amber `#FFD281` for learning labels. Color roles remain consistent; status also has text.
- **Typography:** system sans for readable body copy; one self-hosted JetBrains Mono subset for section labels, repo names and short annotations. Large sans headings prevent the all-monospace “wall of code” effect. Font choices are proposed, not existing brand facts.
- **Motion:** a 160 ms border/highlight transition on focus or hover. A single short connecting-line reveal can introduce the work section. No boot sequence, typing delay, blinking cursor, scanlines or perpetual particle layer. Reduced motion removes transitions.

## Layout and page structure

1. **Header:** Muheeb Ur Rehman, Work, Learning, About, Contact. Labels are plain language; file-like notation appears as secondary decoration.
2. **Hero:** “Building my software-engineering foundation.” A brief verified bio and two obvious links: View work / Email Muheeb. Existing portrait sits in a quiet rectangular frame, not behind text. A small `README` label signals the workspace metaphor.
3. **Featured work:** The Warden occupies the first full-width panel. Show the accountability problem, README-described purpose, documented stack and direct repository link. Reserve space for an approved screenshot; until one exists, use a typographic project title rather than fabricate a dashboard. Offer a demo link only after checking it.
4. **Learning index:** four compact rows for MIT 6.100L exercises, Python practice, C exercises and SMIT assignments. Each names its learning context and links directly to its repo; SMIT also keeps its existing demo destination.
5. **About / process:** short Discover → Design → Deliver explanation with modest, factual language. Skills appear as “Practicing” and “Used in The Warden,” not mastery percentages.
6. **Contact footer:** email, GitHub, LinkedIn and Instagram; small portfolio-source link. No unverified education, job timeline or audience logos.

Desktop uses a narrow annotation gutter beside the main content. Mobile collapses it into labels above each panel, with the same reading order and no horizontal editor panes.

## Key interactions

- Clicking a learning row opens the real repo; the entire row has a clear focus outline and descriptive accessible name.
- Native expandable project notes can hold future verified implementation details. Essential project purpose, stack and links stay visible.
- Anchor navigation updates the visitor’s position without taking over scrolling. No command palette is required; a cosmetic shell prompt must never become the navigation mechanism.

## Tech stack and delivery

Keep the current **static HTML, CSS and small vanilla JavaScript** site and GitHub Pages hosting. The design needs typography, rules and responsive panels, not a framework migration. No 3D: depth comes from layered panel colors and restrained borders. Content and contact links remain usable with JavaScript disabled.

## Performance and accessibility risks

Dark themes can flatten hierarchy; verify text contrast at WCAG AA, retain underlines and visible keyboard focus. Long repository names must wrap. Design for 44 px touch targets, 200% zoom and 320 px widths. Keep body text at least 16 px. Avoid tiny syntax labels, code-only explanations and color-only states.

**Proposed targets, not measurements:** initial transfer under 300 KB including an optimized portrait, custom JavaScript under 15 KB compressed, LCP ≤2.5 s and CLS ≤0.1 on an agreed mobile test profile. External font/icon bundles are unnecessary; use text labels and a small local icon set if needed.

## Effort estimate

**3–4 developer days:** content/link corrections and layout (1), visual system and responsive states (1), optional notes and portrait optimization (0.5), mobile/accessibility/performance checks (0.5–1.5). Await factual contribution details and approved screenshots before expanding The Warden’s case study.
