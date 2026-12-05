# Article ideas

## How can a member filter accidentally undo a search?

Sam's idea from package C development. Compare `projectsForMember(id)`, which reads the full project collection, with `filterProjectsByMember(searchedProjects, id)`, which narrows the list it receives.

For a walkthrough, use two example projects with the same contributor and only one title matching `shop`. Show which projects appear after applying the search and then each member filter. Use the result to explain why the full collection suits a resume while the search page needs to preserve earlier selections.

Code references: [shared selector](../src/shared/data/selectors.ts) and [project filters](../src/features/projects/search-projects.ts).
