# C - Projects

Owner: Sam Ghorbani, member 3 / package C.

Project list, details, search and URL filters. Additional responsibilities: Vitest setup and optional command palette. Coordinate routing infrastructure with package B.

## Implementation

- `pages/ProjectsListPage.tsx` and its CSS Module own the responsive results grid, page heading and filter layout. `components/ProjectFilterDrawer.tsx` implements the scroll-aware in-flow disclosure used on narrower or shorter viewports.
- `hooks/useProjectFilters.ts` owns the URL-backed search, member and tag state. `projects-filters.ts` provides pure search/filter functions: selected tags use AND matching, while tag-option search displays at most six matches from the full collection.
- `pages/ProjectDetailPage.tsx` owns the project overview, links, complete tags, case study timeline and contributor carousel. Unknown IDs use the shared not-found page.
- Reusable `ProjectCard` and `ProjectTags` components and their CSS Modules live in `src/shared/components`. The list limits card previews to seven tags and uses an ellipsis link for overflow. Consumers provide canonical content through props; grid placement belongs to each consuming page.

See [shared contracts](../../../docs/CONTRACTS.md) for filter semantics, card ownership and responsive behavior. Home now consumes the same canonical ProjectCard, limiting its preview to six records without affecting this directory. The shared card uses one branded fallback cover, aligned contributor rows, a truncated single-line title, independent repository/live icons and consistent responsive typography. Final content, coordinated bilingual support, Member Resume card adoption and optional command palette work remain follow-up tasks.
