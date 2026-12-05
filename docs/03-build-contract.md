# Learning Atlas build contract

## Authorization and ownership

The user now explicitly authorizes building and deploying to their GitHub, asks for exactly three implementation agents, and requests no more questions. This supersedes earlier planning-only approval boundaries. Deploy to the existing `muheebkamran/Muheeb.Portfolio` main branch after verification; parent coordinates Git/Pages. Do not push from agents.

- HTML agent owns `index.html`, `projects/**/index.html`, `resume/index.html` only.
- CSS agent owns `style.css` only.
- JavaScript agent owns `script.js` only.
- Parent owns integration, assets, documentation, checks, metadata and deployment. Do not update the app running summary from agents; parent handles it.

Read `docs/00-source-of-truth.md`, `docs/01-resume-content.md`, `docs/02-repository-pages.md`, `docs/design/winner.md` and the assigned `.agents/skills/portfolio-*/SKILL.md`. Keep historical design proposals unchanged.

## Product and content

**Learning Atlas**: thoughtful paper-and-cobalt creative portfolio, editorial typography, clean architectural spacing and an illustrated topic diagram. Palette paper #F7F2E8, ink #19252D, cobalt #1B4ECB, ochre #E9B44C. Georgia headings, system sans body, system mono labels. No external fonts, icon CDN, framework, WebGL, cookies, analytics or live feed. The design needs a striking custom composition, not a stack of generic rounded cards. Spacious numbered chapters, thin rules, diagram paths and a dark flagship panel can create contrast. Mobile receives the same complete readable content.

Confirmed: **Muheeb Ur Rehman**; **Intermediate in Computer Science (ICS), Commecs College, completed 2026**; **Python, HTML, CSS, JavaScript**. MIT OCW **6.100L** self-study completed all lectures/exercises/problem sets; **6.1200J Mathematics for CS** self-study in progress. No certificate/degree/enrollment claim at MIT, professional experience, grades, follower metrics, reviews of particular products, brand partnerships or location claims. The Warden is an **AI-assisted personal project**; user confirms idea/features, UI decisions, AI direction, code editing, testing/debugging and deployment. Current listed demo 404: omit demo action, keep source. Never put audit caveats or private interview notes into product copy.

Contact: `mailto:muheebkamran53@gmail.com`, GitHub `https://github.com/muheebkamran`, LinkedIn `https://www.linkedin.com/in/muheeb-ur-rehman-6509023a6/`, fragrance reviews `https://www.instagram.com/muheebreviews/`. Use creator Instagram account, not old personal handle. Content section: fragrance reviewer + Instagram link; decorative original bottle illustration is allowed but no fake branded product, reviews or thumbnails. No unverified role availability. Existing portrait is optional; parent may provide optimized `images/portrait.webp` before integration. Use typography/diagram rather than a big portrait if that composition is stronger.

## Routes and static HTML

Required ten pages: `/index.html`, `/projects/index.html`, seven `/projects/<slug>/index.html` routes, `/resume/index.html`. Seven slugs and exact card descriptions/SMIT assignment entry URLs are in `docs/02-repository-pages.md`. Each page must work under the real `/Muheeb.Portfolio/` deployment base path and on direct load/refresh. Use relative CSS/JS/home links for nesting; no SPA fallback or client-rendered core content. Directory contains all seven actual repo names and short descriptions, each linking locally to its overview. SMIT overview has exactly 13 assignment cards + subpage links covering all 22 HTML paths. Other overview pages show truthful context + direct source links; no fake browser demos. Portfolio overview's live action points to the homepage and is labeled clearly.

Consistent page landmarks: `.site-header`, `.site-nav`, `main#main-content`, `.site-footer`, skip link `.skip-link`. Use one descriptive H1 per page, meaningful title/meta description, semantic sections and accessible links. Main homepage sections #work, #learning, #content, #about, #contact. Main nav may link Work, Learning, Reviews, About, plus obvious repository directory and résumé actions without overcrowding. Provide breadcrumbs/back navigation on secondary pages.

Shared CSS classes to use: `.container`, `.eyebrow`, `.section-heading`, `.section-number`, `.section-title`, `.section-intro`, `.button`, `.button-primary`, `.button-secondary`, `.text-link`, `.tag`, `.tag-list`, `.hero`, `.hero-copy`, `.hero-title`, `.hero-description`, `.hero-actions`, `.hero-atlas`, `.atlas-svg`, `.atlas-caption`, `.section`, `.work-feature`, `.work-copy`, `.work-visual`, `.work-title`, `.learning-grid`, `.learning-card`, `.content-feature`, `.content-copy`, `.content-visual`, `.about-grid`, `.education-card`, `.contact-section`, `.contact-links`, `.footer-inner`, `.page-hero`, `.breadcrumbs`, `.repository-toolbar`, `.filter-group`, `.filter-button`, `.repository-grid`, `.repo-card`, `.repo-title`, `.repo-description`, `.repo-meta`, `.card-link`, `.assignment-grid`, `.assignment-card`, `.assignment-number`, `.assignment-title`, `.assignment-links`, `.detail-grid`, `.detail-panel`, `.prose`, `.resume-sheet`, `.resume-section`. Additional specific classes allowed: HTML agent must notify CSS/JS peers. CSS agent should inspect evolving HTML and support its actual selectors.

## Enhancement hooks (agree exactly)

- Directory wrapper `[data-repository-browser]`; controls `[data-repository-controls]` have `hidden` initially so no-JS users see all cards without dead controls.
- Search input `[data-repository-search]`, native label; no untrusted innerHTML. Buttons `[data-filter="all|web|python|c|profile"]`, type button and aria-pressed. Cards `[data-repo-card][data-category]` with lowercase space-separated categories and `[data-search]` text. Each repository overview link remains a normal anchor.
- Count `[data-results-count]` role=status/aria-live=polite; empty message `[data-no-results]` hidden. Search and category combine; reset `[data-reset-filters]` optional. Do not hide card links except filtered-out results.
- Optional email-copy button `[data-copy-email]` hidden initially and a nearby `[data-copy-status]` role=status. Reveal with JS; truthful clipboard success/failure and keyboard-safe fallback. Normal email link always visible.
- Resume page button `[data-print-resume]` hidden initially. JS can reveal and call native print; CSS print rules keep résumé readable on paper.
- Optional topic links `[data-topic-link]` are ordinary anchors, with class `.is-active` for a brief selected state. Canvas/scroll hijacking/cursor replacement not allowed. No content starts hidden awaiting animation.
- `[hidden] { display:none !important; }`. Respect reduced motion. All essential content, links and page navigation work without JS. No essential interaction may depend on hover.

## Quality gate

No overflow at 320, 390, 768, 1440px; body text 16px+, touch targets around 44px; visible focus and AA contrast; no image layout shifts or broken links; no browser console/page errors; JS syntax passes. Aim initial transfer ≤250KB and custom JS ≤25KB compressed. Parent checks repo/assignment navigation, filters, no-JS, reduced motion, print and final deployed pages. Agents should verify their own responsibility and report precise files changed and remaining integration concerns without asking user questions.
