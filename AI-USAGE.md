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

## back/forward tests - 2026-12-7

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

## Projects page styling - 2026-12-07 to 2026-12-08

- Codex added baseline responsive styling to the project detail and list pages considering decided theme (will be polished and updated after `feat/home-page` is merged into `features`)
- Codex restored the detail page's CSS Module wiring from the existing stash on 2026-12-08.
- Verification: `npm run check` passed after the detail styling. Each run passed 17 Vitest tests, 5 blog tests, and the production build. Visual and keyboard checks were not run in a browser.
- Follow-up: Once `feat/home-page` is merged into `features`, use the final shared theme to polish both pages.

- Codex adapted the supplied Glasswork CSS example for the project tags, filters, input fields, and detail header using translucent fills, inset highlights, and CSS backdrop blur on the larger panels.
- Glass styling verification: `npm run check` passed with 17 Vitest tests, 5 blog tests, and a production build. Browser rendering was not tested.

- Gemini helped refine the glassmorphism styles in `ProjectListPage.module.css`, `ProjectDetailPage.module.css`, and `.tag` in `project-glass.module.css`, increasing transparency and backdrop blur, sharpening inset edge highlights, aligning shared tag pills with the filter switches, and adding `:focus-visible` states.
- Modified Gemini's initial proposal to keep standard project cards, detail content sections, the cover container, and the back link in their solid surface style, limiting the updated glass effect to the filter panel, controls, tags/switches, detail hero, and action buttons.

## Scroll after project tag navigation - 2026-12-08

- ChatGPT added a navigation-state flag to ProjectTags links and a destination-page effect that focuses the heading without scrolling, then scrolls instantly to the top after tag navigation. POP navigation is excluded from the new effect; ordinary filter controls do not send the flag.
- Verification: `npm run check` passed with 34 Vitest tests, 5 blog tests, and the production build. Actual scroll and focus behavior were not verified in a browser.

- Follow-up: ChatGPT enabled smooth scrolling after tag navigation while respecting the reduced-motion preference. `npm run check` passed with 34 Vitest tests, 5 blog tests, and the production build. Browser animation was not tested.

## Project contributor carousel - 2026-12-08

- ChatGPT implemented a project-scoped contributor carousel using the existing shared `MemberCard`, following the carousel pattern in the updated `features` branch. It supports single-member display without controls, multiple-member navigation, scroll snapping, RTL, keyboard controls, and reduced-motion preferences without adding dependencies.
- Verification: added three carousel rendering tests covering zero, one, and multiple contributors. `npm run check` passed with 40 Vitest tests, 5 blog tests, and the production build. Browser interaction was not rechecked after reverting the latest styling changes.

- Follow-up: ChatGPT adjusted the contributor carousel and its enclosing panel together, preserving the shared vertical MemberCard and narrowing the detail sidebar on desktop. `npm run check` passed with 40 Vitest tests, 5 blog tests, and the production build. Headless Chrome verified the panel/card widths, vertical card layout, absence of horizontal overflow at 1366x768 and 390x844, and next-slide navigation at desktop width. Visual screenshot review was not performed.

## Project detail alignment and case study timeline - 2026-12-08

- ChatGPT aligned the detail panels with consistent padding and heading scale, reduced hero spacing, moved the shared clickable tags into a compact technology strip in the hero, and presented the existing problem, solution, and learnings in an ordered timeline with visual connectors. The contributor carousel and shared MemberCard were preserved; no project data was changed.
- Added a regression test for timeline ordering and tag placement. `npm run check` passed with 41 Vitest tests, 5 blog tests, and the production build. Headless Chrome verified matching panel top positions on desktop, three timeline steps, tag placement, and no horizontal overflow at 1440x900, 1366x768, and 390x844. Vertical scrolling remains necessary; visual screenshot review was not performed.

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

## Restore shared layout after PR review - 2026-12-09

