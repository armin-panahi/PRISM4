# PRISM4

<p align="center">
  <img src="src/assets/brand/prism4-logo.webp" alt="PRISM4 team emblem" width="144" height="144" />
</p>

PRISM4 is a four-person frontend bootcamp capstone: a collaborative team portfolio built with React, strict TypeScript, Vite, and React Router. The application includes a Home page, team directory and member details, project directory and details, a blog and article details, and 404 handling. The shared visual shell supports Persian (RTL), English (LTR), and light and dark themes. Individual feature content may have different translation coverage.

This documentation describes the implementation on `fix/home-layout` as of code commit `a00a846` (2026-12-09), based on `features` through `48beea2`. PR #18 and the subsequent Team, Projects and brand integration PRs are in this history. Home refinements on this task branch and the separate CI/CD and blog-reading PRs are not assumed to be merged or deployed.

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

To inspect the current Home refinements, use the existing `fix/home-layout` branch. Do not commit directly to shared branches. Install Chromium with `npx playwright install chromium` before running the production build; see [resume generation](docs/RESUME-PDFS.md).

## Commands

- `npm run dev`: start the Vite development server.
- `npm run typecheck`: check TypeScript.
- `npm run lint`: run ESLint with zero warnings allowed.
- `npm run format`: format files with Prettier.
- `npm run format:check`: check formatting without writing files.
- `npm test`: run Vitest unit and component/integration tests; separate Node blog and resume tests are excluded.
- `npm run test:blog`: run `scripts/blog.test.mjs` with the Node test runner.
- `npm run validate:blog`: validate article data, including development fixtures.
- `npm run test:resumes`: run the Node resume tests.
- `npm run resumes:generate`: regenerate all four member PDFs from production shared data.
- `npm run build`: validate blog data, compile TypeScript, regenerate resumes and create the production build in `dist`.
- `npm run preview`: serve the existing production build locally.
- `npm run check`: run formatting, lint, type checking, Vitest, blog tests, resume tests and the production build in sequence.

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
- `scripts`: blog validation/tests, resume generation/tests and production bundle reporting.
- `public/resumes`: four generated member PDFs; regenerate from canonical data rather than editing the files manually.
- `.github/workflows/ci.yml`: quality checks on pushes to and PRs targeting `main` or `features`.

See [startup tasks](docs/STARTUP.md) for historical setup context, [decisions](docs/DECISIONS.md) for implementation choices and [shared contracts](docs/CONTRACTS.md) for architecture and data rules.

## Routes

The existing routes are `/`, `/team`, `/team/:slug`, `/projects`, `/projects/:id`, `/blog` and `/blog/:slug`, with catch-all and unknown-entity handling. The Home contact section is reachable at `/#contact`. No separate Contact route is required.

## Shared layout and appearance

`SiteLayout` wraps the router outlet in `DesignProviders` and renders one shared Header, Footer and mobile navigation. Blog routes add `BlogShell` around the main reading content, not a second application shell. Language and theme preferences use the existing `prism4-lang` and `prism4-theme` local storage keys, with in-memory behavior if storage is unavailable. The default locale is Persian and the default theme is dark.

Home uses the canonical `MemberCard`, `ProjectCard` and `ArticleCard` from `src/shared/components`. The Projects and Insights carousels each display up to six cards (project data order and newest articles first), with centered navigation and full-list links. Hero counts use the full canonical collections. Shared card typography is consistent across Home and the corresponding directories; Home owns compact spacing and cover sizing.

The Hero uses four dedicated transparent WebP portraits and accessible layered slider controls. Home sections use viewport-aware minimum heights, header-offset scroll snapping and natural overflow for smaller screens. Reduced-motion preferences disable vertical snapping. Both themes use shared design tokens; Team, Projects, Blog and their detail routes share a Hero-style grid and gradient backdrop. Light surfaces, tags and controls have strengthened contrast.

The contact form provides local validation and an optional submission callback. It is not connected to Formspree or another delivery service. No message is sent when a submission callback is not configured.

## Branch workflow

