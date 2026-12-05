# Winner — Learning Atlas

**Agent 5 · 9.1/10 weighted · approved for implementation by the user's later build/deploy instruction.** [Scores and debate](debate.md) · [Original proposal](agent-5-wildcard.md) · [Verified content](../00-source-of-truth.md) · [Implementation checks](../04-build-validation.md)

**Follow-up content amendment:** user has since confirmed ICS at Commecs College (completed 2026), completion of all MIT OCW 6.100L lectures/exercises/problem sets, ongoing 6.1200J study, Python/HTML/CSS/JavaScript skills, AI-assisted Warden contributions, and fragrance reviews at [@muheebreviews](https://www.instagram.com/muheebreviews/). Apply these facts to the build; the five-way scores document the original concept comparison, not a new evaluation of this expanded copy. [Résumé copy for review](../01-resume-content.md).

**Follow-up navigation amendment:** add a complete seven-repo directory with a dedicated overview page per repo. User confirmed **repo page → assignment cards → live webpage**. SMIT's overview contains 13 assignment cards, with all 22 HTML files reachable through their entry points and subpage links. See [exact card descriptions, paths and link checks](../02-repository-pages.md). The Warden's listed demo currently returns 404; its source link remains available.

## Concept

A compact atlas of what **Muheeb Ur Rehman** is learning and building. Warm paper, cobalt routes, ink annotations and a small topic diagram create a recognizable identity. The Warden is the featured project; Python, C, MIT-material exercises and SMIT assignments form a clearly labeled learning collection.

The diagram expresses topics, not chronology, course completion, institutional affiliation or dependencies between repos. It remains supplementary to ordinary navigation. The optional algorithm illustration is a later enhancement, not a condition for this design to work.

**Visual system:** paper `#F7F2E8`, ink `#19252D`, cobalt `#1B4ECB`, ochre `#E9B44C` markers with ink text. Georgia headings, system sans body, system monospace annotations. Proposed pairings need contrast verification. Generous spacing, thin diagram routes, comfortably sized labels and one prominent project panel.

## Section-by-section text wireframe

```text
01 HEADER
   Muheeb Ur Rehman           Work / Learning / Content / About / Contact
   Mobile: name above wrapping links; no hidden menu needed.

02 INTRO / ORIENTATION
   [Name + foundations-focused short bio]  [Compact topic diagram]
   [View work] [Email]                     Python / Web / Learning
                                          Topics link to Learning;
                                          Warden links to Work.
   Mobile: bio + actions, then compact diagram. No opening gate.

03 BUILT / THE WARDEN                         #work
   Personal accountability and habit-tracking system
   [Approved real screenshot, if supplied]
   Purpose / selected README-described capabilities / stack exposure
   [View source] [Demo only after validation]
   Explain the user-confirmed AI-assisted contribution transparently.
   [All repositories] → dedicated directory with all seven repo cards.
   Repo card → own overview page → relevant content / source.
   SMIT overview → 13 assignment cards → existing live webpages.

04 LEARNING COLLECTIONS                      #learning
   MIT 6.100L exercises | Python practice | C practice | SMIT web work
   Each: learning context + one-line purpose + direct source link.
   SMIT also has its existing assignment-index link.
   Desktop: compact panels; mobile: four rows in reading order.
   Independent study: MIT OCW 6.100L completed; 6.1200J in progress.

05 OPTIONAL / A CLOSER LOOK
   Bisection illustration, only after reviewing the actual exercise.
   [Previous] [Next] [Reset] + written interval state and explanation.
   Omit this section from the first release if unverified or distracting.

06 CONTENT / FRAGRANCE REVIEWS              #content
   Fragrance reviewer — Instagram @muheebreviews: [Explore reviews]
   Formats/production details only after confirmation.
   Up to three selected real post links once supplied or verified.

07 ABOUT / HOW I WORK                       #about
   ICS, Commecs College — completed 2026.
   Confirmed skills: Python / HTML / CSS / JavaScript.
   Discover → Design → Deliver, described modestly.
   Existing portrait is optional; no unsupported résumé timeline.

08 CONTACT / COLOPHON                        #contact
   Email / GitHub / LinkedIn / @muheebreviews / Portfolio source
```

Learning source actions point directly to all four repos; The Warden adds the missing flagship. The complete directory also includes the portfolio and profile README, as the user now requests every repo. Directory cards open local overview pages; separate source/live actions are labeled clearly. No invented articles, follower metrics, employers, grades or achievements.

## Component list

| Component | Responsibility |
|---|---|
| Header + anchor navigation | Visible routes and keyboard access; wrapping mobile layout. |
| Intro + action links | Name, factual bio, immediate work/contact access. |
| Topic diagram + text index | Small SVG topic overview with equivalent HTML links; no unique facts locked in graphics. |
| Flagship panel | Warden purpose, evidence labels, direct source, conditional screenshot/demo. |
| Repository directory | All seven public repo cards with actual names, short purposes and local overview links. |
| Repo overview + assignment cards | Dedicated page per repo; SMIT's 13 cards open checked live entry URLs and expose multi-page sublinks. |
| Learning collection item | Purpose, honest learning context, direct repo and optional SMIT demo. |
| Content / Fragrance Reviews | Creator-account link; confirmed fragrance-review description and curated post links once supplied/verified. No automatic social feed. |
| About + skill groups | Confirmed ICS education, independent-study context, four confirmed skills and existing working method. |
| Contact footer | Verified destinations and portfolio source. |
| Optional algorithm specimen | Manual controls, textual state, static complete explanation. |

These are UI responsibilities, not a proposed React migration. Retain static HTML/CSS/JavaScript and GitHub Pages; the winner does not require a new build pipeline.

## 3D / animation and fallback plan

- **Spatial treatment:** layered SVG shapes and foldout-map composition. No WebGL/Three.js runtime is planned for this winning direction. The fully specified 3D alternative remains [Assembly Room](agent-3-immersive.md); its 6–9-day cost is included in the comparison.
- **Motion:** selected topic route highlights once; optional annotation changes use approximately 160ms opacity transitions. Keep scrolling native. No background loop or timed sequence.
- **Low-end / mobile / data-saving:** complete static diagram and normal HTML links; any enhancement is nonessential and small. Avoid relying on hardware detection. The base presentation is already the fallback.
- **Reduced motion:** immediate state changes. **JavaScript unavailable:** every section, source/contact link and complete algorithm explanation stays readable; inactive stepper controls are not shown.
- **Assistive technology:** preserve meaningful text outside decorative SVG paths. Use descriptive links, visible focus, logical heading order and 44px controls. Do not encode relationships with color alone.

## Build phases after approval

| Phase | Deliverable and exit condition | Estimate |
|---|---|---|
| 1. Content lock | Use interview-confirmed education, study, skills, fragrance-review subject and AI-assisted contribution. Confirm selected posts and availability if included; choose real screenshot/demo after checking. Omit unprovided experience and optional specimen. | 0.5 day |
| 2. Static foundation | Header, bio, Warden, learning collections, content/reviews, about and contact in correct mobile reading order. All work with JS disabled. Preserve project Pages base path `/Muheeb.Portfolio/`. | 1–1.5 days |
| 3. Atlas identity | Palette/type/layout, small SVG map, responsive panels and focus states. Verify diagram adds clarity at 320px and 390px; simplify it if confusing. | 1–1.5 days |
| 4. Repository pages | Create directory plus seven overview pages; map SMIT's 13 assignment cards to exact live URLs, with source/back links. Preserve GitHub Pages base path and nested-page refresh behavior. | 1–2 days |
| 5. Optional specimen | Review source exercise and approve explanation; add manual controls and textual equivalent only if useful. Treat as a newly authored illustration, with appropriate source attribution. | 0–1 day |
| 6. Validation + review | Check factual labels/links, repo/assignment navigation, direct nested-page loads, keyboard and screen-reader flow, 200% zoom, reduced motion, no-JS, 320–1440px reflow and mobile performance. Present build for review; deployment is a separate step. | 1–1.5 days |

**Revised total: approximately 5–8 developer days**, including the expanded repo-page scope and excluding approval waits, new content production and cleanup in other repos. No paid services, framework migration or automated content feed needed.

**Acceptance targets, not measurements:** aim ≤250KB compressed initial transfer including any above-fold portrait; custom JS ≤25KB compressed, optional specimen deferred; LCP ≤2.5s, INP ≤200ms, CLS ≤0.1. Measure with a recorded mobile/network test profile. Reserve media dimensions; defer nonessential imagery; no font downloads. Test WCAG AA text contrast and keyboard access. Passing these checks is a build requirement, not an asserted current result.

## Approval boundary

The original Markdown-only planning boundary was superseded by the user's explicit instruction to launch three HTML/CSS/JavaScript agents, build the website and deploy it to GitHub without further questions. Confirmed facts are implemented; unsupported biography fields remain omitted. The design debate is retained as the historical concept comparison.
