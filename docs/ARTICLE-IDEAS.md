# Article drafts

## Sam - A1: How can a member filter accidentally undo a search?

While working on the projects page, I wondered why I needed `filterProjectsByMember` when we already had `projectsForMember`. Both check whether a member worked on a project. The difference is which list they start with.

Say I have two projects and only one matches the search term `shop`. If I call `projectsForMember(myId)` after searching, it starts with the full project list and returns both projects. That's exactly what I want on my resume. On the projects page, I pass the search results to `filterProjectsByMember` so the result still matches what I typed.

Code references: [shared selector](../src/shared/data/selectors.ts) and [project filters](../src/features/projects/search-projects.ts).

## Sam - A2: When should a URL filter replace a browser history entry?

I wanted the search box to update the URL as I typed. If each change added a history entry, pressing Back after typing `shop` would take me through `sho`, `sh` and `s`. Passing `{ replace: true }` to React Router's `setSearchParams` keeps the latest query in the current entry.

Choosing a team member felt different. If I search for `shop` and then select a member, I want one press of Back to undo that selection while keeping `shop` in the box. So the member filter adds a history entry. Reload works in both cases because the page reads the current values from the URL.

Code reference: [projects list page](../src/features/projects/pages/ProjectsListPage.tsx).

## Sam - A3: How can CSS scroll snapping align sections without trapping the reader?

I wanted the Home page to stop at the start of each section rather than halfway through one. The challenge was that a fixed header takes up part of the viewport, while some sections contain more content than fits on a small screen. I also needed normal scrolling on the other pages and a way to reach the footer.

The solution uses the document itself as the scroll container. With `html:has(.prism-home-main)`, snapping applies only on Home. Each section uses `scroll-snap-align: start` and a scroll margin equal to the shared header height, so its top lands below the header rather than underneath it. The footer has its own end-aligned snap point.

On viewports at least 768px wide and 700px high, `scroll-snap-type: y mandatory` and `scroll-snap-stop: always` keep vertical scrolling aligned to section boundaries. On smaller screens, `y proximity` allows the reader to scroll through longer sections instead of forcing every stop to a boundary. Snapping is disabled for reduced-motion preferences. The existing viewport-based minimum section heights let content grow naturally, and horizontal card carousels retain their own scrolling behavior.

The article can compare a naive full-page snap implementation with the final responsive approach, using before-and-after scroll positions below the header and checking footer access, mobile reading, keyboard navigation and nested carousels.

Code references: [shared layout and snapping rules](../src/shared/prism-design/styles/prism.css), [header height and scrollbar tokens](../src/shared/prism-design/styles/tokens.css), and [Home viewport styles](../src/features/home/pages/HomeViewport.css).

## Sam - A4: How can View Transitions prevent abrupt jumps between React routes?

While refining Home, I noticed that navigating from a lower section to another page could cause a visible jump. The outgoing page disappeared while the document was still scrolled down, and the destination then reset its scroll position.

I introduced a shared RouteLink that opts into React Router's View Transition support for pathname changes. A short 220ms crossfade connects the old and new views, while SiteLayout resets the destination scroll position in a layout effect before the browser paints and preserves heading focus without additional scrolling.

The transition is skipped for hash links, query-only filter updates, reduced-motion preferences and browsers without View Transition support. Existing Home scroll snapping remains unchanged. The article can compare a plain scroll reset with the crossfade approach and discuss browser support, accessibility and navigation from a deeply scrolled page.

Code references: [RouteLink](../src/shared/components/RouteLink.tsx), [SiteLayout](../src/shared/layouts/SiteLayout.tsx), [transition styles](../src/shared/prism-design/styles/prism.css), and [navigation tests](../src/shared/components/RouteLink.test.tsx).
