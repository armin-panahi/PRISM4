# PRISM4

<p align="center">
  <img src="src/assets/brand/prism4-logo.webp" alt="PRISM4 team emblem" width="144" height="144" />
</p>

PRISM4 is a four-person frontend bootcamp capstone: a collaborative team portfolio built with React, strict TypeScript, Vite, and React Router. The application includes a Home page, team directory and member details, project directory and details, a blog and article details, and 404 handling. The shared visual shell supports Persian (RTL), English (LTR), and light and dark themes. Individual feature content may have different translation coverage.

This documentation describes the implementation in [PR #18](https://github.com/armin-panahi/PRISM4/pull/18), based on commit `f6b0a8d72073ebecc590eea67189b79bb91d9ad4`. The PR is under review and is not a statement that these changes have already been merged into `features`.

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

To inspect the implementation in PR #18 before it is merged, use its existing `fix/pr-6-home` branch instead of `features`. Do not commit directly to shared branches.

## Commands

- `npm run dev`: start the Vite development server.
- `npm run typecheck`: check TypeScript.
- `npm run lint`: run ESLint with zero warnings allowed.
- `npm run format`: format files with Prettier.
- `npm run format:check`: check formatting without writing files.
- `npm test`: run Vitest unit and component/integration tests; the separate Node blog test file is excluded.
- `npm run test:blog`: run `scripts/blog.test.mjs` with the Node test runner.
- `npm run validate:blog`: validate article data, including development fixtures.
- `npm run build`: validate blog data, compile TypeScript and create the production build in `dist`.
- `npm run preview`: serve the existing production build locally.
- `npm run check`: run formatting, lint, type checking, Vitest, blog tests and the production build in sequence.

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
- `src/shared/prism-design`: integrated visual components, animation presets, hooks, translation dictionaries, design providers and scoped styles. Some Home card adapters are transitional and are scheduled for consolidation after PR #18.
- `src/shared/styles/tokens.css`: base tokens used by existing feature styles.
- `scripts`: blog validation/tests and production bundle reporting.
- `public/resumes`: real member PDFs only; do not add fabricated resumes.
- `.github/workflows/ci.yml`: quality checks on pushes to and PRs targeting `main` or `features`.

See [startup tasks](docs/STARTUP.md) for historical setup context, [decisions](docs/DECISIONS.md) for implementation choices and [shared contracts](docs/CONTRACTS.md) for architecture and data rules.

## Routes

The existing routes are `/`, `/team`, `/team/:slug`, `/projects`, `/projects/:id`, `/blog` and `/blog/:slug`, with catch-all and unknown-entity handling. The Home contact section is reachable at `/#contact`. No separate Contact route is required.

## Shared layout and appearance

`SiteLayout` wraps the router outlet in `DesignProviders` and renders one shared Header, Footer and mobile navigation. Blog routes add `BlogShell` around the main reading content, not a second application shell. Language and theme preferences use the existing `prism4-lang` and `prism4-theme` local storage keys, with in-memory behavior if storage is unavailable. The default locale is Persian and the default theme is dark.

Home uses the canonical `MemberCard` from `src/shared/components`. Home's project and article cards currently use visual adapters in `src/shared/prism-design/components/cards`; the canonical feature cards remain in place. See the documented follow-up in [decisions](docs/DECISIONS.md).

The contact form provides local validation and an optional submission callback. It is not connected to Formspree or another delivery service. No message is sent when a submission callback is not configured.

## Branch workflow

Create task branches from `features` and target `features` in development PRs. Release PRs go from `features` to `main`. Production deployment uses `main`. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Team responsibilities

Assignments describe ownership, not completed contributions or review approval. Each member must record their actual contribution links. Latin spellings of member names should be confirmed by the members.

- A — Arman Gholamali: Home, design system, layout and theme. Original Home visual implementation: [PR #6](https://github.com/armin-panahi/PRISM4/pull/6).
- B — Armin Panahi (team lead): Team, resumes, routing, 404 and optional print resumes. Home/shared-layout integration and review follow-up: [PR #18](https://github.com/armin-panahi/PRISM4/pull/18).
- C — Sam Ghorbani: Projects, search, filters, Vitest setup and optional command palette.
- D — Amirhossein Feizi: Blog, Docker, CI, deployment and Lighthouse coordination.

## Delivery and verification status

- Live site: not deployed.
- Four resume PDFs and four articles: not added.
- React Router: installed with initial routes, temporary layout and 404 handling.
- Data models, card contracts and base styles: proposed implementation awaiting team review.
- CI: configured; verify the GitHub run after pushing.
- Docker and deployment: Nginx container checks and the GitHub Pages release workflow are tracked in [PR #19](https://github.com/armin-panahi/PRISM4/pull/19). Pages activation and the first release are pending.
- Final deadline: unspecified in the original brief; confirm with the mentor.
  The [CI run for commit `f6b0a8d`](https://github.com/armin-panahi/PRISM4/actions/runs/48011925017) succeeded on 2026-12-08: dependency installation reported zero vulnerabilities, `npm run check` passed, 57 Vitest tests in 11 files and 5 Node blog tests passed, and the production build succeeded. Seven articles were validated, including development fixtures; this is not a count of published production articles.

PR #18 still requires review approval. Sam's [review](https://github.com/armin-panahi/PRISM4/pull/18#pullrequestreview-6236396371) requests documentation updates before merge and assigns test/card consolidation to post-merge follow-up. Complete visual QA, deployment, actual resume PDFs, final production article coverage and final delivery criteria must be verified separately; a passing CI run does not certify them.

The hero slider is a team choice. Dark mode, print resumes, Vitest, command palette, bilingual support, extra articles and Lighthouse scores are bonus work, not substitutes for core requirements.

## Production deployment

GitHub Pages serves the production build from main. A repository admin must set Settings → Pages → Build and deployment → Source to GitHub Actions. The expected project URL is https://armin-panahi.github.io/PRISM4/. The first production release requires the reviewed features-to-main release PR.

CI builds the app with its repository base path, checks compiled assets, and packages dist as a Pages artifact. The container job independently tests Nginx at the domain root. Publishing requires both jobs to pass. Use the CI workflow's manual run on main to redeploy. To roll back, revert the release change on main through review and deploy the resulting commit.

Pages serves 404.html for an unmatched deep link. That file boots the router at the original URL (including its query). Known prerendered pages take precedence. An SPA route can therefore render correctly on direct entry even when Pages returns HTTP 404. After release, verify a direct visit and reload for /team, /projects, and /blog, switch language and theme, and open an unknown route.

### Preview release gate

Before releasing to main, build an integration revision containing the resume generator and static blog renderer. Run validation and TypeScript, generate the four resume PDFs, build Vite with its manifest, then render the static blog from that manifest. Install Chromium from the locked Playwright dependency before the build. The Docker browser and its system libraries live in the Node build stage.

Run the Vercel preview workflow on that revision after the workflow is available on the default branch. Configure VERCEL_TOKEN, VERCEL_ORG_ID, and VERCEL_PROJECT_ID in the preview environment. The workflow builds on Ubuntu and sends prebuilt static output to Vercel. Use a publicly readable preview for the download test. Verify all four downloaded PDFs against the generated bytes before approving release.
Required features include Home, member list, shared resume template, project list and details, blog list and details, 404 handling, responsive layouts, accessibility and shareable URL filters. Each member provides one article of about 250 words and their own resume PDF. The hero slider is a team choice. Dark mode, print resumes, Vitest, command palette, bilingual support, extra articles and Lighthouse scores are bonus work, not substitutes for core requirements. Confirm the final deadline with the mentor.
