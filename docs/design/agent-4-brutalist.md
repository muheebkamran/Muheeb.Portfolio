# Agent 4 — The Build Sheet

**Direction:** bold neo-brutalist. **Thesis:** make Muheeb's work feel like a public engineering pinboard: candid, purposeful and immediately legible.

## Concept and visual identity

A large typographic name, numbered sections and thick ruled boxes create a recognizable poster composition. A single yellow “BUILDING IN PUBLIC” strip anchors the identity; it describes the learning approach already present in the README. Project cards resemble working specification sheets, with clear labels for **Project** and **Learning collection**. Visual weight comes from composition rather than oversized media.

- **Palette:** warm paper `#FFFDF5`, near-black `#171717`, signal yellow `#FFE43B`, blue `#1746D1`. Black text on yellow; white text on blue. Reserve blue for links and actions; borders remain near-black.
- **Typography:** system sans for body; its heavy weight for display headings, with a system monospace for small labels. No external fonts required. Name wraps intentionally at word boundaries; body copy stays at least 16px.
- **Shape:** square corners, 2px rules, restrained 4px hard shadows on actionable surfaces. Avoid rotated body text and overlapping content.
- **Motion:** buttons settle by 2px on press; one brief border-color transition. No marquee, cursor replacement, entrance sequence or perpetual motion. Reduced-motion preference removes transitions.

## Layout and page structure

1. **Header:** Muheeb Ur Rehman; visible Work / Learning / About / Contact anchors. Navigation wraps on narrow screens.
2. **Opening poster:** name, factual short bio and two actions: “See my work” and “Email me.” A small existing portrait is optional, not a full-screen gate.
3. **Flagship specification:** The Warden occupies the first full-width sheet: problem domain, README-described functionality, stack exposure and direct source link. Add an approved screenshot and demo only after verification.
4. **Learning board:** four numbered rows for MIT exercises, Python practice, C practice and SMIT assignments. Show purpose and direct repo links, retaining SMIT's assignment-index link. Desktop becomes two columns; mobile follows document order in one column.
5. **About / working method:** brief foundation-building context, then Discover → Design → Deliver, framed as approach rather than proof of engineering quality.
6. **Contact:** large email action and GitHub, LinkedIn, Instagram links; footer links to portfolio source.

## Key interactions

Project titles and explicit “Source” links work without JavaScript. Native disclosure controls can reveal stack and learning notes without hiding the one-line purpose. Optional learning-category filters enhance a complete visible list; a reset control restores all rows. Hover has an equivalent focus state; shadows never imply that an entire noninteractive panel is clickable.

## Technology and content

Retain the existing **HTML/CSS/JavaScript and GitHub Pages** setup. The concept needs typography, borders and responsive layout; adopting a framework or WebGL adds maintenance without strengthening this idea. No 3D is proposed. Content remains HTML, including all navigation and disclosure summaries.

Keep The Warden distinct from practice repositories. Show Python/C/web foundations and TypeScript/React/Next.js learning exposure without percentages. Do not add employment, education timelines, university logos, achievement counters or invented content posts. Use the confirmed name consistently.

## Risks and acceptance targets

Brutalism can feel aggressive to admissions readers: counter it with generous spacing, short sentences and limited yellow. Dense boxes can overwhelm mobile: remove ornamental labels before reducing text size. Check WCAG AA contrast, keyboard order, 44px action targets, 200% zoom and 320px reflow. Proposed targets: initial transfer under 200KB excluding an optional lazy portrait; first-load JavaScript under 10KB compressed; no layout shifts from media. These are budgets to validate, not measured results.

## Effort

**3–4 focused developer days:** content/link mapping; responsive visual system; project treatment; accessibility and mobile/performance checks. Assumes approved copy and existing portrait. Project screenshots, demo validation and repo cleanup are separate dependencies.
