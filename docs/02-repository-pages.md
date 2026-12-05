# Repository directory and dedicated pages

**Implementation status:** the later user instruction authorized the build and deployment. The directory, seven overview pages and 13 SMIT assignment cards are now implemented; see [validation](04-build-validation.md). The inventory and planning/audit provenance below record how those routes and descriptions were chosen.

## Confirmed navigation

User requests a card for every public repository and a dedicated page for HTML/CSS repositories. User explicitly confirmed **repo page → assignment cards → live webpage** for collections such as SMIT.

Proposed consistent implementation: **all seven repo cards open their own overview page**. SMIT has a second-level grid of assignment cards; non-web learning repos provide their purpose and source links. This supersedes the original recommendation to omit portfolio/profile cards from the directory. The homepage can retain a curated selection, with **All repositories** leading to the complete directory.

```text
Homepage / Work
└── All repositories: /Muheeb.Portfolio/projects/
    ├── SMIT-Assignment → dedicated repo page
    │   └── 13 assignment cards → each existing live assignment URL
    │       └── Multi-page examples retain their own page navigation
    ├── Muheeb.Portfolio → dedicated repo page → portfolio / source
    ├── The-Warden → dedicated repo page → source; demo when working
    ├── MIT-Finger-Exercises → dedicated repo page → source
    ├── Python-Practice-programs → dedicated repo page → source
    ├── C programming practice → dedicated repo page → source
    └── muheebkamran → dedicated repo page → profile README
```

Use real static `projects/index.html` and `projects/<slug>/index.html` files so nested URLs and refreshes work on GitHub Pages. Preserve the `/Muheeb.Portfolio/` base path. These are planned routes; they have not been created or deployed.

## Complete repo-card inventory

All card titles retain the actual repo name. Slugs are proposed portfolio paths relative to `/Muheeb.Portfolio/`.

