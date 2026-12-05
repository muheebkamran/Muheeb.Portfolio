# Agent 5 — Learning Atlas

**Wildcard:** a tactile map of things Muheeb is learning and building. The memorable object is a foldout atlas: interconnected topic islands, margin annotations, and one small algorithm specimen. It makes curiosity visible without turning the portfolio into a game or suggesting a completed educational journey.

## Visual identity

- **Palette:** warm paper `#F7F2E8`, ink `#19252D`, cobalt `#1B4ECB`, ochre `#E9B44C`. Ochre fills annotation markers with dark text; blue identifies links. Decorative contour lines stay behind illustrations, never behind paragraphs.
- **Typography:** Georgia for expressive map titles; system sans for body and controls; system monospace for short code labels. No font download required. Labels feel like useful notes, not a simulated command prompt.
- **Motion:** a selected route receives a short line highlight; annotation panels fade over approximately 160 ms. No moving background, drifting objects, forced horizontal travel, or continuous animation. Reduced motion uses immediate state changes.

## Layout and page structure

1. **Identity and orientation:** “Muheeb Ur Rehman,” the verified short bio, and always-visible **View work** / **Email** links. A compact diagram beside the bio connects Python, C, web development, and The Warden. It is a topic map, not a timeline, completion meter, or claim of expertise.
2. **Built: The Warden:** the largest section, with a verified screenshot when available, plain description, repository link, and a short technology list. Demo link appears only after validation. Space for “problem / approach / what I learned” stays unpublished until Muheeb supplies his contribution narrative.
3. **Learning atlas:** four compact panels for MIT Finger Exercises, Python Practice, C Programming Practice, and SMIT Assignments. Each carries a truthful learning label and direct source link. SMIT retains its assignment-index link.
4. **A closer look:** an optional, clearly labeled explanatory diagram of bisection. Visitors can step through a fixed example to see an interval narrow. This would be a newly authored portfolio illustration, not an alleged existing repo feature or copied “original” project. Include only after checking the actual exercise and approving its explanation.
5. **About and contact:** concise fundamentals-focused bio, current learning technologies, existing portrait if useful, then email, GitHub, LinkedIn and Instagram. No empty employment or education timeline.

Desktop pairs a small map with readable panels. Mobile puts the identity and actions first, then the same sections in a single column. Every map destination also has an ordinary text link.

## Key interactions

- Topic markers link to page sections; the nearby index provides equivalent navigation and visible keyboard focus.
- Learning panels expose source links immediately; optional details disclose exercise context without hiding the main description.
- The algorithm specimen uses explicit **Previous / Next / Reset** buttons, a textual state description, and a complete static explanation. Nothing requires dragging, hovering, sound, or timed responses.

## Stack and content rationale

Keep the current **static HTML, CSS and JavaScript** with GitHub Pages. Use a small inline SVG diagram and limited enhancement script; no React migration, 3D engine, or live GitHub request is needed. Spatial character comes from a designed map rather than GPU rendering. The map is a presentation metaphor for verified work, never an invented project list. Skip portfolio/profile-repo cards; provide portfolio source in the footer.

## Risks and guardrails

The map could obscure scanning: keep The Warden and contact one click away, and treat the map as supplementary. Contours and tiny labels could impair readability: body text starts at 16 px, controls target 44 px, labels remain text, and relationships have written equivalents. With JavaScript disabled, all sections and links remain visible. Target **under 25 KB compressed custom JS**, **under 500 KB initial transfer**, and **LCP ≤2.5 s** on a defined mobile test profile; these are unmeasured budgets. Validate contrast and 200% zoom during implementation.

**Effort:** approximately **4–6 developer days**: atlas design/assets 1–2, responsive page 2, optional specimen and accessibility/performance checks 1–2. Contribution copy and screenshot approval may add elapsed time.
