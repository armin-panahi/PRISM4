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

## Home integration and review fixes — 2026-12-07

- AI assistance resolved remaining merge conflict markers in repository documentation and configuration files (`AGENTS.md`, `README.md`, `CONTRIBUTING.md`, `docs/CONTRACTS.md`, `docs/DECISIONS.md`, `docs/STARTUP.md`, `.gitignore`, and GitHub templates) using English documentation per repository rules.
- Aligned motion imports from undeclared `framer-motion` to `motion/react`, removed unused `lenis`, generated `package-lock.json` for `npm ci`, and updated `npm run check` in `package.json` to run `format:check`, `lint`, `typecheck`, `test:run`, and `build`.
- Replaced placeholder team records, stats, and unverified contact/location metadata (`vite.config.ts`, `index.html`, `src/shared/data/team.ts`, `src/shared/data/site.ts`, `src/i18n/fa.ts`, `src/i18n/en.ts`, and `src/features/home/data/slides.ts`) with verified PRISM4 member roles and kept production project and article arrays empty in `src/shared/data/projects.ts` and `src/shared/data/articles.ts`.
- Added pure shared selectors (`src/shared/data/selectors.ts`), clean empty states in `ProjectsShowcase` and `InsightsPreview`, explicit demo validation behavior preserving typed inputs in `ContactForm`, unknown-entity 404 scaffolding for `/team/:slug`, `/projects/:id`, and `/blog/:slug`, and `StoryButton` dialog focus restoration and caption tracks.
- Hardened section loading against transient module fetch failures by loading HomePage sections and Footer through static imports inside `Deferred`, adding `lazyWithRetry` + `LazyBoundary` recovery for `ContactForm`, adding a `RouteErrorPage` `errorElement` in `src/app/router/index.tsx`, and adding a one-time `vite:preloadError` reload guard in `src/main.tsx`.
- Verification: `npm run check`, `npx tsx --test src/shared/data/selectors.node-test.ts src/shared/utils/lazyWithRetry.node-test.ts`, and headless Chromium browser checks on `http://localhost:3000` (desktop `1440x900` and mobile `390x844`, checking routes, 404 handling, demo contact form preservation, transient chunk failure recovery, zero horizontal overflow, and zero console errors). No human PR review is claimed here.

## Mobile-first and tablet UI/UX redesign — 2026-12-07

- AI assistance redesigned the Home experience and shared navigation chrome for smartphone (`320–599px`), tablet (`600–1023px`), and desktop (`1024–1920px`) viewports while preserving all existing routes, shared selectors, and member/demo data guardrails.
- Removed the `"About"` / `"درباره ما"` navigation link from all Header surfaces (`src/shared/data/navigation.ts`, `src/shared/layouts/Navbar.tsx`, `src/shared/layouts/TabletMenu.tsx`, `src/shared/layouts/MobileBottomNav.tsx`, `src/shared/layouts/MobileMenu.tsx`, and `src/shared/data/navigation.test.ts`) while keeping `#about`, `AboutSection`, and `Footer` links intact.
- Added bespoke two-column tablet compositions across `HeroSection`, `AboutSection`, `ProjectsShowcase`, `InsightsPreview`, `ContactSection`, and balanced tablet footer columns in `Footer`; added a synchronized mobile quick-jump team tab rail in `TeamPreview`, differentiated architectural/editorial empty states in `ProjectsShowcase` and `InsightsPreview`, refined two-line `.hero-slogan-text` scales, replaced static HeroVisual pills with unboxed editorial corner markers, prevented mid-count `AnimatedCounter` stalls on language switches, and eliminated `opacity: 0` animation stalls on Hero LCP elements.
- Verification: `npx tsx --test src/shared/data/selectors.node-test.ts src/shared/utils/lazyWithRetry.node-test.ts` (5/5 passed), `npm run check` (`prettier --check`, `eslint`, `tsc --noEmit`, `vitest run` 14 files / 66 tests passed, and `vite build`), plus Playwright Chromium verification against `vite preview` across 14 viewports (`320` to `1920`) in Persian (RTL) and English (LTR), Light and Dark themes, confirming zero horizontal overflow, single-line two-line hero slogans, combined mobile sticky height at `14.8%` (`99px` at `320x667`), Footer clearance above `MobileBottomNav`, `CLS: 0`, `FCP: 212ms`, and zero console errors. No human PR review is claimed here.

