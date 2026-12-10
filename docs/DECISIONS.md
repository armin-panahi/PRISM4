# Project decisions

## Implemented foundation

- Vite, React and TypeScript with strict explicitly enabled.
- npm and package-lock.json; install with `npm ci`.
- Node.js 24, recorded in `.nvmrc`.
- ESLint and Prettier. Prettier targets a print width of 100 by default and 200 for `.tsx` files to keep nested JSX more compact. See [Contributing](../CONTRIBUTING.md#code-formatting) for the editor and CI workflow.
- Four feature directories with a shared core. The original temporary pages have been developed into the current feature implementations; remaining delivery requirements still need verification.

## Confirmed team decisions

- Task branches start from `features` and target it in PRs. Release PRs go to `main`; production uses only `main`.
- CI targets both branches. The integration branch exists; branch protection and hosting configuration remain team tasks.
- React Router uses the existing route tree and unknown-route/unknown-entity handling.
- Member 1 / A: Arman Gholamali owns Home, design system, layout and theme.
- Member 2 / B: Armin Panahi, team lead, owns Team, Resume, routing, 404 and optional print resumes.
- Member 3 / C: Sam Ghorbani owns Projects, search, filters, Vitest setup and optional command palette.
- Member 4 / D: Amirhossein Feizi owns Blog, Docker, CI, deployment and Lighthouse coordination.
- Repository documentation uses English. Product language is a separate decision. Confirm Latin name spellings with members.

## Implementation decisions in PR #18

The following decisions describe the implementation at `f6b0a8d72073ebecc590eea67189b79bb91d9ad4` in [PR #18](https://github.com/armin-panahi/PRISM4/pull/18), not additional team approvals. Armin Panahi's merged [PR #18](https://github.com/armin-panahi/PRISM4/pull/18) integrates Arman Gholamali's initial Figma design, section concepts and Home implementation from [PR #17](https://github.com/armin-panahi/PRISM4/pull/17), which was closed without merging, into the existing application foundation. Integration work reconciled routing, shared models, providers, accessibility and build requirements. Sam Ghorbani's subsequent Home and shared UI refinements are documented separately below. Original package ownership is preserved without attributing the full integrated implementation to a single member.

### Layout ownership

- Keep the existing React Router Data Mode route tree in `src/app/router/routes.tsx`, the application entry points and the canonical feature implementations.
- `src/shared/layouts/SiteLayout.tsx` is the shared shell: it composes `DesignProviders`, global Navbar, Footer, MobileBottomNav and the main outlet. It handles document titles, route-change heading focus, hash targets and scroll behavior.
- `src/shared/layouts/BlogShell.tsx` and `BlogShell.module.css` provide a dedicated reading surface on blog routes. They do not own independent global navigation, a second main element or full viewport height.
- The `.prism-layout` and `.prism-layout-body` rules in `src/shared/prism-design/styles/prism.css` manage page height and content growth. A shared flex shell with a dynamic viewport minimum height replaces the old independent BlogShell minimum height, allowing the footer to sit at the bottom of short pages without adding a full extra viewport to the blog content.

### Design, theme and language

- Keep the integrated visual system in `src/shared/prism-design` to avoid overwriting existing shared components or domain models. Home components and the global visual shell consume its components, animation presets and hooks.
- Preserve the original feature CSS Modules and base tokens in `src/shared/styles/tokens.css`. The integrated design has its own `styles/tokens.css`, `effects.css` and `prism.css`; theme compatibility for older features is handled through scoped token mapping.
- Tailwind CSS is integrated through `@tailwindcss/vite` in `vite.config.ts`. The scoped `prism.css` imports the theme and utility layers, uses explicit `@source` paths for Home components/pages and the design components/layouts, and does not add Tailwind's global preflight reset. Keep styles scoped and respect existing feature layouts.
- `DesignProviders` in `src/shared/prism-design/layouts` is the shared source of appearance preferences. It provides the existing `LanguageContext` for Blog and the prism i18n/theme contexts. Preferences are stored with `prism4-lang` and `prism4-theme` through `src/shared/layouts/preferences.ts`. Default values are Persian and dark; `html.lang`, `html.dir`, the `dark` class and `colorScheme` follow the selected preferences. Storage failures fall back to in-memory state.
- Dictionaries live in `src/shared/prism-design/i18n/fa.ts` and `en.ts`, with a shared `Dictionary` type in `types.ts`. Motion respects the user's reduced-motion preference. Bilingual shell/Home support does not imply all canonical records or all feature content have English translations.

### Data and card reuse

- Preserve canonical content in `src/shared/data` and canonical TypeScript contracts in `src/shared/types/content.ts`. `prism-design/hooks/useContent.ts` retains the member and slide presentation helpers used by the Home Hero; the Home card sections consume canonical records directly.
- Home's `TeamPreview` and Team page use the same `src/shared/components/MemberCard.tsx` and its CSS Module. Home retains its responsive horizontal scrolling presentation.
- Home ProjectsShowcase and InsightsPreview now use the canonical shared ProjectCard and ArticleCard. Home presents the first six projects in canonical data order in one horizontal carousel, without a separate lead card, and up to six articles ordered by descending publication date. The three duplicate design-system cards have been removed on the Home follow-up branch, completing the implementation of the card-reuse follow-up recorded in [PR #18](https://github.com/armin-panahi/PRISM4/pull/18#pullrequestreview-6236396371). Member Resume project previews and full localization remain separate follow-ups. Shared card ownership and Header/Footer are unchanged.

### Interaction and performance

- Keep Hero slider and typewriter interactions, keyboard controls and responsive layout. On mobile widths below the `md` breakpoint, the member slider is visually ordered before the introductory content; larger layouts retain their previous grid placement. CSS ordering does not alter DOM order.
- About principles are informational cards, not fake interactive controls. Preserve decorative effects without unnecessary selection state.
- Use lazy loading for non-critical Home project/article/member card images and retain an explicit eager/high-priority option for critical images. Preserve responsive image sources, sizes and fallback artwork where supported. Image-loading regression tests now exercise the canonical shared cards.
- The Contact section has a professional bilingual presentation and local validation. `ContactForm` accepts an optional async `onSubmit` callback, retains user-entered values and reports validation without delivery when the callback is absent. Formspree integration is not implemented. The form remains viewport-aware and can be requested immediately through its focus action.
- `vite.config.ts` enables `build.manifest` and Rolldown code-splitting groups for React runtime, React Router and Motion. Preserve the normal chunk warning threshold. `scripts/report-bundle.mjs` reports static entry JS/CSS, including gzip size, without counting deferred chunks, images, fonts or runtime network/cache effects. Smaller chunks do not automatically mean less initial JavaScript.

### Test and verification decisions

- Keep the current Vitest command in `package.json` and separate Node blog test command until the package C migration is coordinated. React Testing Library and jsdom support DOM-dependent tests, which opt in with file-level environment directives. Route integration tests live in `src/app/router` because they use the production route tree.
- `npm run check` includes Vitest, separate Node blog and resume test suites, and the production build (including PDF regeneration). CI uses `.nvmrc`, `npm ci` and the same check command. See [Contributing](../CONTRIBUTING.md#local-verification-and-ci) for precise locations, commands and verification requirements.
- Sam plans to consolidate Home and Projects component tests into the common Vitest structure after merge and migrate Blog and Resume tests after their respective changes are integrated. This has not been implemented by PR #18.
- The last recorded CI run for `f6b0a8d` passed 57 Vitest tests and 5 blog tests and built successfully. Record future validation for the exact revision tested. Do not infer full visual QA, Lighthouse scores or merge approval from CI.

## Home and shared UI follow-up on fix/home-layout

The following implementation decisions describe Sam Ghorbani's follow-up on `fix/home-layout` through code commit `a00a846`, building on Arman's original design and Armin's merged integration. They preserve original package ownership and do not record team approval.

- The Hero uses the four dedicated 600 x 750 transparent WebP portraits in `src/assets/hero`, with layered, localized member controls, silhouette hit areas and active-member emphasis. Hero statistics count the canonical collections independently of preview limits.
- `HomeViewport.css` owns compact placement, spacing and cover sizing. Each Home section can grow beyond its viewport minimum. The document snaps only on Home: mandatory snapping at widths of at least 768px and heights of at least 700px when motion is allowed, proximity snapping on smaller screens and no snapping with reduced motion. Header offsets and the footer snap point preserve navigation.
- Projects and Insights each preview at most six canonical records. Navigation is centered above the cards, with the full-list action at the logical end; narrow layouts move controls onto a separate row. Keep the existing horizontal scrolling, independent links, RTL behavior and mobile touch targets.
- ProjectCard reserves two contributor rows, aligns covers and contributor dividers, truncates titles on one line, uses a common branded fallback, and conditionally renders repository/live links. Its cover zoom is 12% on hover, with reduced-motion support. ProjectCard and ArticleCard typography is viewport-based and shared across their Home and directory consumers.
- Light theme tokens distinguish glass surfaces, tags, controls and text; dark styling remains supported. `page-backdrop.css` supplies one shared gradient and the Hero's 56px square grid to Team, Projects, Blog and detail pages, fading decoration away from long content.
- The project catalog now uses real repository-backed records in all environments; the former development-only project fixtures have been removed. Preview articles remain excluded from final content.
- Four generated resume PDFs and download paths are present. Production builds regenerate PDFs from shared data; Playwright and a supported browser are required.
- CI/CD PR #19 and blog-reading PR #21 are separate integration work, not part of this branch's implementation. Preserve the centralized build pipeline when integrating them and verify static CSS, metadata, related article navigation and deployment checks.

## Application consolidation

- `vitest.config.ts` defines unified test discovery and coverage; browser and static artifact checks remain separate.
- The typed shared dictionaries, locale provider and content helpers are the localization source of truth. Canonical IDs, routes and content relationships do not vary with locale.
- Enable `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` in both TypeScript projects. Include selected build and resume scripts in type checking with JSDoc rather than weakening compiler settings.

## Decisions awaiting team agreement or follow-up

- Shared data and card contracts: package B coordinates with the feature owners; the existing contracts are implemented and documented, not a record of final team-wide approval.
- Visual design and styling: package A coordinates with other owners; PR #18 is merged in this branch history, while Home follow-up changes require review.
- Shared cards: Home reuse is implemented; Member Resume project previews and full feature localization remain follow-ups coordinated with the relevant owners.
- Vitest consolidation: Package C implements the unified configuration, Blog and Resume migration, shared test helpers and V8 coverage on the application-consolidation branch; review remains pending.
- Hosting, nested-route fallback and production deployment: package D coordinates and verifies the selected host.
- Required versus bonus bilingual scope, final content completeness and review approvals: confirm with the team and mentor.

## Required routes

`/`, `/team`, `/team/:slug`, `/projects`, `/projects/:id`, `/blog`, `/blog/:slug` and 404 handling for unknown routes and entities.

Example filter URL: `/projects?q=shop&member=sara&tag=react`. This is a URL example, not a real member record. The member parameter uses the member slug, resolved to a canonical ID. Sharing, reload and Back/Forward must restore the same state.

## Shared contracts

Models are in `src/shared/types/content.ts`, card props in `src/shared/components/card-contracts.ts`, and base tokens in `src/shared/styles/tokens.css`. The current implementations are reviewable, not recorded team approval. See [CONTRACTS.md](CONTRACTS.md).
