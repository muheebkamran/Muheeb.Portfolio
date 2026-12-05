# Agent 1 — Field Notes

**Direction:** Minimal / editorial · **Position:** turn a developing engineer's evidence into a small, beautifully typeset publication.

## Concept and visual identity

The portfolio reads like the first issue of Muheeb's engineering field notes. Oversized chapter numbers, generous margins, thin rules and compact source annotations give learning work the care of a published essay. Its signature is an asymmetric “margin of evidence”: short factual annotations beside each project, each ending in a real source link.

Palette: warm paper `#F5F1E8`, ink `#181A1B`, muted ink `#555957`, vermilion `#B63324` for links and small chapter markers. Use the existing Instrument Serif for display headings and Plus Jakarta Sans for readable body text; JetBrains Mono is optional for tiny source labels, with a system monospace fallback. Limit shipped font files and weights. Proposed color pairs require contrast checks before implementation.

Motion is restrained: a rule extends and a chapter number rises by 6px once on entry. Links receive a quick underline transition. No animated cursor, marquee, perpetual floating or mandatory opening sequence. Reduced-motion users see the finished composition immediately.

## Layout and page structure

1. **Masthead:** Muheeb Ur Rehman, Work / Learning / About / Contact; email visible without opening a drawer.
2. **Opening spread:** “Learning the fundamentals. Building the evidence.” Proposed editorial copy alongside the verified short bio, a small existing portrait, and a primary “View The Warden” anchor.
3. **Featured study / The Warden:** one generous project spread with its factual purpose, source link and technology labels. An approved real screenshot can later occupy the image area; until then, the typography carries the section.
4. **Learning index:** four compact rows for MIT exercises, Python practice, C practice and SMIT coursework. Each names its learning purpose and links directly to its repo; SMIT can also link to its existing assignment index.
5. **About / working method:** the sourced foundations-focused bio and Discover → Design → Deliver workflow, phrased without unverified quality claims.
6. **Colophon:** email, GitHub, LinkedIn, Instagram and portfolio source link.

Desktop uses a twelve-column composition with a narrow annotation rail. Mobile becomes a single reading column: annotations follow the related paragraph, project links remain visible, and the masthead wraps naturally. No horizontal spreads or simulated page turning.

## Key interactions and content treatment

Chapter anchors provide direct navigation; source links are descriptive, such as “Read the C exercises on GitHub.” Native disclosure controls can expand a learning collection's short description. Nothing requires hover or JavaScript to discover work.

The Warden is the only flagship. Coursework stays explicitly labeled as learning, not employment or institutional affiliation. Skill labels point toward relevant work instead of showing invented proficiency bars. Formal education, experience, results and content-feed cards stay absent until supplied. Instagram is a simple contact link.

## Tech stack and rationale

Keep the existing static HTML, CSS and small vanilla JavaScript setup with GitHub Pages. This publication metaphor needs layout and typography, so adding React or WebGL would increase maintenance without improving its central interaction. Use semantic HTML for all meaningful content, with CSS providing the visual identity.

## Risks, safeguards and effort

- **Risk:** editorial restraint may feel familiar. **Response:** commit to the evidence rail, distinctive chapter composition and one carefully art-directed flagship spread.
- **Risk:** small annotations and serif contrast hurt reading. **Response:** annotations remain comfortably readable; body text starts at 16–18px; test contrast, zoom, keyboard focus and 320px width.
- **Risk:** fonts and portrait delay first paint. **Response:** subset/self-host approved fonts, compress the portrait, reserve image dimensions and keep text visible while assets load.
- **Targets, not measurements:** initial compressed JS ≤15KB; LCP ≤2.5s, CLS ≤0.1 and INP ≤200ms under agreed mobile testing conditions.

**Estimate:** 3–4 developer days after approved copy/assets, including responsive styling and accessibility/performance checks. Source cleanup in other repositories is separate.
