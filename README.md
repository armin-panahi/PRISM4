# PRISM4

<p align="center">
  <img src="src/assets/brand/prism4-logo.webp" alt="PRISM4 team emblem" width="144" height="144" />
</p>

<p align="center">
  <strong>Four developers. One shared portfolio.</strong>
</p>

<p align="center">
  <a href="https://armin-panahi.github.io/PRISM4/">Live website</a> ·
  <a href="https://github.com/armin-panahi/PRISM4">Repository</a> ·
  <a href="https://github.com/armin-panahi/PRISM4/pulls?q=is%3Apr">Pull requests</a> ·
  <a href="https://github.com/armin-panahi/PRISM4/actions">CI/CD</a>
</p>

[![CI](https://github.com/armin-panahi/PRISM4/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/armin-panahi/PRISM4/actions/workflows/ci.yml)

PRISM4 is a collaborative team portfolio developed by four members of the MCI Academy Front-end Bootcamp as their final capstone project. It introduces the team, presents individual and collaborative work, provides shareable member resume pages with downloadable PDFs, and publishes technical articles based on the members' learning and development experiences.

Rather than building four isolated portfolios, we use a single application, shared data models, reusable components and a common visual identity. Each team member contributes to features that serve the entire team.

**Production:** [armin-panahi.github.io/PRISM4](https://armin-panahi.github.io/PRISM4/)

**Source code:** [github.com/armin-panahi/PRISM4](https://github.com/armin-panahi/PRISM4)

**Release baseline:** [Initial production release #41](https://github.com/armin-panahi/PRISM4/pull/41), merged on December 10, 2026. The release includes four team members, 32 project records, nine production articles and four generated resume PDFs. Development-only article fixtures are not included in this count.

**Contact integration follow-up:** Real message delivery via Formspree has been implemented and verified locally after the initial release. CI/CD and live production delivery verification for this follow-up are pending.

## Table of contents

- [Features](#features)
- [Team and contributions](#team-and-contributions)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Available commands](#available-commands)
- [Application routes](#application-routes)
- [Architecture and project structure](#architecture-and-project-structure)
- [Content and resume generation](#content-and-resume-generation)
- [Testing and quality assurance](#testing-and-quality-assurance)
- [Deployment](#deployment)
- [Collaboration workflow](#collaboration-workflow)
- [Capstone requirements and status](#capstone-requirements-and-status)
- [Documentation](#documentation)

## Features

- **Home:** team introduction, interactive member hero, featured projects, recent articles, and a functional contact form powered by Formspree.
- **Team directory:** responsive member cards linked to individual resume pages.
- **Member resumes:** one reusable template with biography, skills, experience, education, social links, associated projects and articles, and downloadable PDFs.
- **Project directory:** team and individual work, including bootcamp supermarket projects, with text search, member filters, multiple technology tags, result counts and a reset action. Filter state is represented in the URL so filtered results can be shared and revisited.
- **Project details:** project problem, solution, learning outcomes, technologies, contributors with member links, and repository or live links where available.
- **Technical blog:** article listing, dedicated reading pages, author attribution, related reading and static production HTML for discoverability and direct access.
- **Shared design:** a common navigation shell, footer, visual tokens, responsive cards, Persian RTL and English LTR presentation, and persistent light/dark themes. Translation coverage varies across content records.
- **Error handling:** a dedicated not-found page for unknown routes and missing member, project or article records.
- **Accessibility and performance:** keyboard-aware controls, route-change focus, reduced-motion support, responsive images, lazy loading and route-level code splitting.

## Team and contributions

Responsibilities were divided by feature area rather than by individual resume page. The following table records the original package assignments and concrete work evidenced by the repository's pull requests. Shared work is credited to its respective contributors.

| Member                                                            | Assigned area and contributions                                                                                                                                                                                                                                               | Pull requests                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Arman Gholamali](https://github.com/ArmanGhM) (آرمان غلامعلی)    | **A — Home and UI design.** Original Figma concept, Home section structure, visual direction, initial Home implementation and article source material.                                                                                                                        | [#6](https://github.com/armin-panahi/PRISM4/pull/6), [#17](https://github.com/armin-panahi/PRISM4/pull/17), [#31](https://github.com/armin-panahi/PRISM4/pull/31), [#32](https://github.com/armin-panahi/PRISM4/pull/32), [#36](https://github.com/armin-panahi/PRISM4/pull/36), [#37](https://github.com/armin-panahi/PRISM4/pull/37) (closed without merging); [#28](https://github.com/armin-panahi/PRISM4/pull/28) (open); [#39](https://github.com/armin-panahi/PRISM4/pull/39) (article integration by Amirhossein Feizi). |
| [Armin Panahi](https://github.com/armin-panahi) (آرمین پناهی)     | **B — Team lead, Team, resumes and application foundation.** Shared setup, routing, member cards, reusable resumes and PDF downloads, 404, blog UI improvements, Home integration, bilingual team UI, regression coverage, branding and responsive header/footer refinements. | [#2](https://github.com/armin-panahi/PRISM4/pull/2), [#5](https://github.com/armin-panahi/PRISM4/pull/5), [#7](https://github.com/armin-panahi/PRISM4/pull/7), [#11](https://github.com/armin-panahi/PRISM4/pull/11), [#12](https://github.com/armin-panahi/PRISM4/pull/12), [#18](https://github.com/armin-panahi/PRISM4/pull/18), [#27](https://github.com/armin-panahi/PRISM4/pull/27), [#30](https://github.com/armin-panahi/PRISM4/pull/30), [#35](https://github.com/armin-panahi/PRISM4/pull/35) (merged).                |
| [Sam Ghorbani](https://github.com/Sami-gh05) (سام قربانی)         | **C — Projects, search, filters and testing.** Formatting configuration, project data and cards, URL-backed search and filters, project detail pages, Vitest coverage, responsive refinements, Home completion and shared UI improvements.                                    | [#8](https://github.com/armin-panahi/PRISM4/pull/8), [#10](https://github.com/armin-panahi/PRISM4/pull/10), [#13](https://github.com/armin-panahi/PRISM4/pull/13), [#26](https://github.com/armin-panahi/PRISM4/pull/26), [#29](https://github.com/armin-panahi/PRISM4/pull/29), [#38](https://github.com/armin-panahi/PRISM4/pull/38), [#40](https://github.com/armin-panahi/PRISM4/pull/40) (merged).                                                                                                                          |
| [Amirhossein Feizi](https://github.com/A-H-FEIZI) (امیرحسین فیضی) | **D — Blog, Docker, CI/CD and deployment.** Blog data and pages, related articles, static blog generation, reading experience, automated build and deployment verification, integration of Arman's articles and the production release.                                       | [#3](https://github.com/armin-panahi/PRISM4/pull/3), [#19](https://github.com/armin-panahi/PRISM4/pull/19), [#21](https://github.com/armin-panahi/PRISM4/pull/21), [#39](https://github.com/armin-panahi/PRISM4/pull/39), [#41](https://github.com/armin-panahi/PRISM4/pull/41) (merged); [#4](https://github.com/armin-panahi/PRISM4/pull/4) (closed without merging).                                                                                                                                                          |

### Shared Home implementation

Arman established the initial Figma direction and submitted the original Home implementation in [#17](https://github.com/armin-panahi/PRISM4/pull/17). Armin integrated that design into the existing routing, shared data, providers and feature architecture in [#18](https://github.com/armin-panahi/PRISM4/pull/18). Sam completed subsequent Home and shared UI refinements in [#38](https://github.com/armin-panahi/PRISM4/pull/38). Armin refined the global header and footer in [#35](https://github.com/armin-panahi/PRISM4/pull/35).

The integrated Home experience is a joint contribution. An unmerged PR is evidence of proposed or original work, not a claim that its entire branch shipped. The [complete PR history](https://github.com/armin-panahi/PRISM4/pulls?q=is%3Apr) preserves the review and integration record.

Armin implemented the focused Formspree contact delivery follow-up in commit `9b5e63a` on `feat/contact-formspree-integration`, preserving the existing Home design and package ownership. Local submission and recipient email delivery were verified; peer review and production verification are pending.

### Member profiles and resumes

| Member            | Live profile                                                            | PDF resume                                                                          |
| ----------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Arman Gholamali   | [Profile](https://armin-panahi.github.io/PRISM4/team/arman-gholamali)   | [Download PDF](https://armin-panahi.github.io/PRISM4/resumes/arman-gholamali.pdf)   |
| Armin Panahi      | [Profile](https://armin-panahi.github.io/PRISM4/team/armin-panahi)      | [Download PDF](https://armin-panahi.github.io/PRISM4/resumes/armin-panahi.pdf)      |
| Sam Ghorbani      | [Profile](https://armin-panahi.github.io/PRISM4/team/sam-ghorbani)      | [Download PDF](https://armin-panahi.github.io/PRISM4/resumes/sam-ghorbani.pdf)      |
| Amirhossein Feizi | [Profile](https://armin-panahi.github.io/PRISM4/team/amirhossein-feizi) | [Download PDF](https://armin-panahi.github.io/PRISM4/resumes/amirhossein-feizi.pdf) |

## Technology stack

| Area               | Technologies                                                          |
| ------------------ | --------------------------------------------------------------------- |
| UI                 | React 19, React DOM, semantic HTML                                    |
| Language           | TypeScript 5.9, strict mode                                           |
| Tooling            | Vite 8, Node.js 24, npm and package-lock.json                         |
| Routing            | React Router 8 (Data Mode)                                            |
| Styling            | CSS Modules, CSS custom properties, scoped Tailwind CSS 4             |
| Visual interaction | Motion, Lucide React, responsive image components                     |
| Typography         | Local Vazirmatn font and Geist                                        |
| Contact delivery   | Formspree, Fetch API                                                  |
| Testing            | Vitest, React Testing Library, jsdom, Node.js test runner, Playwright |
| Code quality       | ESLint, TypeScript ESLint, Prettier                                   |
| Build and hosting  | Docker, Nginx, GitHub Actions, GitHub Pages, Vercel release previews  |

Dependency versions are defined in [package.json](package.json) and locked in [package-lock.json](package-lock.json). Use the lockfile rather than installing arbitrary latest versions.

## Getting started

### Prerequisites

- Git
- Node.js 24.x (see [.nvmrc](.nvmrc)) and npm
- A supported Chromium browser for PDF generation and browser verification
- Docker only if running or testing the container build

### Run locally

```sh
git clone https://github.com/armin-panahi/PRISM4.git
cd PRISM4
npm ci
npm run dev
```

Open <http://localhost:5173/> (or the URL printed by Vite). The default branch, `main`, contains the released application. For ongoing development, switch to `features` and create a task branch before editing.

### Build and preview

Install Playwright Chromium once. On Linux CI/build hosts, use `npx playwright install --with-deps chromium` to install system dependencies as well.

```sh
npx playwright install chromium
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open <http://127.0.0.1:4173/>. The production build is generated in `dist/` and includes static blog pages and regenerated resume PDFs.

If Chromium cannot be downloaded, resume generation can use an installed Google Chrome browser or the supported `RESUME_BROWSER_CHANNEL` override (`chrome` or `msedge`). Browser verification still requires a compatible Playwright browser. See [Resume PDFs](docs/RESUME-PDFS.md).

### Contact form configuration

The application does not require a custom backend or mandatory application environment variables for local browsing. The Home contact form uses Formspree for real message delivery, with client-side validation, localized loading and submission feedback, duplicate submission prevention, a 15-second request timeout and honeypot spam protection. Successful submissions clear the fields; failed submissions retain user input.

The default public Formspree endpoint is configured in `src/features/home/config/contact.ts`. The optional build-time variable `VITE_FORMSPREE_ENDPOINT` can override it for isolated testing or custom deployments. See [`.env.example`](.env.example). An empty or absent override uses the default endpoint. Restart Vite after changing local environment variables and rebuild static deployments after changing a build-time override. If messages appear in the wrong form, check for an outdated `.env.local` file or other environment override.

The default endpoint is public, not an API key. Never put account API keys or hosting credentials in frontend code or `VITE_` variables. Use a separate test form when available; actual delivery depends on Formspree configuration and service availability.

For configuration, submission behavior, testing and troubleshooting instructions, see [Contact form integration](docs/CONTACT.md).

## Available commands

| Command                     | Purpose                                                                                            |
| --------------------------- | -------------------------------------------------------------------------------------------------- |
| `npm run dev`               | Start the Vite development server.                                                                 |
| `npm run build`             | Validate blog data, compile TypeScript, regenerate PDFs, build Vite and generate static blog HTML. |
| `npm run preview`           | Serve an existing production build locally.                                                        |
| `npm run typecheck`         | Run TypeScript checks.                                                                             |
| `npm run lint`              | Run ESLint with zero warnings allowed.                                                             |
| `npm run format`            | Format project files with Prettier.                                                                |
| `npm run format:check`      | Check formatting without modifying files.                                                          |
| `npm test`                  | Run Vitest unit, component and integration tests.                                                  |
| `npm run validate:blog`     | Validate article data.                                                                             |
| `npm run test:blog`         | Run the focused Vitest blog suite.                                                                 |
| `npm run test:resumes`      | Run the focused Vitest resume suite.                                                               |
| `npm run resumes:generate`  | Regenerate all four member PDFs.                                                                   |
| `npm run test:blog:browser` | Verify blog behavior against a running production preview.                                         |
| `npm run check`             | Run formatting, lint, type checking, tests, production build and static blog verification.         |

## Application routes

Routes below are relative to the application base path. On GitHub Pages they are prefixed with `/PRISM4/`.

| Route           | Description                                                                |
| --------------- | -------------------------------------------------------------------------- |
| `/`             | Home and team introduction.                                                |
| `/#contact`     | Contact section on the Home page.                                          |
| `/team`         | All team members.                                                          |
| `/team/:slug`   | Reusable member profile and resume.                                        |
| `/projects`     | Searchable and filterable project directory.                               |
| `/projects/:id` | Individual project case study.                                             |
| `/blog`         | Technical article directory.                                               |
| `/blog/:slug`   | Individual article and related reading.                                    |
| `*`             | Not-found page; missing detail records also show the not-found experience. |

For example, [filtered projects](https://armin-panahi.github.io/PRISM4/projects?member=armin-panahi&tag=React) can be shared using URL parameters. The filter implementation uses `q` for text search, `member` for the member ID and repeatable `tag` parameters for technology tags. Multiple selected tags use AND matching. Browser history and reload preserve the URL-backed state.

## Architecture and project structure

The application uses a feature-oriented structure with shared domain data and UI contracts. The router and application shell compose features; reusable presentation components and selectors live in the shared layer.

```text
PRISM4/
├── .github/
│   └── workflows/            # CI, Vercel preview and Pages deployment
├── docker/                   # Nginx server configuration
├── docs/                     # Contracts, decisions and project documentation
├── public/
│   ├── brand/                # Public brand and social preview assets
│   ├── fonts/                # Local font assets
│   └── resumes/              # Four generated PDF resumes
├── scripts/                  # Build, static blog, PDF and verification tooling
├── src/
│   ├── app/                  # Router and application composition
│   ├── assets/               # Images, portraits and brand assets
│   ├── features/
│   │   ├── home/             # Home sections, contact UI and submission service
│   │   ├── team/             # Team directory and resume pages
│   │   ├── projects/         # Projects, filters and case studies
│   │   └── blog/             # Blog and article pages
│   └── shared/
│       ├── components/       # Canonical reusable UI components
│       ├── data/             # Members, projects, articles and selectors
│       ├── layouts/          # Shared application shell and preferences
│       ├── prism-design/     # Design system, hooks, i18n and theme
│       ├── styles/           # Shared styling tokens
│       └── types/            # Domain contracts
├── .env.example
├── AGENTS.md
├── AI-USAGE.md
├── CONTRIBUTING.md
├── Dockerfile
├── README.md
├── package.json
├── package-lock.json
└── vite.config.ts
```

### Key technical decisions

- **Strict typing:** domain types and route-related contracts are defined in TypeScript with strict mode enabled.
- **One shared source of truth:** members, projects and articles use stable IDs and selectors rather than duplicated page-specific records.
- **Reusable components:** Home and feature directories consume canonical `MemberCard`, `ProjectCard` and `ArticleCard` components.
- **Shared shell:** `SiteLayout` owns global navigation, footer, preferences and routing outlet. `BlogShell` provides only the reading surface.
- **URL as filter state:** project search and filtering use query parameters instead of isolated transient state.
- **Language and theme:** `DesignProviders` synchronizes document language, text direction and theme. Preferences persist under `prism4-lang` and `prism4-theme` with an in-memory fallback if storage is unavailable. Persian and dark are the defaults.
- **Progressive enhancement:** route transitions, motion and lazy loading preserve ordinary navigation and respect reduced-motion preferences.
- **Static output:** the Vite application is supplemented by generated blog HTML and PDF assets, without a runtime application server.
- **Contact delivery:** the lazy-loaded `LiveContactForm` connects the existing form UI to a feature-local submission service and endpoint configuration. Formspree handles external submissions and email notifications without a custom application server.

See [Shared contracts](docs/CONTRACTS.md) and [Technical decisions](docs/DECISIONS.md) for implementation details.

## Content and resume generation

Canonical records are maintained in [src/shared/data](src/shared/data). The `Member`, `Project` and `Article` domain contracts live in [src/shared/types/content.ts](src/shared/types/content.ts).

Projects are associated with members through `memberIds`. Articles use `authorId`. Shared selectors resolve these relationships so a member's page and generated resume reflect the relevant records without hard-coded lists.

The production blog contains the following nine entries at the release baseline:

| Article                                                                                                                                         | Author            |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| [Make impossible states unrepresentable](https://armin-panahi.github.io/PRISM4/blog/impossible-states)                                          | Arman Gholamali   |
| [A router that catches typos before runtime](https://armin-panahi.github.io/PRISM4/blog/type-safe-router)                                       | Arman Gholamali   |
| [A table that understands its data types](https://armin-panahi.github.io/PRISM4/blog/generic-data-table)                                        | Arman Gholamali   |
| [Frontend development beyond JavaScript and React](https://armin-panahi.github.io/PRISM4/blog/frontend-development-beyond-javascript-and-react) | Armin Panahi      |
| [Cookies, sessions and tokens explained](https://armin-panahi.github.io/PRISM4/blog/cookies-sessions-and-tokens-explained)                      | Armin Panahi      |
| [Five mistakes that slow programmer growth](https://armin-panahi.github.io/PRISM4/blog/five-mistakes-that-slow-programmer-growth)               | Armin Panahi      |
| [Did the blog get faster, or did the Lighthouse score change?](https://armin-panahi.github.io/PRISM4/blog/reading-lighthouse)                   | Amirhossein Feizi |
| [Why does an article open on click but return 404 on refresh?](https://armin-panahi.github.io/PRISM4/blog/refreshing-article-links)             | Amirhossein Feizi |
| [What should readers see after an article?](https://armin-panahi.github.io/PRISM4/blog/suggesting-related-articles)                             | Amirhossein Feizi |

The article labels above are English descriptions or titles for navigation. Arman's three articles were adapted from his supplied PDFs and integrated by Amirhossein in [#39](https://github.com/armin-panahi/PRISM4/pull/39). The brief requires at least one article by each member; Sam's article is not present in the release baseline. Total quantity alone does not satisfy this authorship requirement.

To regenerate resumes after updating shared content:

```sh
npm run resumes:generate
npm run test:resumes
```

The four files in `public/resumes/` are generated from a single Persian template with local fonts and member portraits. Do not edit the PDFs manually. The production build regenerates them before copying assets to `dist/`. Review the generated output after data changes; PDF metadata may vary between builds. See [Resume PDFs](docs/RESUME-PDFS.md).

## Testing and quality assurance

Before opening or updating a PR, install the required browser and run:

```sh
npm run check
```

This is the same combined quality command used by CI. It checks formatting, lint, TypeScript, Vitest, Node.js blog and resume tests, the production build and static blog output.

For browser verification, build the application, keep the production preview running on port 4173 and execute this in a second terminal:

```sh
npm run test:blog:browser
```

Use the same `PRISM_BASE_PATH` for build, preview and verification.

### Contact integration verification

On December 10, 2026, Armin ran the full local `npm run check` successfully on the contact integration branch after removing an outdated local endpoint override. The results for this follow-up are separate from the initial release CI results below.

| Test suite               | Result         |
| ------------------------ | -------------- |
| Vitest (28 files)        | 163/163 passed |
| Blog tests               | 6/6 passed     |
| Resume tests             | 4/4 passed     |
| Static blog verification | 11/11 passed   |
| Total                    | 184/184 passed |

The Vitest total includes all 24 dedicated Formspree tests (8 configuration, 11 submission service and 5 integration tests); these are not counted again. Formatting, ESLint, TypeScript, PDF generation and the production build also passed. The correct endpoint was found in the generated JavaScript bundle. A real local submission appeared in the Formspree dashboard and reached the configured recipient's email inbox. Production delivery and CI/CD for the follow-up still require verification.

To run the dedicated automated tests without making real submissions:

```sh
npm test -- src/features/home/config/contact.test.ts src/features/home/services/submitContact.test.ts src/features/home/tests/contact-delivery.test.tsx
```

See [Contact form integration](docs/CONTACT.md) for manual acceptance checks and [AI-USAGE.md](AI-USAGE.md) for implementation and verification history.

### Release evidence

The [production CI run #48458032294](https://github.com/armin-panahi/PRISM4/actions/runs/48458032294) completed successfully on `main` at commit `d23b4fb2a9486af686259d8c234591aa1c3c5148` on December 10, 2026.

| CI job                                 | Result |
| -------------------------------------- | ------ |
| Quality checks                         | Passed |
| Docker build and smoke test            | Passed |
| Integrated Vercel preview verification | Passed |
| GitHub Pages production publishing     | Passed |

The successful run includes browser verification, static blog checks, resume download verification, Pages deep-link checks and verification of the deployed application. These results refer to the recorded release commit; the CI badge reflects the current workflow status, which may change after later commits.

### Performance and accessibility

Route-level lazy loading, responsive image handling, WebP assets, shared cards and reduced-motion behavior are part of the implementation. To inspect initial bundle size after building, use:

```sh
node scripts/report-bundle.mjs
```

The report measures initial static JavaScript/CSS dependencies, not runtime network behavior or Lighthouse scores. Historical local Home Lighthouse scores recorded in the previous README were 77 mobile and 98 desktop. They predate the final release and must not be presented as final production results. A fresh Lighthouse audit is required to substantiate the performance bonus.

## Deployment

### GitHub Pages — production

Production is published at <https://armin-panahi.github.io/PRISM4/> from `main` through [CI](.github/workflows/ci.yml). The repository's Pages source must be set to **GitHub Actions**.

The workflow builds using the repository base path `/PRISM4/`, validates the output, prepares a deep-link fallback, packages `dist/`, verifies an integrated Vercel preview, publishes the tested artifact and checks the public site.

GitHub Pages uses `404.html` as a fallback for unmatched SPA paths. A valid client-side route can therefore render correctly on direct entry even when Pages responds with HTTP 404. Generated blog HTML takes precedence where available.

To reproduce a Pages-style build in a POSIX shell such as Git Bash:

```sh
PRISM_BASE_PATH=/PRISM4/ npm run build
node scripts/prepare-pages.mjs /PRISM4/
PRISM_BASE_PATH=/PRISM4/ npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open <http://127.0.0.1:4173/PRISM4/>. Use the same base path when running browser checks.

### Docker — portable production build

The multi-stage [Dockerfile](Dockerfile) installs locked dependencies and Chromium in a Node 24 build stage, then serves the generated output through Nginx on port 8080. Docker runs at the domain root by default.

```sh
docker build -t prism4 .
docker run --rm -p 8080:8080 prism4
```

Open <http://localhost:8080/>. See [Nginx configuration](docker/default.conf) for routing and static asset handling.

### Vercel — release preview

The [preview workflow](.github/workflows/preview.yml) builds and verifies the root-path version, deploys a Vercel preview and checks the deployed output before production publishing. It requires the repository's configured preview environment and hosting credentials. Never commit hosting tokens or other secrets. The canonical production link for this release is GitHub Pages, not a temporary preview URL.

### Contact delivery in deployments

GitHub Pages, Vercel prebuilt previews and Docker use the configured public default Formspree endpoint without requiring new hosting credentials or workflow changes. A custom endpoint override must be available at build time. After publishing the contact integration, submit a clearly labeled test message from the live site and confirm both the dashboard submission and recipient notification. A successful build or HTTP response alone is not proof of email delivery.

## Collaboration workflow

- `main` contains reviewed production releases; `features` is the integration branch.
- Create task branches from an up-to-date `features` branch and open development PRs against `features`.
- Keep PRs focused, document changes and verification, and request review from another member.
- Address review findings and ensure required checks pass before merging.
- Release the integrated application through a reviewed `features` → `main` PR. Do not commit directly to shared branches.

```sh
git switch features
git pull --ff-only origin features
git switch -c docs/example-change
```

Follow [CONTRIBUTING.md](CONTRIBUTING.md), the repository's PR template and [AGENTS.md](AGENTS.md). AI assistance is permitted by the capstone brief and must be honestly documented in [AI-USAGE.md](AI-USAGE.md). Do not share secrets or attribute generated work to a teammate without evidence.

## Capstone requirements and status

The following maps the MCI Academy final capstone brief to the release baseline and the documented contact integration follow-up. Implementation evidence is not a substitute for the mentors' evaluation.

| Required item                                                                            | Evidence / status                                                                                                                                              |
| ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Public repository and live website                                                       | [GitHub](https://github.com/armin-panahi/PRISM4) and [production website](https://armin-panahi.github.io/PRISM4/).                                             |
| Team introduction, setup instructions, live link and member contribution table           | Included in this README.                                                                                                                                       |
| Home, team, individual resumes, projects, project details, blog, article details and 404 | Implemented in the production route tree.                                                                                                                      |
| Shared data and reusable templates                                                       | Shared content contracts, selectors, member page and canonical cards.                                                                                          |
| Shareable project search and filtering                                                   | URL-backed query parameters and regression tests.                                                                                                              |
| Four downloadable resume PDFs                                                            | Generated files and successful deployment verification.                                                                                                        |
| At least four articles, one from each member                                             | Nine production articles; Sam's individual article remains outstanding.                                                                                        |
| Contact method                                                                           | Implemented through Formspree, with 24 dedicated automated tests and verified local message submission and email delivery. Production verification is pending. |
| Dockerfile and green GitHub Actions workflow                                             | Successful [release CI](https://github.com/armin-panahi/PRISM4/actions/runs/48458032294).                                                                      |
| Team PR and peer review workflow                                                         | [Pull request history](https://github.com/armin-panahi/PRISM4/pulls?q=is%3Apr) and contribution table.                                                         |
| AI usage and agent instructions                                                          | [AI-USAGE.md](AI-USAGE.md) and [AGENTS.md](AGENTS.md).                                                                                                         |

### Optional bonus features

| Bonus criterion                            | Evidence / status                                                                                           |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| Vitest tests (5 points)                    | Implemented; included in release CI.                                                                        |
| Persian and English site (3 points)        | Bilingual shell and feature presentation; complete translation coverage should be reviewed.                 |
| Ctrl+K command palette (3 points)          | Not implemented in the inspected release.                                                                   |
| Up to three additional articles (3 points) | Nine production articles exist; author distribution and article suitability remain subject to review.       |
| Persistent dark mode (2 points)            | Implemented with persisted theme preferences.                                                               |
| Clean printable resume (2 points)          | Generated PDF template and print styles exist; the separate browser-print experience has not been verified. |
| Lighthouse Performance ≥ 90 (2 points)     | Final production measurement not verified; historical measurements are not sufficient evidence.             |

No numerical capstone grade is claimed. Final content review, contribution confirmation and mentor evaluation determine acceptance and bonus eligibility.

## Documentation

- [CONTRIBUTING.md](CONTRIBUTING.md) — development standards, PR workflow and verification.
- [AGENTS.md](AGENTS.md) — project rules for coding assistants.
- [AI-USAGE.md](AI-USAGE.md) — disclosure of AI-assisted work.
- [Shared contracts](docs/CONTRACTS.md) — architecture and data rules.
- [Technical decisions](docs/DECISIONS.md) — implementation choices and integration history.
- [Brand identity](docs/BRAND-IDENTITY.md) — emblem, assets and visual identity.
- [Resume PDFs](docs/RESUME-PDFS.md) — generation, browser setup and maintenance.
- [Contact form integration](docs/CONTACT.md) — Formspree configuration, submission behavior, testing and troubleshooting.
- [Startup checklist](docs/STARTUP.md) — historical task and ownership record.
- [Article ideas](docs/ARTICLE-IDEAS.md) — planning material, not published articles.

Historical documents may contain statuses from earlier branches; use the actual release and workflow history for current production evidence.

## Acknowledgments

Developed collaboratively by the PRISM4 team for the MCI Academy Front-end Bootcamp final capstone. We acknowledge the mentors' guidance, peer reviews and the open-source tools used throughout development.

See [testing strategy](docs/TESTING-STRATEGY.md) for the unified Vitest suite, V8 coverage (`npm run test:coverage`), and TDD-inspired workflow.
