# Implementation and validation

The user authorized implementation and GitHub deployment after the fact-confirmation interview. Three specialist agents used the task-specific HTML, CSS and JavaScript skills; the coordinating agent integrated, reviewed and tested the result.

## Implemented

- **10 static pages:** homepage, complete repository directory, seven repository overviews and a printable résumé.
- **7 repository cards** with real names, short descriptions and dedicated local pages.
- **13 SMIT assignment cards**, with entry/subpage links covering all **22 HTML files**.
- Confirmed ICS education, MIT OpenCourseWare independent study, four confirmed skills, AI-assisted Warden contribution and fragrance-review account.
- Original SVG atlas, Warden emblem and unbranded fragrance illustration; system fonts and no client dependencies.
- Repository search/category filters, live counts, empty/reset states, accessible email copy and native résumé printing. Core content and links work without JavaScript.
- Real directories and relative assets support GitHub Pages at `/Muheeb.Portfolio/`, including direct loads of nested routes.

## Checks completed before release

| Check | Result |
|---|---|
| Static structure and local destinations | 10 pages; one H1/main each, unique IDs, valid local destinations/fragments and **166** local links/assets checked. |
| JavaScript syntax | `node --check script.js` passes. |
| Chromium responsive checks | All 10 pages at **320, 390, 768 and 1440px**: 40 page/viewport samples without horizontal overflow. |
| Automated accessibility | **20 axe-core scans** (10 pages at desktop and mobile) with zero reported violations for WCAG 2 A/AA, 2.1 A/AA and 2.2 AA rule tags. Automated results do not establish complete accessibility conformance. |
| Runtime | No page errors or console errors in the integrated browser suite. |
| Interaction | Combined case-insensitive search/category filtering, zero-results/reset, Escape behavior, focus restoration, repo → SMIT page navigation, clipboard success/failure and print action pass. |
| No JavaScript | All ten routes and core links usable; all seven repo cards and 13 assignment cards remain available; enhancement-only controls remain hidden. |
| Reduced motion | Preference respected; smooth scrolling disabled. |
| Résumé | Native print action works; A4 PDF renders as **one page** in the tested Chromium environment. |
| External assignment destinations | All **22** SMIT page links returned HTTP 200 in the release check. |
| Visual review | Inspected desktop/mobile homepage and repository-directory screenshots. |

An initial accessibility pass found visible-link text/accessible-name mismatches. Those were corrected; the final scan found none. The Warden's listed deployment URL returned 404 during research, so its live-demo link is omitted and source remains available. Instagram is a direct profile link, with no invented post cards or audience metrics.

## Local performance sample

Chromium, 390×844 viewport, cold cache, simulated **150ms latency / 1.6Mbps download / 750kbps upload / 4× CPU slowdown**; three samples each of homepage and repository directory, served locally at the production base path.

| Metric | Homepage | Directory |
|---|---:|---:|
| Median largest contentful paint | **740ms** | **640ms** |
| Cumulative layout shift | **0** | **0.080** |

Maximum transfer across samples: **53,919 bytes**, including document/assets and local HTTP headers. JavaScript: **1,649 bytes gzip**. These are local lab samples, not production field measurements or a guarantee for every device/network. INP was not measured.

## Deployment

The existing GitHub Pages workflow validates structure/links and JavaScript syntax before packaging `_site/`. It publishes only public website assets, omitting planning docs, agent skills and validation scripts from the website artifact. The complete source and planning documents remain in the GitHub repository.

Target: **https://muheebkamran.github.io/Muheeb.Portfolio/**. The coordinating agent verifies the successful workflow and actual public page content after pushing to `main`.