| Repository / card title | Short description | Relevant web content | Planned overview route |
|---|---|---|---|
| [SMIT-Assignment](https://github.com/muheebkamran/SMIT-Assignment) | HTML/CSS web assignments, including forms, layouts and multi-page sample sites. | 22 HTML files / 4 CSS files; 13 assignment groups | `projects/smit-assignment/` |
| [Muheeb.Portfolio](https://github.com/muheebkamran/Muheeb.Portfolio) | Your personal portfolio and computer-science learning journey. | 1 HTML file / 1 CSS file | `projects/muheeb-portfolio/` |
| [The-Warden](https://github.com/muheebkamran/The-Warden) | AI-assisted personal accountability and habit-tracking app. | React/Next.js app with CSS; no standalone HTML app entry | `projects/the-warden/` |
| [MIT-Finger-Exercises](https://github.com/muheebkamran/MIT-Finger-Exercises) | Python exercises and problem sets from MIT OpenCourseWare 6.100L materials. | No HTML or CSS | `projects/mit-finger-exercises/` |
| [Python-Practice-programs](https://github.com/muheebkamran/Python-Practice-programs) | Python programming practice and problem-solving exercises. | No HTML or CSS | `projects/python-practice-programs/` |
| [Programming-in-C-by-Stephen-G.-Kochan-Practices](https://github.com/muheebkamran/Programming-in-C-by-Stephen-G.-Kochan-Practices) | C exercises based on Stephen G. Kochan’s Programming in C. | No HTML or CSS | `projects/c-programming-practice/` |
| [muheebkamran](https://github.com/muheebkamran/muheebkamran) | Your GitHub profile README with projects, learning context and contact links. | No HTML or CSS | `projects/github-profile/` |

**Classification:** both standalone HTML and CSS appear in SMIT and the portfolio. The Warden is also a web project and gets its own page; its HTML verification file and vendored skill-tool HTML are not user-facing app demos. Do not create project cards for tool examples, dependency files, CSS stylesheets or verification files.

## SMIT assignment cards

Read all 22 HTML source files from the current repo snapshot. Titles below are editorial labels grounded in page titles/headings and content, rather than the index's sometimes generic descriptions. All 13 entry URLs returned **HTTP 200** in this audit; this verifies availability, not rendering, form submission or backend functionality.

| Assignment | Card title | One-line description | Open live page |
|---|---|---|---|
| 01 | Formal Letter | HTML document structure and text formatting for a sample formal letter. | [Launch](https://muheebkamran.github.io/SMIT-Assignment/Firstassignment/firstassignment.html) |
| 02 | Lists & Courses | Two exercises covering nested lists and grouped course lists. | [Launch](https://muheebkamran.github.io/SMIT-Assignment/Secondassignment/index.html) |
| 03 | Apex Fitness Gym | Multi-page gym practice site with home, about, services and contact pages. | [Launch](https://muheebkamran.github.io/SMIT-Assignment/Thirdassignmnet.html/index.html) |
| 04 | Weather Station | Weather data table showing temperature, humidity and conditions. | [Launch](https://muheebkamran.github.io/SMIT-Assignment/Fourthassignment/fourthassignment.html) |
| 05 | Registration Form | Registration-form layout with text fields, choices and other inputs. | [Launch](https://muheebkamran.github.io/SMIT-Assignment/Fifthassignment/assingmnet.html) |
| 06 | Flame & Feast | Multi-page restaurant practice site with menu, about and contact pages. | [Launch](https://muheebkamran.github.io/SMIT-Assignment/Sixthassignment/Foodwebwite/index.html) |
| 07 | Social Cards | Twitter, Instagram and YouTube-themed card layouts. | [Launch](https://muheebkamran.github.io/SMIT-Assignment/seventh_assignment/index.html) |
| 08 | Responsive Navigation | Desktop/mobile navigation layout examples using HTML and CSS. | [Launch](https://muheebkamran.github.io/SMIT-Assignment/Eighthassignment/index.html) |
| 09 | Sign-in Page | Styled sign-in form and companion welcome panel; visual UI exercise. | [Launch](https://muheebkamran.github.io/SMIT-Assignment/Ninth_assignment/CSSLoginPage.html) |
| 10 | YouTube-style Interface | Video-platform layout with sidebar, category chips and video cards. | [Launch](https://muheebkamran.github.io/SMIT-Assignment/tenth/assignment.html) |
| 11 | Buildream Construction | Construction-themed landing page with services and project sections. | [Launch](https://muheebkamran.github.io/SMIT-Assignment/eleventhassigmnet/index.html) |
| 12 | Industry | Industrial-services landing page with market sectors and a quote section. | [Launch](https://muheebkamran.github.io/SMIT-Assignment/12_assignment/assignment.html) |
| 13 | Construction / Build Your Dream | Construction-themed landing page with feature, service and project sections. | [Launch](https://muheebkamran.github.io/SMIT-Assignment/13TH_ASSIGNMENT/index.html) |

### Multi-page assignment coverage

These pages are parts of their parent assignments, not extra repositories:

- **Second assignment:** existing assignment index opens [Nested Lists](https://muheebkamran.github.io/SMIT-Assignment/Secondassignment/secondassignment.html) and [Course Lists](https://muheebkamran.github.io/SMIT-Assignment/Secondassignment/secondassignment_2.html). The repo overview can also expose these as two descriptive sublinks on that assignment's card.
- **Third / Apex Fitness:** [Home](https://muheebkamran.github.io/SMIT-Assignment/Thirdassignmnet.html/index.html), [About](https://muheebkamran.github.io/SMIT-Assignment/Thirdassignmnet.html/about.html), [Services](https://muheebkamran.github.io/SMIT-Assignment/Thirdassignmnet.html/services.html), [Contact](https://muheebkamran.github.io/SMIT-Assignment/Thirdassignmnet.html/contact.html).
- **Sixth / Flame & Feast:** [Home](https://muheebkamran.github.io/SMIT-Assignment/Sixthassignment/Foodwebwite/index.html), [Menu](https://muheebkamran.github.io/SMIT-Assignment/Sixthassignment/Foodwebwite/menu.html), [About](https://muheebkamran.github.io/SMIT-Assignment/Sixthassignment/Foodwebwite/about.html), [Contact](https://muheebkamran.github.io/SMIT-Assignment/Sixthassignment/Foodwebwite/contact.html).
- The [existing SMIT root index](https://muheebkamran.github.io/SMIT-Assignment/index.html) stays available as a collection-level live link. Thirteen assignment groups plus their internal pages account for all **22 HTML files**. All **4 CSS URLs** also returned HTTP 200.

Preserve source paths exactly, including case, underscores and existing spellings such as `Thirdassignmnet.html`, `assingmnet.html`, `Foodwebwite` and `eleventhassigmnet`. Fictional sample-site names, contact details, dates and marketing copy must not become facts about Muheeb or real clients.

## Card and page behavior

- **Directory card:** repo name, one-sentence purpose, honest type label (personal project / learning collection / portfolio / profile), and an explicit **Explore repository** link to its local overview page.
- **Repo overview:** title, brief purpose, breadcrumbs, GitHub source link and relevant content cards. Back links go to the complete directory. The portfolio overview labels its live link **Open portfolio** to make the return to the homepage clear.
- **SMIT overview:** 13 assignment cards, each with number, descriptive title, one sentence, **Open live page** and optional direct source link. Names and descriptions are visible without hover. Native links open normal pages; no modal, mandatory iframe or embedded GitHub source view.
- **The Warden:** repository metadata's demo URL, `https://the-warden-system.vercel.app`, returned **HTTP 404**. Omit the live-demo action until a working URL is supplied/verified; retain source and the AI-assisted project description. Do not attempt to serve TSX files as static webpages.
- **Python/C/profile repos:** source/README access, with no invented browser demo. Any future browser execution would be separate work.
- **Mobile/accessibility:** one-column cards on small screens, wrapping repo names, visible focus, descriptive anchors and ordinary back navigation. Everything useful works without JavaScript. Start with titles/descriptions; only add real approved screenshots.

## Build and verification impact

After design/content approval: create one directory plus seven overview pages, reuse the Learning Atlas visual system and link to the existing assignment deployments. No modifications to the other repositories are required. This expands the original single-page plan; allow approximately **1–2 additional developer days**, subject to approved assets and copy.

Check that all seven repo cards reach the intended local pages; all 13 assignment cards reach their exact live URLs; internal multi-page links remain available; direct-load/refresh and back navigation work at the GitHub Pages base path; focus, mobile wrapping and no-JS navigation work. Repeat live-link checks before release because external deployments can change.

## Audit provenance

Refreshed GitHub public search returned the same seven public repos, including forks in the search scope; all seven recursive trees reported `truncated: false`. GitHub tree reads and source files supplied the inventory, not filename guesses alone. Relevant snapshots:

- [SMIT-Assignment tree](https://api.github.com/repos/muheebkamran/SMIT-Assignment/git/trees/8ac75c47ab9eb5114f3c9a895c4200f9f6d9ef1d?recursive=1): `8ac75c47ab9eb5114f3c9a895c4200f9f6d9ef1d`.
- [Muheeb.Portfolio tree](https://api.github.com/repos/muheebkamran/Muheeb.Portfolio/git/trees/0e97eb8e6198b13b7ad3e3c7f73aacb944e59b57?recursive=1): `0e97eb8e6198b13b7ad3e3c7f73aacb944e59b57`.
- [The-Warden tree](https://api.github.com/repos/muheebkamran/The-Warden/git/trees/673e0a9edd445110cabe0b2def389ea788520f85?recursive=1): `673e0a9edd445110cabe0b2def389ea788520f85`.
- [MIT-Finger-Exercises tree](https://api.github.com/repos/muheebkamran/MIT-Finger-Exercises/git/trees/e3b85a9cbe8c93d46d7f1adf9e16a7604ba69964?recursive=1): `e3b85a9cbe8c93d46d7f1adf9e16a7604ba69964`.
- [Python-Practice-programs tree](https://api.github.com/repos/muheebkamran/Python-Practice-programs/git/trees/c762ed69e53115539249972d7e22e1975db5ae8d?recursive=1): `c762ed69e53115539249972d7e22e1975db5ae8d`.
- [Programming-in-C-by-Stephen-G.-Kochan-Practices tree](https://api.github.com/repos/muheebkamran/Programming-in-C-by-Stephen-G.-Kochan-Practices/git/trees/1d18e99df8bb64a86a820fca9857570a8b6efaef?recursive=1): `1d18e99df8bb64a86a820fca9857570a8b6efaef`.
- [muheebkamran tree](https://api.github.com/repos/muheebkamran/muheebkamran/git/trees/fa8b673867aa196bf84636d147121d50159cf9f4?recursive=1): `fa8b673867aa196bf84636d147121d50159cf9f4`.

HTTP GET checks: SMIT 22 HTML + 4 CSS, portfolio homepage + stylesheet all returned **200**; Warden's listed demo returned **404**. No browser rendering audit was performed. Only Markdown planning documents changed during this task.

