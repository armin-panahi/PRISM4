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

The following decisions describe the implementation at `f6b0a8d72073ebecc590eea67189b79bb91d9ad4` in [PR #18](https://github.com/armin-panahi/PRISM4/pull/18), not additional team approvals. The PR integrates Arman Gholamali's original Home and visual design from [PR #6](https://github.com/armin-panahi/PRISM4/pull/6) onto the existing application foundation while preserving feature ownership.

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

- Preserve canonical content in `src/shared/data` and canonical TypeScript contracts in `src/shared/types/content.ts`. `prism-design/hooks/useContent.ts` maps canonical records to the presentation types used by the Home design; do not create competing canonical datasets.
- Home's `TeamPreview` and Team page use the same `src/shared/components/MemberCard.tsx` and its CSS Module. Home retains its responsive horizontal scrolling presentation.
- Home project and article previews still use visual adapters under `src/shared/prism-design/components/cards`. The article preview uses one carousel containing all articles, not a separate featured article. The project preview retains its existing featured/carousel layout. Canonical cards under `src/shared/components` remain owned by their feature owners. This is a transitional implementation, not a decision to maintain duplicate reusable cards indefinitely.
- Sam's [inline review](https://github.com/armin-panahi/PRISM4/pull/18#discussion_r4837634816) identifies the Home `ProjectCard` as a temporary visual implementation. His [review summary](https://github.com/armin-panahi/PRISM4/pull/18#pullrequestreview-6236396371) records post-merge consolidation of MemberCard image tests and removal of the extra design MemberCard, plus shared project/article card styling. Coordinate ArticleCard changes with package D and other affected owners. Do not perform this deferred work as part of the documentation-only review fix.

### Interaction and performance

- Keep Hero slider and typewriter interactions, keyboard controls and responsive layout. On mobile widths below the `md` breakpoint, the member slider is visually ordered before the introductory content; larger layouts retain their previous grid placement. CSS ordering does not alter DOM order.
- About principles are informational cards, not fake interactive controls. Preserve decorative effects without unnecessary selection state.
- Use lazy loading for non-critical Home project/article/member card images and retain an explicit eager/high-priority option for critical images. Preserve responsive image sources, sizes and fallback artwork where supported. The duplicate MemberCard image test is transitional.
- The Contact section has a professional bilingual presentation and local validation. `ContactForm` accepts an optional async `onSubmit` callback, retains user-entered values and reports validation without delivery when the callback is absent. Formspree integration is not implemented. The form remains viewport-aware and can be requested immediately through its focus action.
- `vite.config.ts` enables `build.manifest` and Rolldown code-splitting groups for React runtime, React Router and Motion. Preserve the normal chunk warning threshold. `scripts/report-bundle.mjs` reports static entry JS/CSS, including gzip size, without counting deferred chunks, images, fonts or runtime network/cache effects. Smaller chunks do not automatically mean less initial JavaScript.

### Test and verification decisions

- Keep the current Vitest command in `package.json` and separate Node blog test command until the package C migration is coordinated. React Testing Library and jsdom support DOM-dependent tests, which opt in with file-level environment directives. Route integration tests live in `src/app/router` because they use the production route tree.
- `npm run check` includes both test suites and the production build. CI uses `.nvmrc`, `npm ci` and the same check command. See [Contributing](../CONTRIBUTING.md#local-verification-and-ci) for precise locations, commands and verification requirements.
- Sam plans to consolidate Home and Projects component tests into the common Vitest structure after merge and migrate Blog and Resume tests after their respective changes are integrated. This has not been implemented by PR #18.
- The last recorded CI run for `f6b0a8d` passed 57 Vitest tests and 5 blog tests and built successfully. Record future validation for the exact revision tested. Do not infer full visual QA, Lighthouse scores or merge approval from CI.

## Decisions awaiting team agreement or follow-up

- Shared data and card contracts: package B coordinates with the feature owners; the existing contracts are implemented and documented, not a record of final team-wide approval.
- Visual design and styling: package A coordinates with other owners; PR #18 is under review.
- Shared cards: package A and the relevant feature owners; Sam has proposed the follow-up described above.
- Vitest consolidation: package C coordinates the post-merge migration.
- Hosting, nested-route fallback and production deployment: package D coordinates and verifies the selected host.
- Required versus bonus bilingual scope, final content completeness and review approvals: confirm with the team and mentor.

## Required routes

`/`, `/team`, `/team/:slug`, `/projects`, `/projects/:id`, `/blog`, `/blog/:slug` and 404 handling for unknown routes and entities.

Example filter URL: `/projects?q=shop&member=sara&tag=react`. This is a URL example, not a real member record. The member parameter uses the member slug, resolved to a canonical ID. Sharing, reload and Back/Forward must restore the same state.

## Shared contracts

Models are in `src/shared/types/content.ts`, card props in `src/shared/components/card-contracts.ts`, and base tokens in `src/shared/styles/tokens.css`. The current implementations are reviewable, not recorded team approval. See [CONTRACTS.md](CONTRACTS.md).