- Member: Sam Ghorbani (package C).
- ChatGPT traced the shared layout regression to revert commit `5ec937e`, restored the 114 affected paths from the previously integrated revision `12799b7`, verified their contents against that revision, and reapplied the browser-environment guard and existing unknown-project test adjustment for the shared 404 page. Projects implementation was preserved.
- Verification: the full `npm run check` passed with 83 Vitest tests in 16 files, 5 Node blog tests, validation of 7 articles including development fixtures, and a production build (exit code 0). The restored shared layout integration suite passed. No final browser visual review was performed. The newer `origin/features` revision `f98b225` (member-resume PR #7) was fetched but is not yet merged into the Projects branch.

## Brand identity integration — 2026-12-09

- Member: Armin Panahi (package B, team lead).
- Tool: ChatGPT.
- Task: prepare replacement files for the official PRISM4 emblem, shared Navbar/Footer logo, favicons, scoped wordmark styling, README, brand guide and social preview artwork from the supplied assets and visual reference.
- Changes: preserve the existing home link contract and theme/layout providers; use a 128 x 128 lossless WebP UI asset, keep the original transparent WebP and favicons, add explicit image dimensions and localized link semantics, and add three focused component test cases. The new social preview image is not advertised via `og:image` until a confirmed production origin is available. No dependencies or global semantic color tokens were changed.
- Verification: inspected the GitHub `features` revision `92162c487e79181550f709387b1524a7321f2f62`; checked the source image dimensions, transparency, exact copied asset bytes, relative import and favicon paths, and isolated TSX transpilation without diagnostics. The complete application, Prettier, ESLint, TypeScript project check, Vitest, production build and Lighthouse were not executed in the assistant environment. Run `npm run check` and perform visual and keyboard QA locally before requesting review.
- PR: not created at the time these replacement files were prepared. No merge or team review approval is claimed.

## Responsive project filtering — 2026-12-09

- Member: Sam Ghorbani (package C).
- ChatGPT assisted with the initial sticky filter sidebar and an early native-dialog prototype. Sam subsequently refined the design and interaction with ChatGPT assistance, replacing the prototype with the current responsive, non-modal disclosure. The final implementation uses a regular section with the hidden attribute, an aria-expanded trigger, the existing media-query hook, active-filter feedback, Escape and results-button dismissal, explicit trigger focus restoration and reduced-motion-aware styling. It does not use a native dialog, backdrop dismissal, modal focus trapping or body scroll locking.
- Desktop filtering remains a sticky sidebar. In responsive layouts, the disclosure matches the Navbar frame from its tablet breakpoint and groups result count, reset and results actions together. The collapsed toolbar hides after 24px of downward travel and reveals after 6px of upward travel; it remains visible near the page top and while expanded or focused. Short or zoomed viewports use normal page scrolling when the panel does not fit. Both layouts share URL-backed filtering state.
- Verification: the later non-modal implementation was checked in headless Chrome for footer/header alignment across 11 viewport sizes, reset and closing, and in six viewport sizes for scroll hiding/revealing, focus visibility, expanded-panel visibility and focus restoration. Earlier modal-only checks applied to a superseded prototype and are not verification of the final disclosure. Physical touch devices, screen readers and screenshot-based review were not tested.

## Projects PR review refinements — 2026-12-09

- Member: Sam Ghorbani (package C).
- ChatGPT assisted with correcting the historical filter documentation, extracting the disclosure shell styles into `ProjectFilterDrawer.module.css`, retaining page-specific control and grid styles in the list page, and adding five focused React Testing Library tests for toggling, results-button dismissal and focus restoration, Escape, viewport-fit changes and scroll visibility. The AND filtering behavior and UI copy are unchanged at Sam's request.
- Verification: all five dedicated tests passed. Headless Chrome compared pre-refactor and post-refactor computed styles and geometry across 11 viewport sizes and 14 rendered states, including light and dark themes; no differences were found in the measured properties. An initial comparison exposed a composed CSS cascade issue, which was corrected and rechecked. The isolated `npm run check` passed with 90 Vitest tests, five blog tests, four resume tests and a successful production build (exit code 0). Node 22.22.0 emitted engine warnings. Physical-device and screenshot-based review were not performed.

## Temporary project layout fixtures — 2026-12-09

- Member: Sam Ghorbani (package C).
- ChatGPT added nine explicitly labeled mock project records to `src/shared/data/projects.ts` for local layout and filter verification, with illustrative member assignments, varied tag counts, title lengths and three decorative covers reused from existing assets. No real project records were changed; no external project URLs were fabricated. Fixtures are included only in Vite development mode, not in tests or production.
- Verification: Vite SSR loaded ten projects in development and one each in test and production modes. Headless Chrome rendered ten Home and Projects cards, returned four results for React and TypeScript together, and opened a mock detail route. The isolated `npm run check` passed (114 Vitest, five blog and four resume tests, production build; exit code 0). Generated resumes retained one project per member; three sampled fixture IDs were absent from the production JS bundle. Node 22.22.0 emitted engine warnings.

## Redesign Home Hero with interactive team portraits - 2026-12-09

- Member: Sam Ghorbani (package C).
- ChatGPT integrated the four final transparent WebP portraits supplied in `hero-team-webp-ready.zip` into Home Hero only (SHA-256 verified), starting the slider with Sam and preserving the existing accessible controls, original editorial labels and shared member avatars. The Hero stage uses theme-aware background, border and bottom fade styling, with prism strokes behind the portraits. Active portraits scale by 1.12 with stronger brightness, contrast and an accent glow; inactive portraits are subdued. The original 43% base width and aspect ratio are retained for all four portraits, with adjusted RTL-aware horizontal offsets to provide facial clearance during selection transitions. CSS clip paths traced from the final image alpha silhouettes keep visible faces and bodies clickable without transparent rectangular hit areas blocking adjacent members.
- Verification: added Persian and English integration tests for dedicated portrait sources, initial selection and foreground-member selection. The final `npm run check` passed formatting, lint, type checking, 116 Vitest tests, five blog tests and four resume tests; the production build stopped at resume generation because the local Playwright package is missing. Headless Chrome verified theme switching and face/body selection at 320, 390, 1366 and 1440px with zero sampled hit-test mismatches. A contour-based geometry sweep informed the horizontal spacing across sampled scale combinations; fine silhouette boundaries are approximated and physical-device review was not performed.

## Light theme contrast and backgrounds - 2026-12-09

- Member: Sam Ghorbani (package C). ChatGPT refined light-theme tokens, shared glass surfaces, tags, controls and geometric backgrounds while preserving dark-theme styling and layout behavior.
- Verification: headless Chrome desktop and mobile checks and screenshots; 122 Vitest, five blog and four resume tests passed, along with formatting, lint and type checking. Production build stopped at resume generation because Playwright is missing locally.

## Final deployment verification — 2026-12-09

- Member: Amirhossein
- Tool: ChatGPT
- Changes: Restricted nginx static asset routing, strengthened deployment browser checks, automated deployed static blog verification, and improved Vercel preview preparation.
- Verification: The integrated local quality check passed all 130 automated tests. The public Vercel preview served all seven static blog pages with HTML matching the local build. All four resume PDFs matched the generated files. Direct navigation, reloads, query parameters, unknown routes, and browser runtime errors were checked successfully.
- Preview: https://prism4-preview-59q108kmg-a-h-feizi.vercel.app
- Limitations: Docker was not run locally. The latest integrated Docker workflow, automated Vercel preview, and production GitHub Pages deployment still require verification.
- PR: https://github.com/armin-panahi/PRISM4/pull/19

## PR #19 — Additional deployment verification — 2026-12-09

- Member: Amirhossein Feizi.
- AI tool: ChatGPT.
- Added stable page identifiers to Team, Projects, Blog and NotFound pages.
- Removed language-dependent deployment selectors.
- Extended browser verification to cover Persian and English locales.
- Added document title and metadata consistency checks.
- Added post-deployment PDF and static blog HTML verification for GitHub Pages.
- Reused the published Pages artifact instead of rebuilding files for comparison.

### Verification

- Prettier, ESLint, TypeScript and Git diff checks passed.
- Production build passed.
- All 22 local deployment browser checks passed.
- No browser runtime errors were detected.

### Remaining limitations

- The updated GitHub Pages deployment workflow has not yet been executed.
- Final static blog integration remains pending PR #21.
- Published artifact extraction and production file comparisons remain unverified.

## Blog article drafts — 2026-12-06

- Codex drafted Persian and English articles for Amirhossein Feizi to review, using the recorded blog Lighthouse measurements and a worked example of SPA deep-link troubleshooting. Each draft links to the relevant official documentation.

## Blog performance and reading view

- Codex built a static, bilingual production listing from the existing blog components, prioritized the first cover, and optimized the font and card layout.
- The six-article mobile Lighthouse baseline scored 70, 74 and 67. The separate-cover comparison scored 86, 75 and 91.
- Codex revised the Lighthouse article using these measurements and moved the author and date below the article, with cover images and summaries on related links.
- These measurements are historical and do not represent the final integrated implementation.

## Blog review follow-up

- Codex updated the shared card and routing, added tests against generated HTML, and checked the layout boundary against Package A's PR #6.
- Package A confirmation and live deployment verification were pending at the time of the original review.

## PR #21 — Final verification follow-up

- Member: Amirhossein Feizi.
- AI tool: ChatGPT.
- Integrated member resume generation into the blog build.
- Extended static asset and real-browser verification.
- Verified shared typography and font coverage.
- Evaluated hydration and route-level code splitting.
- Reverted experimental router changes after integration regressions.
- Recorded the Lighthouse baseline and remaining performance limitations.
- The reported local npm run check passed with 75 tests before the latest features integration.
- Final CI/CD integration and deployment verification remain pending.

## PR #21 — Final review corrections — 2026-12-09

- Member: Amirhossein Feizi.
- AI tool: ChatGPT.
- Addressed the final review feedback from Armin Panahi and Sam Ghorbani.
- Preserved the favicon and document title corrections introduced in commit `61a5335`.
- Extended manifest CSS traversal to include dynamic imports, ensuring lazy-loaded blog styles are included in the generated static stylesheet.
- Corrected browser assertions to distinguish the primary article from related ArticleCard elements.
- Corrected related article selectors to count only direct list items and wait for visible content.
- Preserved the maximum of two related articles without weakening the assertions.

### Verification

- Production builds passed under both `/` and `/PRISM4/`.
- All eight static verification tests passed under both base paths.
- All 32 browser verification tests passed under each base path.
- Verified direct navigation, reloads, metadata, favicons, images, fonts, language and theme persistence, responsive navigation, related articles, back navigation and unknown article routes.
- Confirmed that lazy-loaded blog CSS is included in the generated stylesheet.
- Tests were executed locally by Amirhossein Feizi using Playwright and Node.js.

### Remaining limitations

- Recursive dynamic import traversal may include CSS from other features.
- Static pages use Persian as the initial locale and React createRoot for client rendering.
- Additional hydration and Lighthouse optimization are non-blocking follow-up work.
- Final CI/CD integration, Docker static blog verification and automated production deployment remain pending.
- No new Lighthouse score or complete manual visual QA result is claimed.

## PR #19 and PR #21 integration — 2026-12-09

- Member: Amirhossein Feizi.
- AI tool: ChatGPT.
- Synchronized the CI/CD branch with features after PR #21 was merged.
- Resolved integration conflicts while preserving both PRs' implementation and documentation.
- Consolidated the production build into a single mandatory pipeline.
- Preserved Vite configuration and manifest generation.
- Made resume generation and static blog generation mandatory.
- Removed conditional Chromium installation from the Docker build.
- Made Docker static blog verification mandatory.
- Added the documented npm run test:blog:browser command.
- Integrated browser verification into the Pages quality job and Vercel release preview workflow.

### Verification

- All 130 automated tests passed on the integrated local revision.
- All 32 blog browser tests passed at the root base path.
- All 22 deployment browser checks passed across Persian and English.
- All seven generated static blog pages matched the locally served HTML.
- All four generated resume downloads passed verification.
- Prettier, ESLint, TypeScript and Git diff checks passed.
- No browser runtime errors were detected during deployment verification.

### Remaining limitations

- Clean installation and integrated Pages base-path verification passed. All 130 automated tests, 32 blog browser tests and 22 deployment browser checks passed at /PRISM4/. All four resume downloads and seven static blog pages passed local verification.
- The updated Docker and GitHub Actions workflows have not yet been executed.
- Automated Vercel release preview and GitHub Pages production verification remain pending.
- Member and project detail deployment browser coverage remains follow-up work.
- No new Lighthouse score or complete manual visual QA result is claimed.

## Project repository research - 2026-12-10

- Sam Ghorbani used ChatGPT to crawl the team members' public GitHub repositories and extract project metadata for the shared project catalog.

## Blog localization - 2026-12-10

- Sam Ghorbani used ChatGPT to help align the blog localization and static rendering configuration with the shared i18n setup.

## Testing rationale documentation - 2026-12-10

- Member: Sam Ghorbani.
- AI tool: ChatGPT.
- Documented Sam's proposed TDD-inspired, AI-assisted learning workflow, regression testing rationale and limits of test-count metrics in docs/TESTING-STRATEGY.md.
- Distinguished recorded passing checks from illustrative RED/GREEN demonstrations; no universal test-first history or human review is claimed.

## Contact form and Formspree integration — 2026-12-10

- Member: Armin Panahi (package B, team lead).
- Tool: ChatGPT (source inspection, implementation assistance, replacement files, test development, troubleshooting and documentation).
- Branch: `feat/contact-formspree-integration`, created from `main` for the production contact integration.

### Work and accepted changes

- Connected the existing Home Contact section to the Formspree submission API using the team-provided public endpoint.
- Separated endpoint configuration, request handling and form presentation into feature-scoped modules. Preserved the existing design, responsive layout, Persian and English interface, local validation and deferred form loading.
- Added asynchronous submission, loading, success and failure feedback, duplicate submission prevention, a request timeout, honeypot-based spam protection, form reset on success and input preservation on failure.
- Configured a public default endpoint with an optional `VITE_FORMSPREE_ENDPOINT` override and documented local and custom build configuration in `.env.example` and `docs/CONTACT.md`. No additional npm dependencies were introduced.
- Prepared replacement source files and 24 dedicated configuration, service and component integration tests. Armin applied the files locally and configured the Formspree form and email notification workflow.
- Updated the contact documentation to explain the implementation and verification procedure.

### Verification

- Armin executed the dedicated Formspree test suite locally: all 24 tests passed (8 configuration tests, 11 submission service tests and 5 contact integration tests).
- Armin also executed the complete `npm run check` successfully. Prettier, ESLint with zero warnings, TypeScript, production build, PDF generation and static blog output verification completed successfully.
- The full quality run passed 163 Vitest tests across 28 files, 6 blog tests, 4 resume tests and 11 static blog verification tests: 184 automated tests in total, including the 24 dedicated Formspree tests.
- During manual browser testing, the form initially displayed a success message but the intended Formspree dashboard remained empty. Chrome DevTools confirmed that the POST request returned HTTP 200 and `ok: true` but was sent to a different endpoint.
- ChatGPT helped identify an outdated, Git-ignored `.env.local` file that overrode the correct default endpoint. Armin removed the obsolete local configuration, restarted Vite and repeated the submission. The recipient email address was also unblocked through Formspree.
- The subsequent real submission was verified locally: the message appeared in the intended PRISM4 Formspree dashboard and Armin confirmed receipt of the email notification.
- The automated quality run was performed before removal of the stale local override. The later manual test confirmed real delivery with the corrected configuration; a fresh production build without that override should be verified before release.
- The complete automated suite was executed by Armin on his local machine, not by the assistant. Real delivery was confirmed by Armin and the supplied dashboard screenshot.

### Remaining limitations

- GitHub Actions CI/CD, peer review and deployment verification for this branch are pending.
- Real submission and email delivery must also be verified on the published GitHub Pages site after deployment.
- No new Lighthouse score, complete cross-device visual audit or team review approval is claimed.

### Pull request

- Pending creation and peer review.