Create task branches from `features` and target `features` in development PRs. Release PRs go from `features` to `main`. Production deployment uses `main`. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Team responsibilities

Assignments describe ownership. The links below identify original and integrated work; they do not imply final review approval. Latin spellings of member names should be confirmed by the members.

- A - Arman Gholamali: Home, design system, layout and theme. Original Figma design, Home section concepts and initial Home implementation: [PR #17](https://github.com/armin-panahi/PRISM4/pull/17) (closed without merging; design used as the basis for integration).
- B - Armin Panahi (team lead): Team, resumes, routing, 404 and optional print resumes. Integrated work: [Team #5](https://github.com/armin-panahi/PRISM4/pull/5), [Resume #7](https://github.com/armin-panahi/PRISM4/pull/7), [404 #11](https://github.com/armin-panahi/PRISM4/pull/11), [Home integration #18](https://github.com/armin-panahi/PRISM4/pull/18), [Team refinements #27](https://github.com/armin-panahi/PRISM4/pull/27) and [brand #30](https://github.com/armin-panahi/PRISM4/pull/30).
- C - Sam Ghorbani: Projects, search, filters, Vitest setup and optional command palette. Integrated work: [filters #13](https://github.com/armin-panahi/PRISM4/pull/13), [Projects integration #26](https://github.com/armin-panahi/PRISM4/pull/26) and [Projects refinements #29](https://github.com/armin-panahi/PRISM4/pull/29). Home completion and shared UI refinements are recorded on `fix/home-layout` (`ba4b952` through `a00a846`), including canonical cards, Hero, responsive layout, scrolling and theme consistency.
- D - Amirhossein Feizi: Blog, Docker, CI, deployment and Lighthouse coordination. Integrated Blog MVP [#3](https://github.com/armin-panahi/PRISM4/pull/3) and UI polish [#12](https://github.com/armin-panahi/PRISM4/pull/12); separate [CI/CD #19](https://github.com/armin-panahi/PRISM4/pull/19) and [reading experience #21](https://github.com/armin-panahi/PRISM4/pull/21) are not integrated into this branch.

### Home design and implementation history

Arman Gholamali established the initial visual direction in Figma, defined the Home sections and submitted the original implementation in [PR #17](https://github.com/armin-panahi/PRISM4/pull/17). To align that work with the existing application architecture, Armin Panahi integrated and refined the design in [PR #18](https://github.com/armin-panahi/PRISM4/pull/18), preserving routing, canonical content, shared layout, accessibility and build quality. Sam Ghorbani continued the implementation on `fix/home-layout`, consolidating reusable cards, refining the Hero, responsive layouts, scroll behavior and visual consistency. The final Home experience is the result of these complementary contributions; the original package assignments do not imply sole authorship of the integrated implementation.

## Delivery and verification status

The [CI run for commit `f6b0a8d`](https://github.com/armin-panahi/PRISM4/actions/runs/48011925017) succeeded on 2026-12-08; this is historical evidence for PR #18, not the current branch. Local verification of the six-card Home preview change on 2026-12-09 passed formatting, lint, type checking, 122 Vitest tests, five blog tests and four resume tests. The production build stopped at resume generation because the local Playwright package was missing. Chrome checks confirmed six cards per Home carousel on desktop and mobile while the full development directories retained ten projects and seven articles. These counts include development-only fixtures.

Four generated PDF files and their download paths are present. Regeneration, final content completeness, full production browser QA, review approval, deployment and Lighthouse measurements must be verified on the integrated revision. The current task checklist is in [STARTUP.md](docs/STARTUP.md).

Reported local production Home Lighthouse baseline (before the navigation transition follow-up): Performance 77 on mobile and 98 on desktop, as measured by Sam. The final integrated production audit remains pending.

Required features include Home, member list, shared resume template, project list and details, blog list and details, 404 handling, responsive layouts, accessibility and shareable URL filters. Each member provides one article of about 250 words and their own resume PDF. The hero slider is a team choice. Dark mode, print resumes, Vitest, command palette, bilingual support, extra articles and Lighthouse scores are bonus work, not substitutes for core requirements. Confirm the final deadline with the mentor.
