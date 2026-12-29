# Muheeb Ur Rehman — Portfolio

A static portfolio for Python, web-development learning, personal projects and fragrance reviews.

**Live site:** https://muheebkamran.github.io/Muheeb.Portfolio/

## Pages

- Homepage with confirmed education, independent study, skills, projects, fragrance reviews and contact links.
- All seven public repositories, each with a dedicated overview page.
- SMIT overview with 13 assignment cards and links covering the existing multi-page exercises.
- Printable résumé at `/resume/`.

The Warden is labeled as an AI-assisted personal project. MIT OpenCourseWare is described as independent study, without implying enrollment or certification. Instagram content links to [@muheebreviews](https://www.instagram.com/muheebreviews/).

## Where to edit

The site uses plain HTML, CSS and JavaScript. Every path inside `public/` maps to the same path under the portfolio URL.

- `public/index.html` holds the homepage and interactive project demos.
- `public/projects/` contains the gallery and one directory per project.
- `public/socials/` and `public/resume/` hold the other standalone pages.
- `public/style.css`, `public/theme.css` and `public/script.js` provide shared styles and behavior.
- `public/images/` and `public/fonts/` contain published assets and font licenses.
- `assets/originals/` holds source artwork excluded from deployment. This repository is public.
- `scripts/` packages and checks the site. Never edit the generated `_site/` directory.

Keep drafts outside `public/`. Add each new page as a directory with an `index.html` and update `public/sitemap.xml`. The build preserves relative links and rejects hidden files and symlinks.

## Validate and package

Requires Python 3.10+ and Node.js for the syntax check; no frontend package installation is required.

```sh
python3 scripts/build_site.py
python3 scripts/check_site.py
node --check _site/script.js
python3 -m http.server 3000 --directory _site
```

For GitHub Pages path testing, serve the parent directory and visit `/Muheeb.Portfolio/`, or mount `_site` under that prefix. All project routes are real directories, so nested pages support direct loading and refreshes.

## Deployment

A push to `main` runs the GitHub Pages workflow. It packages `public/` into `_site/`, then checks the packaged routes, links, document structure and JavaScript syntax. Planning documents, agent skills and scripts are not included in the deployed website.

## Planning and specialist skills

- [Source of truth](docs/00-source-of-truth.md)
- [Confirmed résumé content](docs/01-resume-content.md)
- [Repository and assignment-page map](docs/02-repository-pages.md)
- [Five-agent design debate](docs/design/debate.md)
- [Winning design](docs/design/winner.md)
- [Shared implementation contract](docs/03-build-contract.md)
- Task-specific [HTML](.agents/skills/portfolio-html/SKILL.md), [CSS](.agents/skills/portfolio-css/SKILL.md) and [JavaScript](.agents/skills/portfolio-javascript/SKILL.md) skills.
