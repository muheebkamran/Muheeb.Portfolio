# Portfolio source of truth

Original audit date: 2026-12-05 (supplied client date, Asia/Karachi). The user subsequently confirmed facts and explicitly authorized building and deploying the website. See the [implementation contract](03-build-contract.md) and [validation record](04-build-validation.md); historical source observations below describe the original site.

## Evidence and boundaries

- Portfolio checkout: [`muheebkamran/Muheeb.Portfolio`](https://github.com/muheebkamran/Muheeb.Portfolio), `main` at `0e97eb8e6198b13b7ad3e3c7f73aacb944e59b57`. Read `index.html`, `README.md`, `style.css`, `script.js`, tracked assets and workflow.
- [Public repo inventory](https://api.github.com/users/muheebkamran/repos?type=owner&sort=full_name&per_page=100&page=1): **7 owned public repos**, no next-page Link header; all non-forks and unarchived. Cross-checked GitHub connector search including forks. Snapshot, not a promise about future repos.
- Read all available project READMEs and learning-repo file trees; Python Practice has no README. Read The Warden's `package.json` and source tree. No apps were run; functionality, deployment health, ownership contributions and results are not independently tested.
- [Profile README](https://github.com/muheebkamran/muheebkamran/blob/main/README.md) supplies additional self-described learning context.
- User explicitly approved proceeding with portfolio + GitHub only. LinkedIn text was not supplied. The supplied LinkedIn URL is a contact link only; **no LinkedIn scraping**.
- Follow-up interview confirmations below supersede older repo copy. These are user-reported facts, not independently issued credentials. The design proposals/debate preserve the original planning snapshot.
- Follow-up navigation requirement: user confirmed **repo page → assignment cards → live webpage**. [Repository-page inventory](02-repository-pages.md) refreshes all seven repo trees and maps SMIT's 13 assignments / 22 HTML files. All repo cards now belong in the complete directory, including portfolio/profile repos; this supersedes their original skip recommendation for a curated homepage.

## Confirmed in the follow-up interview

| Résumé / site field | Confirmed fact and intended treatment |
|---|---|
| Education | **Intermediate in Computer Science (ICS), Commecs College — completed in 2026.** User confirmed qualification, college, year and completed status. No grades or start date supplied. |
| Independent study, completed | **MIT OpenCourseWare 6.100L: Introduction to CS and Programming using Python** — user confirms completing all lectures, exercises and problem sets through independent study. [Course materials](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/material-by-lecture/) checked for course identity. Completion month/year not separately confirmed. |
| Independent study, ongoing | **MIT OpenCourseWare 6.1200J: Mathematics for Computer Science** — currently studying, per user. [Course page](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/) checked for course identity. Course edition dates are not the user's attendance dates. |
| Confirmed skills | **Python, HTML, CSS, JavaScript.** User says they know these; list without mastery claims or proficiency percentages. Other languages/frameworks in older repos are not confirmed résumé skills. |
| The Warden contribution | User confirms AI assistance and personal involvement in idea/requirements, UI/UX decisions, directing AI, code writing/editing, testing/debugging and deployment. Keep as an **AI-assisted personal project**; user delegated the inclusion decision. Project behavior is not functionally tested; a later HTTP check of the listed demo returned 404. |
| Proposed project bullet | “Designed, built, tested, and deployed The Warden, a personal accountability app, using AI-assisted development.” Based on user report; no usage, performance or business-result claims. |
| Instagram content | User asks to include **[@muheebreviews](https://www.instagram.com/muheebreviews/)** and confirms **fragrance reviews** as the content category. Formats, dates, production responsibilities and selected posts remain unconfirmed. |
| Employment / volunteering | Still unanswered; do not infer either employment or its absence from course/project answers. Omit a professional experience section until facts are provided. |

For MIT materials, use **Independent Study / MIT OpenCourseWare**, with completion/progress labels. No MIT enrollment, degree or certificate claim was supplied.

### Instagram content plan

- Add a distinct **Content / Fragrance Reviews** section in the website plan, linking to `@muheebreviews` immediately. This is the creator account supplied for content; the older personal Instagram link is not silently treated as the same account.
- Proposed résumé line: **“Fragrance reviewer — Instagram @muheebreviews. Create and share fragrance reviews.”** Do not add filming/editing responsibilities, audience size, reach, collaborations, income or dates without confirmation.
- Public profile lookup failed in the web tool; exact-handle searches returned no results. No actual posts, captions or media were inspected. This does not establish that the account is private, empty or missing.
- Once selected real post/reel links are supplied or verifiably accessible, present up to three curated entries with factual titles and descriptive links. No invented previews, scraped media, automatic feed or claimed growth metrics. Ordinary links are the default presentation.

## Identity and bio

| Field | Verified source content / treatment |
|---|---|
| Display name | **Muheeb Ur Rehman**, explicitly confirmed by user. Supersedes site's “Muheeb Rehman” and README's “Muheeb Kamran.” |
| Existing headline | “Python Programmer”; tags: Python Developer, Innovator, Problem Solver (`index.html`). These are self-descriptions, not certified qualifications. |
| Existing bio | “Focused on writing deterministic code, optimizing algorithmic logic, and engineering clean software architectures.” |
| README context | Building software-engineering foundations; learning Python, C, web development, data structures & algorithms, and CS fundamentals. Learning in public and building consistently. |
| Proposed factual short bio | “I'm Muheeb Ur Rehman, an ICS graduate building my skills in Python and web development. I study computer science independently through MIT OpenCourseWare and share fragrance reviews on Instagram.” Proposed wording based on user-confirmed education, skills, study and content category. |
| Existing availability | Site says “Available for technical roles.” Reconfirm current availability before publishing it again. |
| Audience | User specifies FAST-NUCES, NED, IBA admissions, internship recruiters, and content followers. These are intended audiences, **not enrollment or affiliations**. |

## Skills and process

- Historical site inventory: **Python, HTML5, CSS3, JavaScript, C, Git**. README also names GitHub and a learning focus on data structures & algorithms / CS fundamentals. Current confirmed résumé skills are only **Python, HTML, CSS, JavaScript**.
- Profile README lists **TypeScript, React, Next.js** as things being learned; The Warden's dependency manifest corroborates their use in that repo. Attribute them to the project's declared stack if relevant; do not convert them into personal proficiency claims.
- Workflow currently described as **Discover → Design → Deliver**: deconstruct problems and data; draft logic and wireframes; implement modular Python, C and frontend code. Claims of testing, DRY quality or architecture excellence are site copy, not audited outcomes.
- No confirmed employment, internships, awards, grades, certificates or university enrollment. Formal ICS education and MIT self-study completion/progress are now confirmed by the user above. MIT materials and SMIT assignments do not establish institutional enrollment or certificates.

## Existing portfolio content and presentation

- Page order: header/contact + menu → name/headline/portrait → skill strip → four contact links → three workflow cards → four Selected Works cards → email footer.
- Four displayed work categories: **Python Programs**, **SMIT Programs**, **MIT Finger Exercises**, **Programming in C**. Code previews are inline illustrative snippets; do not treat them as verified excerpts from the linked repos.
- SMIT card links to its assignment deployment. Python, MIT and C cards all link to the generic GitHub profile, leaving their actual repos undiscoverable directly.
- Portfolio README includes the portfolio itself and all four learning repos. It omits The Warden and the profile README repo.
- Static HTML/CSS/JS; GitHub Pages workflow. Existing palette from CSS: `#f8f9f7` background, `#0e110e` text, `#a3f336` lime; fonts Instrument Serif, Plus Jakarta Sans, JetBrains Mono. This is source inspection, not a rendered visual audit.
- Existing portrait: `images/image.png`. No new personal imagery or fabricated project screenshots. Existing external font/icon dependencies and continuous aura animation are future performance review points; motion has no reduced-motion handling in inspected files.

## Complete public repo comparison

“Present” means represented in the rendered `index.html`; README-only mentions are called out. Recommendations are editorial judgments, not code changes.

| Repo | One-line description from README/tree | Portfolio status | Recommendation |
|---|---|---|---|
| [The-Warden](https://github.com/muheebkamran/The-Warden) | Personal accountability and habit-tracking app; README describes goals, habit matrix, promises, reading and trends. | **Missing** from page and portfolio README. | **Add** as flagship with source link; validate screenshots, contribution story and demo before publishing claims. |
| [Muheeb.Portfolio](https://github.com/muheebkamran/Muheeb.Portfolio) | Current static CS journey / personal portfolio. | **Missing as a project card**; already the site itself and featured in README. | **Skip** a self-referential featured card; source link in footer is enough. |
| [muheebkamran](https://github.com/muheebkamran/muheebkamran) | GitHub profile README introducing learning work and contact links. | **Missing as a project**, profile is already linked. | **Skip** project listing; retain GitHub contact link. |
| [MIT-Finger-Exercises](https://github.com/muheebkamran/MIT-Finger-Exercises) | Python exercises and problem sets from MIT 6.100L materials. | Present category; card targets generic profile. | **Needs cleanup**: direct repo link; reconcile site's “6.0001” snippet with README's 6.100L; remove generated `__pycache__` / `__MACOSX` artifacts before featuring examples. |
| [Programming-in-C-by-Stephen-G.-Kochan-Practices](https://github.com/muheebkamran/Programming-in-C-by-Stephen-G.-Kochan-Practices) | C exercises from Stephen G. Kochan's *Programming in C*. | Present category; card targets generic profile. | **Needs cleanup**: direct link, clearer exercise guide, omit committed `.exe` / temporary runner artifacts from a future polished repo. |
| [Python-Practice-programs](https://github.com/muheebkamran/Python-Practice-programs) | Python scripts including prime, factorial, approximation and bisection exercises; inferred from filenames. | Present category; card targets generic profile. | **Needs cleanup**: add README and runnable examples, descriptive filenames; direct repo link. |
| [SMIT-Assignment](https://github.com/muheebkamran/SMIT-Assignment) | Modern Web Application Development assignments; tree includes food-site, login and other HTML/CSS exercises. | Present with live assignment-index link. | **Add** direct source link alongside existing demo; retain as web coursework, select strongest example after review. |

Missing repos are the first three rows. The original audit recommended only **The Warden** as a new featured project. The user's later instruction adds **all seven** repos to a complete directory with dedicated overview pages; use that requirement for the build while keeping learning work honestly labeled. Cleanup suggestions are recorded only; no other repos were modified.

## Flagship facts and links

- [The Warden README](https://github.com/muheebkamran/The-Warden/blob/main/README.md) calls it a personal accountability operating system, “Keep Your Word.” Features are README-described, not independently validated.
- [Manifest](https://github.com/muheebkamran/The-Warden/blob/main/package.json) declares Next.js, React, TypeScript, Prisma, Tailwind, Three.js and R3F dependencies. Dependency presence does not establish proficiency or how much was personally authored; the interview separately confirms AI-assisted contribution as described above. Source tree includes `src/components/Background3D.tsx`, `LandingPage.tsx`, `HabitsView.tsx`, `MatrixView.tsx`, `PromiseVault.tsx` and chart components.
- Repository homepage metadata: `the-warden-system.vercel.app`; candidate [demo](https://the-warden-system.vercel.app) returned **HTTP 404** in the later navigation audit. Keep its source link; omit a live-demo action until a working URL is supplied/verified.
- The [portfolio](https://muheebkamran.github.io/Muheeb.Portfolio/), its stylesheet, and the [SMIT assignment index](https://muheebkamran.github.io/SMIT-Assignment/) returned **HTTP 200** in the navigation audit. All SMIT HTML/CSS paths also returned 200. HTTP checks do not establish visual correctness, interaction behavior or backend functionality.

## Contact links

| Channel | Verified destination |
|---|---|
| Email | [muheebkamran53@gmail.com](mailto:muheebkamran53@gmail.com) — site uses mixed-case `Gmail.com`; normalized here. |
| GitHub | [github.com/muheebkamran](https://github.com/muheebkamran) |
| LinkedIn | [Muheeb Ur Rehman](https://www.linkedin.com/in/muheeb-ur-rehman-6509023a6/) — supplied by user and already in site. |
| Instagram — content | [@muheebreviews](https://www.instagram.com/muheebreviews/) — user-supplied creator account; use for the new Content / Reviews section. |
| Instagram — legacy personal | [@muh._.kam](https://www.instagram.com/muh._.kam/) — existing site's URL; profile README's label incorrectly says @muheebkamran. New creator link is the priority for content; keeping this extra personal link is optional. |

## Open facts for a later build

Still needed: review formats and selected post links; current availability; any employment/volunteer details if wanted; approved Warden screenshots and checked demo; strongest SMIT example. Education, confirmed skills, independent study status, fragrance-review subject and AI-assisted Warden contribution are recorded above. No verified article/video list, follower counts, testimonials or achievements. Omit unsupported claims while planning proceeds. Reviewable résumé copy and the execution sequence are in [01-resume-content.md](01-resume-content.md).

## Design constraints and technical evidence

- Goal: creative and memorable, fast on mobile; one clear route to work and contact. No site code before winner approval.
- No dedicated installed 3D website skill found in available cloud or executor skills. Use official R3F documentation as technical evidence, not claim an unavailable skill was used.
- [R3F performance guidance](https://github.com/pmndrs/react-three-fiber/blob/master/docs/advanced/scaling-performance.mdx): on-demand rendering avoids constant idle rendering. [Canvas fallback guidance](https://github.com/pmndrs/react-three-fiber/blob/master/docs/API/canvas.mdx): use an equivalent fallback for unsupported WebGL and guard context failures. Queried through Context7.
- All proposals must keep meaningful text and navigation in semantic HTML, respect reduced motion, avoid scroll hijacking, and label performance figures as **targets**, not measurements. Estimates assume one developer and supplied factual copy/assets.
