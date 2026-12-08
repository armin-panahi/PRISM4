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

