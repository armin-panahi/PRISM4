# Shared foundation contracts

Status: implemented contracts for development and review. This document describes the current implementation in [PR #18](https://github.com/armin-panahi/PRISM4/pull/18) at `f6b0a8d72073ebecc590eea67189b79bb91d9ad4`. Final team-wide contract approval has not been recorded.

## Models and relationships

TypeScript source: `src/shared/types/content.ts`. Canonical records and selectors live in `src/shared/data`. Keep these as the single source of truth for the feature pages and Home previews.

- Member: stable id, unique URL slug, name, role, biography, skills, experience, education, links and an optional PDF path until the actual file is ready.
- Project: unique URL id, title, summary, problem, solution, learnings, tags and memberIds. Every memberId must reference an existing member. Final delivery requires at least one of links.live or links.repository.
- Article: unique slug, title, summary, existing authorId, ISO date such as YYYY-MM-DD, tags and plain-text paragraphs. Do not render raw HTML. Coordinate any move to Markdown with D.
- Resolve author and contributor names from members rather than duplicating them. Shared selectors find entities and each member's content.
- Use actual member, project and article records. Do not insert fabricated names, resumes or sample identities. Keep development-only article fixtures separate from published production content. Missing records produce detail-page 404s.
- Route slugs and ids should be short, stable and contain lowercase Latin letters, numbers and hyphens. Member ids are independent of slugs. Record personal details only from information provided by members.
- resumePdf points to a real file under `public/resumes`. All four members need one for final delivery. Never display a download link to a nonexistent PDF.

`src/shared/prism-design/types/index.ts` defines presentation models for the integrated visual system. `src/shared/prism-design/hooks/useContent.ts` adapts canonical members, projects and articles for Home; article previews are sorted by descending publication date and use the existing localized article text helper. These presentation types and dictionaries do not replace the canonical models or establish a second source of content. Do not add independent fake records to fill empty states.

## Card contracts

Member's optional `projectRole` describes responsibility within PRISM4 and appears in the portrait badge. It is separate from the professional `role` and `skills`. When absent, the badge is omitted. Skills belong on the member detail page rather than the directory card.

The canonical prop contracts are in `src/shared/components/card-contracts.ts`. The relevant feature owners retain responsibility for the implementations and appearance of shared cards:

- `MemberCard` (B): member; name, role, optional project responsibility, biography, social links and link to `/team/:slug`.
- `ProjectCard` (C): project and its contributing members; cover or placeholder, summary, up to seven tags, member links and link to `/projects/:id`. Overflow tags use an accessible ellipsis link to the detail page. The shared `ProjectTags` component displays all tags unless a preview limit is explicitly supplied; the detail page remains unlimited. Tag links navigate to the project list with the corresponding URL filter.
- `ArticleCard` (D): article and its author; summary, author, date and link to `/blog/:slug`.

Cards receive props instead of importing datasets directly. The consuming page prepares the data. Do not nest individual links inside a parent link.

### Home integration and transitional adapters

- Home's `TeamPreview.tsx` and the Team directory use the canonical `src/shared/components/MemberCard.tsx` and its CSS Module. Home passes canonical member records, not the presentation model.
- `ProjectsShowcase.tsx` uses `src/shared/prism-design/components/cards/ProjectCard.tsx` with adapted project records; the project feature retains its canonical card. Member Resume also retains its own project preview markup. Consolidate these consumers with the canonical shared ProjectCard in coordinated follow-up work; preserve canonical IDs, detail links, localization and context-specific layout requirements.
- `InsightsPreview.tsx` uses `src/shared/prism-design/components/cards/ArticleCard.tsx` with adapted article records. It renders all articles in a single carousel, preserves their publication ordering and links to canonical article slugs. The Blog feature retains its canonical card.
- An additional `prism-design/components/cards/MemberCard.tsx` remains in the current revision, including coverage in `prism-design/components/media/image-loading.test.tsx`. It is not the member card rendered by Home or Team.
- The design card adapters support lazy image loading by default, explicit loading/priority options and image fallback components. The critical Hero image uses its own loading policy. Do not request high fetch priority for every card or break source sets, sizes or alternative text.

The long-term target is one canonical shared component per card type, with visual variants agreed by the relevant owners. Sam's [PR #18 review](https://github.com/armin-panahi/PRISM4/pull/18#pullrequestreview-6236396371) records follow-up after merge: move image loading coverage to the canonical MemberCard, remove the extra design MemberCard, and consolidate Home project/article styling into the shared cards. Coordinate with package D on ArticleCard. This migration is not complete and must not be presented as a pre-merge requirement from that review.

## Styling and layout

- `src/shared/styles/tokens.css` remains the base token contract for existing features. The integrated visual system lives in `src/shared/prism-design/styles/{tokens,effects,prism}.css`.
- Tailwind utilities are compiled with the Vite plugin. Keep the explicit source scan in `prism.css` limited to the relevant Home and visual-system directories. The existing base styles remain in use; do not introduce a global reset that breaks other features.
- Limit global CSS to resets, tokens and shared elements. Scope feature styles with CSS Modules or specific class names. Use logical properties such as `margin-inline` and `padding-inline` for RTL support. Preserve focus-visible indicators.
- `src/shared/layouts/SiteLayout.tsx` owns the global page shell, single main outlet, Header, Footer and MobileBottomNav. It composes `DesignProviders`. Global visual components are implemented in `src/shared/prism-design/layouts`.
- For `/blog` and `/blog/:slug`, `BlogShell.tsx` and `BlogShell.module.css` provide the reading surface around the existing main/outlet. BlogShell does not render independent global navigation, a second main element or an independent full-viewport minimum height. Local article/page headings and semantic headers are not duplicate application navigation.
- The shared `.prism-layout` and `.prism-layout-body` flex rules manage viewport height and footer position, including short pages. Preserve the existing Blog content styles, responsive widths and reading surface.
- Each page has one h1, a skip link to the main content and heading focus after route changes. Hash targets (including `/#contact`) receive scroll and focus management; reduced-motion users must not be forced into smooth scrolling. Preserve route error handling and accessible names.
- Review token and shared prop changes with the owner and affected consumers.

### Language and theme

`src/shared/prism-design/layouts/DesignProviders.tsx` provides the prism i18n and theme contexts and the existing `LanguageContext` from `src/shared/layouts/language.ts`. Use `useI18n` and `useTheme` within the design system and `useEnglish` where existing features already consume the language context. Do not introduce another global provider or separate preference keys for Blog.

The `Dictionary` type in `src/shared/prism-design/i18n/types.ts` describes the `fa.ts` and `en.ts` dictionaries. Keep the keys and formatting placeholders aligned. The provider updates document language, direction, dark class and color scheme. The existing safe storage helpers use `prism4-lang` (`fa` or `en`, default `fa`) and `prism4-theme` (`dark` or `light`, default `dark`). Preferences still apply in memory when storage fails. The shared shell is bilingual; complete translation coverage of every feature and record is not implied by that contract.

### Contact form

`src/features/home/components/ContactForm.tsx` accepts an optional async `onSubmit(values)` callback. `ContactValues` and validation rules are in `src/features/home/utils/contactValidation.ts`. The form validates name, email and message, focuses the first invalid field, retains input, prevents duplicate submissions and provides localized feedback. Without the callback, a valid submission reports local validation only, not successful delivery. Formspree and any other delivery service are not configured by this revision. Preserve the viewport-aware loading and explicit focus/load action in `ContactSection.tsx` when integrating a real submission service later.

## Routing and ownership

Home, members, resumes, projects, project details, blog, article details and catch-all routes use the existing route tree. Unknown member slugs, project IDs or article slugs must retain feature-level not-found handling.

React Router uses Data Mode. Routes are in `src/app/router/routes.tsx`; RouterProvider is in `src/App.tsx`. Shared modules do not depend on features or app. Unexpected-error pages do not expose internal error details. A test requiring the production route tree belongs at the app layer, as in `src/app/router/SiteLayout.integration.test.tsx`.

Package C search matches text in a project's title or summary and ignores letter case. The filter accepts one member ID and zero or more tags. Selecting a member limits results to projects that include that member. Selecting tags limits results to projects that include every selected tag (AND), ignoring letter case. When both filters are active, a project must satisfy both. An empty member selection or tag list leaves that filter inactive.

The projects page uses `q` for search text, `member` for a member slug and one `tag` parameter per selected tag. For example, `?tag=HTML&tag=CSS` matches projects containing both tags. The page resolves the member slug to an ID. Search typing replaces the current history entry. Changing the member or selected tags adds a history entry. The tag search box searches the complete tag collection locally and shows at most six options, prioritizing an exact match when searching and selected tags when the search is empty. Selected tags stay active even when their switches are hidden. The six-option limit applies to presentation, not the number of active URL filters.

The Projects list uses a sticky desktop filter sidebar and a responsive, in-flow filter disclosure below 1024px or at viewport heights of 596px and below. Narrow and short layouts adapt control widths, split filter groups and paginate the bounded tag options when needed. There is no nested panel scrollbar; content that cannot fit uses normal page scrolling. The collapsed toolbar hides on downward scrolling and reveals on a short upward gesture, remains visible near the page top and while open or focused, and supports Escape, focus restoration and reduced motion. The controls share the same URL-backed state.

The Projects list uses the shared content width on desktop and aligns the responsive disclosure with the Navbar frame from its tablet breakpoint. Cards use centered tracks of up to 22rem, a consistent 16:7 cover ratio and equal heights within each visual row. CSS subgrid aligns internal sections and full-width dividers when supported; the Flexbox fallback retains a usable layout. The consuming page owns grid tracks and placement. Shared card consumers are not required to use the Projects list grid.

## Verification and performance contract

The current verification commands and test locations are documented in [CONTRIBUTING.md](../CONTRIBUTING.md#local-verification-and-ci). Keep the existing Vitest and Node blog test scripts until package C coordinates their consolidation. The integration tests cover the real route tree, shared layout, language/theme persistence and navigation behavior; they do not prove all visual states in a real browser.

`vite.config.ts` enables the production manifest and separate Rolldown vendor groups. Build before running `node scripts/report-bundle.mjs`. The script reports entry JS/CSS and static imports, deduplicated, in raw and gzip kB. It excludes dynamic chunks, images, fonts and actual network/cache effects. Do not treat smaller individual chunks as proof of a smaller initial download or a measured Lighthouse improvement.

## Deployment and package D

- Browser routing needs an SPA fallback to index.html on the host; otherwise nested-route reloads can return hosting 404s.
- Router basename uses Vite BASE_URL. If GitHub Pages is selected, D must configure and test the base path and fallback.
- Dockerfile, hosting configuration and production deployment from main remain D responsibilities; verify their delivery separately from this Home integration PR.
- A client-rendered 404 on static hosting does not necessarily return HTTP status 404.

References: [React Router routing](https://reactrouter.com/start/data/routing) and [error boundaries](https://reactrouter.com/how-to/error-boundary).

Articles may include an optional `codeExample` with a plain-text caption and code string. The detail page displays it after the paragraphs in a left-to-right code block.

### Structured article sections

Articles may include optional `sections` after their introductory `paragraphs`. Each section has a unique, stable `id`, a `title` rendered as an h2, and plain-text `paragraphs`. Existing articles without sections keep their original layout. When providing an English translation for a structured article, include translated sections with the same IDs. No raw HTML or Markdown is rendered.

Articles may provide optional reference sources with a descriptive title and an HTTPS URL. The detail page renders reference links after the body. Sources are shared across translations.

## Blog integration with Package A and member resumes

Package A owns Navbar, Footer, MobileBottomNav, theme, and language preferences. Both routed and pre-rendered blog pages use the shared SiteLayout and DesignProviders introduced through PR #18. BlogShell owns only the blog reading surface and does not render independent navigation, providers, or a second main element.

The blog owns its listing, article body, byline, and reading suggestions. Production static pages are generated after the Vite build using its manifest and load the shared React application for navigation, language switching, and theme preferences.

Member pages can pass showAuthor={false} to ArticleCard to hide the author link and avatar while retaining the date and topic tags. The default is true.

Production defaults to the domain root. Set PRISM_BASE_PATH=/PRISM4/ before building for a subdirectory. Serve generated article and listing HTML before falling back to the SPA index.html for unknown navigation URLs. The router renders NotFoundPage for a missing article. On GitHub Pages, publish a copy of the built index.html as 404.html so deep links receive the SPA at their original URL. The host may return HTTP 404 for that fallback. A live deployment still requires verification on its selected host.

## Blog rendering and performance decisions

- Static blog pages use the shared SiteLayout and DesignProviders.
- Persian is the default pre-rendered language. English is available through the shared client-side language switch.
- Static HTML is generated with renderToStaticMarkup. The client uses createRoot rather than hydrateRoot.
- Hydration was evaluated but deferred because it requires matching server and client markup, locale, theme and initial state.
- An earlier route-level code splitting experiment reduced initial static JavaScript from 702.63 kB to 617.79 kB but required additional asynchronous coordination in integration tests. That experiment was reverted. These historical measurements do not represent the current implementation.
- Static CSS is collected recursively from the Vite manifest entry, including static and dynamic imports. This ensures lazy-loaded blog styles are included, although styles from other features may also be collected.
- Static asset references are validated against the production output.
- JSDOM instances are closed after verification.
- Back button standardization is tracked separately in issue #25.

### Font verification

The Vazirmatn subset is 64,516 bytes compared with the original 111,152 bytes.

The verification script checks character coverage, unicode-range compatibility and variable font axes.

Run:

    python -m pip install "fonttools[woff]==4.69.1"
    python scripts/verify-fonts.py

Shared font loading was also tested across Home, Team, Projects and Blog in both languages.

### Lighthouse baseline

Local production preview, mobile Lighthouse 13.7.0:

| Category       | Score |
| -------------- | ----: |
| Performance    |    61 |
| Accessibility  |   100 |
| Best Practices |   100 |
| SEO            |   100 |

Reproduce using:

    npm run build
    npm run preview -- --host 127.0.0.1 --port 4173 --strictPort

In a separate terminal:

    npx --yes lighthouse@13.7.0 http://127.0.0.1:4173/blog/ --output=json --output-path=./lighthouse-blog-mobile.json --chrome-flags="--headless"

The performance target has not been achieved. Final measurement is pending CI/CD integration.

### Reproducing the font subset

Use FontTools with WOFF2 support and the unicode-range defined for
Vazirmatn-fa-en.woff2 in src/index.css.

    python -m fontTools.subset public/fonts/vazirmatn/Vazirmatn-variable.woff2 --unicodes="U+0000-007F,U+00A0-00BB,U+060C,U+061B,U+061F,U+0621-063A,U+0640-065F,U+0660-066D,U+0670,U+067E,U+0686,U+0698,U+06A9,U+06AF,U+06BE-06C2,U+06CC,U+06F0-06F9,U+2000-206F,U+2190-2199,U+25B3,U+2630,U+263C,U+263E" --layout-features="*" --flavor=woff2 --output-file=Vazirmatn-subset-candidate.woff2

This command documents a candidate regeneration procedure.
Byte-for-byte equivalence with the committed subset has not been verified.
Validate coverage and font axes before replacing the existing font.
