# Agent 3 — The Assembly Room

**Direction:** 3D immersive. **Premise:** show a builder assembling foundations into something useful, rather than decorating a résumé with a floating laptop.

## Concept and visual identity

A small architectural sculpture anchors the opening screen: four engraved plates surround a central block. The plates correspond to Python practice, C exercises, MIT-material exercises and SMIT web assignments; the block represents The Warden. This illustrates the content arrangement, not a claim that those repositories are dependencies of The Warden.

- **Palette:** midnight `#111827`, ivory `#F6F2E8`, teal `#56C7B5`, amber `#F1BA62`. Ivory carries text; teal and amber identify active states and surfaces.
- **Typography:** existing Plus Jakarta Sans for copy and names; JetBrains Mono for exhibit numbers. Maximum two self-hosted font files; system fallbacks.
- **Motion:** brief assembly gesture after explicit activation, then rest. Selecting a label separates one plate slightly. No auto-orbit, starfield, cursor replacement or scroll-controlled camera journey.

It feels like an engineering exhibition: deliberate space, legible captions and one memorable object.

## Layout and page structure

1. **Header:** Muheeb Ur Rehman; Work, Learning, About, Contact anchors.
2. **Opening:** name, factual short bio, “View The Warden” and email beside the sculpture’s poster. “Explore in 3D” activates the exhibit.
3. **Flagship:** The Warden panel: purpose, README-described capabilities, declared stack, source link. Add real approved screenshots and checked demo when available.
4. **Learning archive:** four collections with direct repo links; SMIT retains its assignment-index link. Label them learning work.
5. **About / process:** foundation-building context and Discover → Design → Deliver. No unsupported education or employment timeline.
6. **Contact:** email, GitHub, supplied LinkedIn and Instagram; footer source link.

Mobile becomes one column. The poster sits below primary actions, never above the introduction.

## Key interactions

Five HTML buttons select exhibit parts and highlight corresponding captions; keyboard and touch receive identical selection. “Read project” is a separate HTML link. Rotation is bounded and optional; scrolling stays native. “Use static view” restores the poster. Nothing requires mesh selection, dragging or discovering hidden hotspots.

## Proposed stack and 3D rationale

Keep semantic static HTML/CSS. Add a build step for a separately bundled React / React Three Fiber island, using Three.js for the sculpture. This adds complexity to the current vanilla site, justified only if the exhibit wins approval. Procedural geometry avoids downloaded character or room models; omit postprocessing and physics.

No dedicated installed 3D website skill was available. Technical basis: verified official [R3F on-demand rendering](https://github.com/pmndrs/react-three-fiber/blob/master/docs/advanced/scaling-performance.mdx) and [Canvas fallback guidance](https://github.com/pmndrs/react-three-fiber/blob/master/docs/API/canvas.mdx), not a claimed skill execution.

## Performance and accessibility risks

**Targets, not measurements:** initial compressed page/assets ≤300 KB; deferred 3D JS ≤300 KB compressed; poster ≤80 KB; ≤20 draw calls; pixel ratio capped at 1.5. Validate in a spike; simplify or reject 3D if budgets fail. Render on demand; stop when settled, hidden or offscreen.

Poster is default for mobile, reduced motion, data saving and WebGL failure. Screen width alone is not a reliable capability test. Other visitors also opt in; startup errors or context loss restore the poster. Every fact remains in HTML with JavaScript disabled. Canvas is decorative to assistive technology: equivalent labeled controls and captions sit outside it. Check contrast, visible focus, 44 px controls and 200% zoom.

## Effort

**6–9 developer days:** 1-day feasibility spike, 2–3 days accessible shell, 2–3 days exhibit/fallbacks, 1–2 days device/performance checks. Content approval time is additional. A failed spike yields a complete static exhibition without a broken 3D promise.
