# Shared foundation contracts

Status: implemented contracts for development and review on `fix/home-layout` through `a00a846` (2026-12-09), including Armin Panahi's PR #18 integration of Arman Gholamali's original PR #17 design and Sam Ghorbani's subsequent shared UI changes. Final team-wide contract approval has not been recorded.

## Models and relationships

TypeScript source: `src/shared/types/content.ts`. Canonical records and selectors live in `src/shared/data`. Keep these as the single source of truth for the feature pages and Home previews.

- Member: stable id, unique URL slug, name, role, biography, skills, experience, education, links and an optional PDF path until the actual file is ready, and a required `available: boolean` flag for collaboration status.
- Project: unique URL id, title, summary, problem, solution, learnings, tags and memberIds. Every memberId must reference an existing member. Final delivery requires at least one of links.live or links.repository.
- Article: unique slug, title, summary, existing authorId, ISO date such as YYYY-MM-DD, tags and plain-text paragraphs. Do not render raw HTML. Coordinate any move to Markdown with D.
- Resolve author and contributor names from members rather than duplicating them. Shared selectors find entities and each member's content.
- Use actual member, project and article records. Do not insert fabricated names, resumes or sample identities. The canonical project collection contains real repository-backed records in every environment. Keep any future development-only fixtures separate from published production content. Missing records produce detail-page 404s.
- Route slugs and ids should be short, stable and contain lowercase Latin letters, numbers and hyphens. Member ids are independent of slugs. Record personal details only from information provided by members.
- resumePdf points to a real file under `public/resumes`. All four members need one for final delivery. Never display a download link to a nonexistent PDF.

`src/shared/prism-design/types/index.ts` defines presentation models for the integrated visual system. `src/shared/prism-design/hooks/useContent.ts` adapts canonical members for the Home Hero; the Home card sections use canonical records directly. These presentation types and dictionaries do not replace the canonical models or establish a second source of content. Do not add independent fake records to fill empty states.

## Card contracts

Member's optional `projectRole` describes responsibility within PRISM4 and remains in the shared dataset. It is separate from the professional `role`, `skills` and required `available` flag. The canonical member card shows the availability badge in the portrait position when `member.available` is true. Member resumes show the same localized availability badge in the portrait position and near the PDF download. When false, all availability badges for that member are omitted. The directory filter must read the same canonical flag, without duplicating status in component state. Skills belong on the member detail page rather than the directory card.

The canonical prop contracts are in `src/shared/components/card-contracts.ts`. The relevant feature owners retain responsibility for the implementations and appearance of shared cards:

- `MemberCard` (B): member; name, role, collaboration availability, biography, social links and link to `/team/:slug`.
- `ProjectCard` (C): project and its contributing members; authentic cover or common branded placeholder, single-line title with ellipsis, summary, up to seven tags, member links and link to `/projects/:id`. Reserve two contributor rows and align the contributor divider; repository and live icons appear only when their URLs exist. The whole card responds visually to hover, but the overview, contributors, tags and external actions retain independent link targets. Overflow tags use an accessible ellipsis link to the detail page. The shared `ProjectTags` component displays all tags unless a preview limit is explicitly supplied; the detail page remains unlimited. Tag links navigate to the project list with the corresponding URL filter.
- `ArticleCard` (D): article and its author; cover, title, muted summary, author, date, one preview tag and link to `/blog/:slug`. Author navigation remains independent of the article link.

Cards receive props instead of importing datasets directly. The consuming page prepares the data. Do not nest individual links inside a parent link.

### Home integration

