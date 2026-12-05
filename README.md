# Muheeb Ur Rehman — Portfolio

A static portfolio for Python, web-development learning, personal projects and fragrance reviews.

**Live site:** https://muheebkamran.github.io/Muheeb.Portfolio/

## Pages

- Homepage with confirmed education, independent study, skills, projects, fragrance reviews and contact links.
- All seven public repositories, each with a dedicated overview page.
- SMIT overview with 13 assignment cards and links covering the existing multi-page exercises.
- Printable résumé at `/resume/`.

The Warden is labeled as an AI-assisted personal project. MIT OpenCourseWare is described as independent study, without implying enrollment or certification. Instagram content links to [@muheebreviews](https://www.instagram.com/muheebreviews/).

## Stack

Semantic HTML, responsive CSS and dependency-free browser JavaScript. The visual system alternates charcoal and warm-white sections, with numbered navigation, strong typography and a small orange accent. The reference site's Sofia Sans Extra Condensed, Manrope and Geist Mono font families are hosted locally under their Open Font Licenses. Repository search, filters, email copying and résumé printing enhance normal links; the core site works without JavaScript.

## Validate and package

Requires Python 3.10+ and Node.js for the syntax check; no frontend package installation is required.

```sh
python3 scripts/check_site.py
node --check script.js
python3 scripts/build_site.py
python3 -m http.server 3000 --directory _site
```

For GitHub Pages path testing, serve the parent directory and visit `/Muheeb.Portfolio/`, or mount `_site` under that prefix. All project routes are real directories, so nested pages support direct loading and refreshes.

## Deployment

A push to `main` runs the GitHub Pages workflow. It validates local destinations and document structure, checks JavaScript syntax, then packages only public website files into `_site/`. Planning documents, agent skills and scripts are not included in the deployed website.

## Planning and specialist skills

- [Source of truth](docs/00-source-of-truth.md)
- [Confirmed résumé content](docs/01-resume-content.md)
- [Repository and assignment-page map](docs/02-repository-pages.md)
- [Five-agent design debate](docs/design/debate.md)
- [Winning design](docs/design/winner.md)
- [Shared implementation contract](docs/03-build-contract.md)
- Task-specific [HTML](.agents/skills/portfolio-html/SKILL.md), [CSS](.agents/skills/portfolio-css/SKILL.md) and [JavaScript](.agents/skills/portfolio-javascript/SKILL.md) skills.
