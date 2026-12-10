# PRISM4

<p align="center">
  <img src="src/assets/brand/prism4-logo.webp" alt="PRISM4 team emblem" width="144" height="144" />
</p>

PRISM4 is a four-person frontend bootcamp capstone: a collaborative team portfolio built with React, strict TypeScript, Vite, and React Router. The application includes a Home page, team directory and member details, project directory and details, a blog and article details, and 404 handling. The shared visual shell supports Persian (RTL), English (LTR), and light and dark themes. The shared typed localization dictionaries provide bilingual UI and localized member, project and article content; published PDF resumes retain their authored language, and articles fall back to their original content when a translation is unavailable.

This documentation describes the integrated PRISM4 application, its Home and shared UI refinements, and its production build and deployment workflow.

## Brand identity

The shared application shell uses the team-provided four-point interlocking emblem and the PRISM4 wordmark. See [Brand identity](docs/BRAND-IDENTITY.md) for asset locations, color references, accessibility guidance, and social-preview deployment requirements.

## Getting started

Install Node.js 24 and npm. The supported Node major version is recorded in `.nvmrc`; use the committed lockfile with `npm ci`.

```sh
git clone https://github.com/armin-panahi/PRISM4.git
cd PRISM4
git switch features
npm ci
npm run dev
```

Do not commit directly to shared branches. Install Chromium before running the production build; see [resume generation](docs/RESUME-PDFS.md).

## Commands

- `npm run dev`: start the Vite development server.
- `npm run typecheck`: check TypeScript.
- `npm run lint`: run ESLint with zero warnings allowed.
- `npm run format`: format files with Prettier.
- `npm run format:check`: check formatting without writing files.
- `npm test`: run all Vitest unit, component and integration tests, including Blog and Resume suites.
- `npm run test:blog`: run the focused Vitest Blog suite.
- `npm run validate:blog`: validate article data, including development fixtures.
- `npm run test:resumes`: run the focused Vitest Resume suite.
- `npm run test:coverage`: run Vitest with V8 coverage and HTML reporting.
- See the [testing strategy](docs/TESTING-STRATEGY.md) for the TDD-inspired workflow and testing rationale.
- `npm run resumes:generate`: regenerate all four member PDFs from production shared data.
- `npm run build`: validate blog data, compile TypeScript, regenerate member resume PDFs, build the Vite application and generate static blog HTML using the production manifest.
- `npm run preview`: serve the existing production build locally.
- `npm run test:blog:browser`: run Playwright browser verification against the production preview.
- `npm run check`: run formatting, lint, type checking, all Vitest suites, the production build and static blog verification in sequence.

### Browser verification

Install Chromium using the locked Playwright dependency:

```sh
npx playwright install --with-deps chromium
```

Build the application and start the production preview:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

In a separate terminal, run:

```sh
npm run test:blog:browser
```

Use the same `PRISM_BASE_PATH` for the build, preview server and browser verification. The default base path is `/`; GitHub Pages uses `/PRISM4/`.

CI runs browser verification at the GitHub Pages base path, while the Vercel release preview workflow verifies the root build.

### Production bundle report

From the repository root, build before generating a report:

```sh
npm run build
node scripts/report-bundle.mjs
```

The report reads `dist/.vite/manifest.json` and traverses entry chunks and their static imports. It reports initial static JavaScript and CSS, in raw and gzip-compressed decimal kB. It excludes dynamic imports, images, fonts and actual network/cache effects. Do not equate the largest individual chunk with the total initial download or use this report as a substitute for browser performance measurements. See [Contributing](CONTRIBUTING.md) for the full verification workflow.

## Structure and ownership

- `src/app`: application composition and routing; package B. The production route tree is in `src/app/router/routes.tsx`.
- `src/features/home`: Home, team identity, slider, section previews and contact form; package A.
- `src/features/team`: team directory, member details and resumes; package B.
- `src/features/projects`: projects, search and URL-backed filters; package C.
- `src/features/blog`: blog listing and article details; package D.
- `src/shared/data` and `src/shared/types`: canonical records, selectors and domain types.
- `src/shared/components`: canonical reusable cards and shared components.
- `src/shared/layouts`: `SiteLayout`, `BlogShell`, language context and preference helpers. `SiteLayout` owns the shared page shell; `BlogShell` only provides the blog reading surface.
- `src/shared/prism-design`: integrated visual components, animation presets, hooks, translation dictionaries, design providers and scoped styles. Home uses the canonical shared cards; the former duplicate card adapters have been removed.
- `src/shared/styles/tokens.css`: base tokens used by existing feature styles.
- `scripts`: blog validation and tests, static generation, resume generation and tests, deployment verification, browser tests and production bundle reporting.
- `public/resumes`: four generated member PDFs. Regenerate from canonical data rather than editing the files manually. Do not add fabricated resumes.
- `.github/workflows/ci.yml`: quality checks, Docker verification and production deployment.
- `.github/workflows/preview.yml`: Vercel release preview and deployment verification.

