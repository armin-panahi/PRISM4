# AI usage report

This file records actual AI usage. Each member completes their own entries.

## Template for future entries

- Member and date:
- Tool:
- Task or affected files:
- Suggestions accepted or modified:
- Verification method and result:
- PR link:

## Blog package — 2026-11-28 and 2026-11-29

- Codex helped implement the blog list, shared article cards, article detail route and suggested reading, and draft the first technical article. Checks included component rendering with temporary data, linting, TypeScript and production builds.

## Blog layout and code examples — 2026-11-29

- Codex helped style the responsive blog list, article cards and reading view using shared tokens, and added an optional plain-text code example to the article model.

## Blog integration — 2026-11-30

- Codex helped transfer the blog changes onto the merged features branch, apply the approved Home theme tokens with scoped fallbacks, and load the official Vazirmatn v33.003 variable font. The font license is distributed alongside the asset.

- Added three clearly labeled development-only sample articles for reviewing the four-card layout before teammates submit their own writing.

- Codex helped apply the team review feedback on blog metadata colors and Persian-calendar publication dates.

- Used AI assistance to align blog navigation and article surfaces with the Home design, adapt the reading palette for both themes, and draft English article translations.

## Blog PR review follow-up — 2026-12-01

- Codex moved the existing team identities into the shared member dataset, kept sample articles development-only, removed the temporary contact and join links, and updated the browser title when the blog language changes.
- `npm run check` passed. Chrome against the production preview confirmed all four direct member URLs, the 404 pages for an unknown member and a development-only article, the header and footer links, and keyboard language switching on the blog list and article page. The title updated in both languages and the selected language survived a reload. The mobile menu was also checked at 390 px.
- [PR #3 review](https://github.com/armin-panahi/PRISM4/pull/3#pullrequestreview-6122228755)

## Formatting documentation — 2026-12-04

- Codex documented the editor and CI formatting workflow in `CONTRIBUTING.md` and the reason for the shared print width in `docs/DECISIONS.md`.
- Verification: `npm run check` passed with Node 24.22.3 after the documentation updates.

## File-specific formatting — 2026-12-04

- Codex restored the TSX print width override, VS Code format-on-save settings for JavaScript and TypeScript, and the related documentation.
- Verification: `npm run check` passed on Node 24.22.3. Format-on-save was not tested interactively.

## Article ideas — 2026-12-05

- At Sam's request, Codex recorded his proposed article about member filtering and search results in `docs/ARTICLE-IDEAS.md`.

## Sam Market project entry - 2026-12-06

- Codex added Sam Market to the shared project data using the local Gang of Forty shop files, the configured shop repository URL and Sam's confirmation that the week 7 production work was complete.
- Verification passed with `npm run check`, including all 13 Vitest tests and the production build.

# back/forward tests - 2026-12-7

- Codex helped via writing Vitest coverage for React Router memory history.
- Verification: `npm run check` passed with 15 Vitest tests and a production build. The new controls were not checked in a browser.

## Deployment preparation

Codex added the main-only Pages deployment job, project base path, SPA fallback, and post-deploy smoke checks. GitHub Pages activation requires a repository administrator.

The deployment review added a Chromium-enabled Docker builder and a Vercel prebuilt preview gate. A local integration build used the actual resume generator and static blog renderer, in that order around Vite. All four PDF downloads matched the generated files over local HTTP.

## CI/CD: Docker, deployment workflows and preview — 2026-12-08

- Member and date: Amirhossein, 2026-12-08
- Tool: Codex wrote the Dockerfile, nginx config, the CI container job, the GitHub Pages deploy job, the Vercel preview workflow, `scripts/build-site.mjs`, the Pages and preview helper scripts and the resume download check. Claude helped me read the Docker files and the build script line by line and guided the Git steps.
- Task or affected files: `Dockerfile`, `.dockerignore`, `docker/default.conf`, `.github/workflows/ci.yml`, `.github/workflows/preview.yml`, `scripts/*.mjs`, `package.json` (build script), `vite.config.ts` (base path), `README.md`
- Suggestions accepted or modified: I accepted the Codex code without changing it. I reviewed the Dockerfile, nginx config, container smoke test, build script and base path myself. I did not review the GitHub Pages and Vercel preview workflows in detail; they passed CI.
- Verification method and result: Both CI jobs passed on the PR. The smoke test runs the real container and checks the home page, a direct article URL, a JavaScript file and a 404 for a missing file. I also tested the public Vercel preview myself in a private window: home page, direct article link with reload, an unknown URL (404 page) and a resume PDF download. I did not run Docker locally. GitHub Pages is not active yet because it needs a repository administrator.
- PR link: https://github.com/armin-panahi/PRISM4/pull/19

## PR #18 — Home and shared layout integration — 2026-12-08

- Member: Armin Panahi (package B, team lead).
- Tool: ChatGPT (AI-assisted code analysis, implementation suggestions, replacement files, test drafts, review and documentation).
- PR: [#18](https://github.com/armin-panahi/PRISM4/pull/18), `fix/pr-6-home` targeting `features`.
- Original Home visual design and implementation credit: Arman Gholamali, [PR #6](https://github.com/armin-panahi/PRISM4/pull/6).

### Work and accepted changes

- Reviewed the original Home PR and helped integrate its visual design with the existing architecture rather than replacing the production route tree or canonical feature implementations. Integrated Home, Header, Footer, responsive navigation and the scoped `src/shared/prism-design` system.
- Adapted Home previews to canonical shared content; retained the existing domain models, routes, application entry points and other members' feature implementations. Connected shared theme and language preferences to the existing language context.
- Helped resolve integration lint/type errors, including contact form ref handling, unused Error Boundary parameters, a missing Motion feature module and the AnimatedCounter capability check.
- Added Vite/Rolldown vendor code splitting, scoped Tailwind source scanning, viewport-aware contact form loading, animation-frame mouse parallax updates and `scripts/report-bundle.mjs`.
- Prepared review fixes for shared shell height, BlogShell reading-surface ownership, redundant styles, light-theme compatibility, image loading priorities and fallback behavior, non-interactive About principles, hash navigation and focus management.
- Drafted unit, component and real-route integration tests for Home, carousel-related logic, viewport-aware loading, images, the shared layout, language/theme persistence, keyboard navigation and 404 handling. Corrected a test assumption about global versus local semantic header/footer elements after the first integration run failed. No existing validation suite was disabled.
- Helped replace Home's independent member card presentation with the canonical shared MemberCard, consolidate all Home articles into one carousel, and refine the corresponding Persian and English copy.
- Redesigned the bilingual Contact section and removed the separate team introduction/GitHub block at the user's request. The form retains local validation, deferred loading and an optional async submission callback; Formspree integration and real message delivery remain unimplemented.
- Suggested mobile-only Hero ordering so the member slider precedes introductory copy without changing the tablet/desktop grid or DOM order.
- Armin applied the generated files locally, ran project commands and recorded Git changes. The reported `npm audit fix` was run locally by Armin to update the vulnerable cross-spawn and minimatch dependencies.

### Verification and limitations

- Local baseline and integration checks were executed by Armin. The review-fix revision initially failed four route integration tests; after correcting the global-landmark assertions, `npm run check` passed with 54 Vitest tests and five Node blog tests (59 total). The build completed in 1.11 s. This result is for that earlier revision, not the latest source.
- The bundle report after those review fixes recorded 703.65 kB initial static JS (225.29 kB gzip) and 126.03 kB initial static CSS (22.48 kB gzip). The largest JavaScript chunk was 245.50 kB. These are historical local measurements, not measurements of the current commit. The reporting script excludes dynamic imports, images, fonts and actual network/cache effects.
- Final verified code revision for this entry: `f6b0a8d72073ebecc590eea67189b79bb91d9ad4`. The [GitHub CI run](https://github.com/armin-panahi/PRISM4/actions/runs/48011925017) on 2026-12-08 completed successfully. Its job log records successful `npm ci` (zero reported vulnerabilities) and `npm run check`, including Prettier, ESLint, TypeScript, 57 Vitest tests in 11 files, five Node blog tests, validation of seven articles including development fixtures, and a production build with no reported chunk-size warning.
- The CI build reported the largest individual JS chunk as 237.58 kB and CSS as 128.10 kB. The bundle reporting script was not run for that commit in the recorded CI job; no exact latest initial bundle measurement is claimed.
- AI assistance included source inspection and isolated syntax/style checks. The AI environment could not complete its own full application dependency installation/build. Local and CI results above are attributed to their actual execution environments. The user's screenshots and reports support individual visual iterations, not a complete independently executed browser matrix. Full visual QA, measured loading performance and final team approval are not asserted.

## PR #18 — Documentation review follow-up — 2026-12-08

- Member: Armin Panahi.
- Tool: ChatGPT.
- Task: review Sam Ghorbani's [review request](https://github.com/armin-panahi/PRISM4/pull/18#pullrequestreview-6236396371) and align `README.md`, `CONTRIBUTING.md`, `docs/DECISIONS.md`, `docs/CONTRACTS.md` and this report with the actual code and verification evidence for `f6b0a8d`.
- Changes: document shared layout and provider ownership, current commands and test locations, production bundle reporting, current card reuse/adapters, and the post-merge test/card consolidation that Sam volunteered to coordinate. Preserve existing documentation history and AI usage entries. No runtime source, dependency or test configuration changes are included in this documentation package.
- Verification: inspected the PR review, relevant source and documentation, package scripts, Vite configuration and successful CI job log for `f6b0a8d`. The documented test counts and build results come from that code revision. A new full `npm run check` after applying this documentation-only package has not been run at the time of writing; record its actual result before requesting review again.
- PR: [#18](https://github.com/armin-panahi/PRISM4/pull/18). It remains open and under review; no merge or approval is claimed.
