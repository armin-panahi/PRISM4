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