See [startup tasks](docs/STARTUP.md) for historical setup context, [decisions](docs/DECISIONS.md) for implementation choices and [shared contracts](docs/CONTRACTS.md) for architecture and data rules.

## Routes

The existing routes are `/`, `/team`, `/team/:slug`, `/projects`, `/projects/:id`, `/blog` and `/blog/:slug`, with catch-all and unknown-entity handling. The Home contact section is reachable at `/#contact`. No separate Contact route is required.

## Shared layout and appearance

`SiteLayout` wraps the router outlet in `DesignProviders` and renders one shared Header, Footer and mobile navigation. Blog routes add `BlogShell` around the main reading content, not a second application shell. Language and theme preferences use the existing `prism4-lang` and `prism4-theme` local storage keys, with in-memory behavior if storage is unavailable. The default locale is Persian and the default theme is dark.

Home uses the canonical `MemberCard`, `ProjectCard` and `ArticleCard` from `src/shared/components`. The Projects and Insights carousels each display up to six cards (project data order and newest articles first), with centered navigation and full-list links. Hero counts use the full canonical collections. Shared card typography is consistent across Home and the corresponding directories; Home owns compact spacing and cover sizing.

The Hero uses four dedicated transparent WebP portraits and accessible layered slider controls. Home sections use viewport-aware minimum heights, header-offset scroll snapping and natural overflow for smaller screens. Reduced-motion preferences disable vertical snapping.

Both themes use shared design tokens; Team, Projects, Blog and their detail routes share a Hero-style grid and gradient backdrop. Light surfaces, tags and controls have strengthened contrast.

Eligible internal navigation uses `RouteLink` and React Router's View Transition support to provide smooth cross-page transitions. Hash links, query-only changes, reduced-motion preferences and unsupported browsers retain ordinary navigation behavior.

Project cards use alternating title-word accents with Persian half-space awareness and a subtle title hover animation. Article titles retain their original single-color presentation.

The contact form provides local validation and an optional submission callback. It is not connected to Formspree or another delivery service in this revision. No message is sent when a submission callback is not configured.

## Branch workflow

Create task branches from `features` and target `features` in development PRs. Release PRs go from `features` to `main`. Production deployment uses `main`. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Team responsibilities

Assignments describe ownership. The links below identify original and integrated work; they do not imply final review approval. Latin spellings of member names should be confirmed by the members.

