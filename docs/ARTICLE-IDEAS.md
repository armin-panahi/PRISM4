# Article drafts

## Sam - A1: How can a member filter accidentally undo a search?

While working on the projects page, I wondered why I needed `filterProjectsByMember` when we already had `projectsForMember`. Both check whether a member worked on a project. The difference is which list they start with.

Say I have two projects and only one matches the search term `shop`. If I call `projectsForMember(myId)` after searching, it starts with the full project list and returns both projects. That's exactly what I want on my resume. On the projects page, I pass the search results to `filterProjectsByMember` so the result still matches what I typed.

Code references: [shared selector](../src/shared/data/selectors.ts) and [project filters](../src/features/projects/search-projects.ts).

## Sam - A2: When should a URL filter replace a browser history entry?

I wanted the search box to update the URL as I typed. If each change added a history entry, pressing Back after typing `shop` would take me through `sho`, `sh` and `s`. Passing `{ replace: true }` to React Router's `setSearchParams` keeps the latest query in the current entry.

Choosing a team member felt different. If I search for `shop` and then select a member, I want one press of Back to undo that selection while keeping `shop` in the box. So the member filter adds a history entry. Reload works in both cases because the page reads the current values from the URL.

Code reference: [projects list page](../src/features/projects/pages/ProjectsListPage.tsx).