- Home's Team, Projects and Insights sections use the canonical shared MemberCard, ProjectCard and ArticleCard respectively, passing canonical records and resolving contributors or authors by ID. The three transitional design-system card implementations and the project/article presentation adapters have been removed.
- Home retains its responsive member rail and separate horizontal carousels for projects (first six in canonical order) and articles (up to six newest by publication date). The full directories and Hero counts are not limited. Project cards are constrained to the standard 22rem track width. Carousel navigation appears above cards, centered between the heading and full-list action on desktop and on a separate row on narrower screens. Carousel wrappers own placement; the shared card prop contracts are unchanged.
- Non-critical canonical card images load lazily. MemberCard supports explicit eager/high-priority loading for critical portraits. The Hero retains its own image loading policy and presentation model. Tests for canonical card image loading replace those for the deleted design adapters; independent image utilities retain their coverage.
- Member Resume still has its own project preview markup. Its migration and application-wide localization remain coordinated follow-up work. Shared card implementations remain owned by the relevant feature owners.

## Styling and layout

- `src/shared/styles/tokens.css` remains the base token contract for existing features. The integrated visual system lives in `src/shared/prism-design/styles/{tokens,effects,prism,page-backdrop}.css`. Shared light-theme tokens and component overrides distinguish surfaces, borders, tags and controls; interior routes use the same gradient and 56px Hero grid in both themes.
- Tailwind utilities are compiled with the Vite plugin. Keep the explicit source scan in `prism.css` limited to the relevant Home and visual-system directories. The existing base styles remain in use; do not introduce a global reset that breaks other features.
- Limit global CSS to resets, tokens and shared elements. Scope feature styles with CSS Modules or specific class names. Use logical properties such as `margin-inline` and `padding-inline` for RTL support. Preserve focus-visible indicators.
- `src/shared/layouts/SiteLayout.tsx` owns the global page shell, single main outlet, Header, Footer and MobileBottomNav. It composes `DesignProviders`. Global visual components are implemented in `src/shared/prism-design/layouts`.
- For `/blog` and `/blog/:slug`, `BlogShell.tsx` and `BlogShell.module.css` provide the reading surface around the existing main/outlet. BlogShell does not render independent global navigation, a second main element or an independent full-viewport minimum height. Local article/page headings and semantic headers are not duplicate application navigation.
- The shared `.prism-layout` and `.prism-layout-body` flex rules manage viewport height and footer position, including short pages. Preserve the existing Blog content styles, responsive widths and reading surface.
- Each page has one h1, a skip link to the main content and heading focus after route changes. Hash targets (including `/#contact`) receive scroll and focus management; reduced-motion users must not be forced into smooth scrolling. Preserve route error handling and accessible names.
- ProjectCard and ArticleCard define their own responsive typography (desktop titles 1.15rem; mobile titles 1rem) and localized font families. Keep font size, weight, line height and byline/contributor typography independent of route-specific placement. Home may compact card padding and cover ratios without introducing typography overrides.
- Home sections use a minimum height equal to the available viewport below the header, with room for mobile navigation and natural content growth. Document-level snap points are scoped to Home; use proximity on small screens, mandatory at 768px by 700px and larger when motion is allowed, and none for reduced motion. Interior routes scroll normally.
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

The current verification commands and test locations are documented in [CONTRIBUTING.md](../CONTRIBUTING.md#local-verification-and-ci). Keep the existing Vitest and separate Node blog and resume test scripts until package C coordinates their consolidation. The integration tests cover the real route tree, shared layout, language/theme persistence and navigation behavior; they do not prove all visual states in a real browser.

`vite.config.ts` enables the production manifest and separate Rolldown vendor groups. Build before running `node scripts/report-bundle.mjs`. The script reports entry JS/CSS and static imports, deduplicated, in raw and gzip kB. It excludes dynamic chunks, images, fonts and actual network/cache effects. Do not treat smaller individual chunks as proof of a smaller initial download or a measured Lighthouse improvement.

## Deployment and package D

- Browser routing needs an SPA fallback to index.html on the host; otherwise nested-route reloads can return hosting 404s.
- Router basename uses Vite BASE_URL. If GitHub Pages is selected, D must configure and test the base path and fallback.
- Dockerfile and deployment verification are implemented on separate PR #19; static blog generation and reading improvements are on PR #21. They are not integrated into this branch. Production deployment from main remains D responsibility; verify the combined build pipeline, static blog CSS and browser checks after integration.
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