- A - Arman Gholamali: Home, design system, layout and theme. Original Figma design, Home section concepts and initial Home implementation: [PR #17](https://github.com/armin-panahi/PRISM4/pull/17) (closed without merging; design used as the basis for integration).
- B - Armin Panahi (team lead): Team, resumes, routing, 404 and optional print resumes. Integrated work: [Team #5](https://github.com/armin-panahi/PRISM4/pull/5), [Resume #7](https://github.com/armin-panahi/PRISM4/pull/7), [404 #11](https://github.com/armin-panahi/PRISM4/pull/11), [Home integration #18](https://github.com/armin-panahi/PRISM4/pull/18), [Team refinements #27](https://github.com/armin-panahi/PRISM4/pull/27) and [brand #30](https://github.com/armin-panahi/PRISM4/pull/30). Further Header and Footer refinements are being developed in [PR #35](https://github.com/armin-panahi/PRISM4/pull/35).
- C - Sam Ghorbani: Projects, search, filters, Vitest setup and optional command palette. Integrated work: [filters #13](https://github.com/armin-panahi/PRISM4/pull/13), [Projects integration #26](https://github.com/armin-panahi/PRISM4/pull/26) and [Projects refinements #29](https://github.com/armin-panahi/PRISM4/pull/29). Home completion and shared UI refinements are recorded in [PR #38](https://github.com/armin-panahi/PRISM4/pull/38), including canonical cards, Hero, responsive layout, scrolling, navigation transitions and theme consistency.
- D - Amirhossein Feizi: Blog, Docker, CI, deployment and Lighthouse coordination. Integrated work: [Blog MVP #3](https://github.com/armin-panahi/PRISM4/pull/3), [UI polish #12](https://github.com/armin-panahi/PRISM4/pull/12), [CI/CD #19](https://github.com/armin-panahi/PRISM4/pull/19) and [reading experience #21](https://github.com/armin-panahi/PRISM4/pull/21).

### Home design and implementation history

Arman Gholamali established the initial visual direction in Figma, defined the Home sections and submitted the original implementation in PR #17.

To align that work with the existing application architecture, Armin Panahi integrated and refined the design in PR #18, preserving routing, canonical content, shared layout, accessibility and build quality.

Sam Ghorbani continued the implementation on the branch originally named `fix/home-layout`, subsequently renamed to `feat/home-and-shared-ui-refinement`, consolidating reusable cards, refining the Hero, responsive layouts, scroll behavior, route transitions and visual consistency.

Changes outside Sam's primary package were coordinated with the respective package owners and focused on final styling and UI refinement.

The final Home experience is the result of these complementary contributions; the original package assignments do not imply sole authorship of the integrated implementation.

## Delivery and verification status

- Resume generation is mandatory in the production build. All four generated PDFs have been verified.
- PR #21 has been merged into `features`, including static article generation and browser verification.
- PR #19 has been merged into `features`, providing the unified production build pipeline, Docker verification and release workflows.
- The production build preserves Vite configuration and manifest generation. Resume and static blog generation are mandatory.
- The [CI run for PR #19](https://github.com/armin-panahi/PRISM4/actions/runs/48388356029) passed Quality checks, Docker build and smoke tests, static blog verification and resume download verification.
- Local verification of the Home refinement commit `33fbe90` passed 137 Vitest tests, five blog tests, four resume tests and the production build, for a total of 146 automated tests before integration with the updated CI/CD pipeline.
- PR #19 reported successful integrated browser verification at both `/` and `/PRISM4/`.
- Automated Vercel release preview verification remains pending.
- GitHub Pages production deployment and published artifact verification remain pending.
- Final integrated quality checks, content completeness, visual QA and teammate approval remain required.

### Lighthouse baseline

Reported local production Home Lighthouse performance measurements before the final navigation and visual refinements:

| Device  | Performance |
| ------- | ----------: |
| Mobile  |          77 |
| Desktop |          98 |

These are historical measurements, not certification of the final integrated release. A new production audit remains pending.

See [STARTUP.md](docs/STARTUP.md) for the project task checklist.

## Production deployment

GitHub Pages serves the production build from `main`. A repository admin must set Settings → Pages → Build and deployment → Source to GitHub Actions.

The expected project URL is https://armin-panahi.github.io/PRISM4/. The first production release requires the reviewed `features`-to-`main` release PR.

CI builds the app with its repository base path, checks compiled assets, and packages `dist` as a Pages artifact. The container job independently tests Nginx at the domain root.

Production publishing requires successful quality checks, Docker verification, and Vercel preview verification. Use the CI workflow's manual run on `main` to redeploy. To roll back, revert the release change on `main` through review and deploy the resulting commit.

Pages serves `404.html` for an unmatched deep link. That file boots the router at the original URL (including its query). Known prerendered pages take precedence. An SPA route can therefore render correctly on direct entry even when Pages returns HTTP 404.

After release, verify direct navigation and reloads for Home, Team, Projects, Blog and detail routes, language and theme switching, resume downloads and unknown-route handling.

### Preview release gate

Before releasing to `main`, build an integration revision containing the resume generator and static blog renderer.

The production build runs blog validation and TypeScript compilation, generates the four resume PDFs, builds Vite with its manifest, then renders the static blog from that manifest.

Install Chromium from the locked Playwright dependency before the build. The Docker browser and its system libraries live in the Node build stage.

The Vercel preview workflow runs automatically for eligible release pull requests from `features` to `main` and before production publishing on `main`.

Configure `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` in the `preview` environment. The workflow builds on Ubuntu, deploys prebuilt static output to Vercel, and verifies resume downloads, browser navigation and generated static blog pages.

The Vercel release-preview and GitHub Pages deployment jobs are intentionally skipped for ordinary development PRs targeting `features`.

The GitHub Pages deployment job additionally downloads and inspects the published Pages artifact, verifies all four resume downloads, checks deployed static blog pages and runs the browser-based deployment verification script.

These production checks must pass before delivery can be considered complete.

## Project requirements

Required features include Home, member list, shared resume template, project list and details, blog list and details, 404 handling, responsive layouts, accessibility and shareable URL filters.

Each member provides one article of about 250 words and their own resume PDF.

The hero slider is a team choice. Dark mode, print resumes, Vitest, command palette, bilingual support, extra articles and Lighthouse scores are bonus work, not substitutes for core requirements.

Confirm the final deadline with the mentor.
