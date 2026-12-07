# Shared foundation contracts

Status: an executable proposal for development. Team approval has not been recorded.

## Models and relationships

TypeScript source: `src/shared/types/content.ts`.

- Member: stable id, unique URL slug, name, role, biography, skills, experience, education, links and an optional PDF path until the actual file is ready.
- Project: unique URL id, title, summary, problem, solution, learnings, tags and memberIds. Every memberId must reference an existing member. Final delivery requires at least one of links.live or links.repository.
- Article: unique slug, title, summary, existing authorId, ISO date such as YYYY-MM-DD, tags and plain-text paragraphs. Do not render raw HTML. Coordinate any move to Markdown with D.
- Resolve author and contributor names from members rather than duplicating them. Shared selectors find entities and each member's content.
- Production arrays are intentionally empty. Do not insert fabricated names, resumes or sample identities. Missing records produce detail-page 404s.
- Route slugs and ids should be short, stable and contain lowercase Latin letters, numbers and hyphens. Member ids are independent of slugs. Record personal details only from information provided by members.
- resumePdf points to a real file under `public/resumes`. All four members need one for final delivery. Never display a download link to a nonexistent PDF.

## Card contracts

Member's optional `projectRole` describes responsibility within PRISM4 and appears in the portrait badge. It is separate from the professional `role` and `skills`. When absent, the badge is omitted. Skills belong on the member detail page rather than the directory card.

Source: `src/shared/components/card-contracts.ts`. Only props are defined; the feature owners retain responsibility for full implementations and appearance.

| Card        | Input                                | Owner | Expected behavior                                                                            |
| ----------- | ------------------------------------ | ----- | -------------------------------------------------------------------------------------------- |
| MemberCard  | member                               | B     | Name, role, optional project responsibility, biography, social links and link to /team/:slug |
| ProjectCard | project and its contributing members | C     | Summary, tags, member links and link to /projects/:id                                        |
| ArticleCard | article and its author               | D     | Summary, author, date and link to /blog/:slug                                                |

Cards receive props instead of importing datasets directly. The consuming page prepares the data. Home will reuse these cards. Do not nest individual links inside a parent link.

## Styling and layout

- Use the current plain CSS and variables in `src/shared/styles/tokens.css` as a neutral foundation, not a final design commitment.
- Limit global CSS to resets, tokens and shared elements. Scope feature styles with CSS Modules or specific class names.
- Use logical properties such as margin-inline and padding-inline for RTL support. Preserve focus-visible indicators.
- SiteLayout provides a temporary header, wrapping navigation, main and footer. A owns the final design and collapsible mobile navigation.
- Each page has one h1, a skip link and heading focus after route changes.
- Review token and shared prop changes with the owner and affected consumers.

## Routing and ownership

Home, members, resumes, projects, project details, blog, article details and catch-all routes exist. Detail scaffolds display the record title or 404; they are not complete product features.

React Router uses Data Mode. Routes are in `src/app/router/routes.tsx`; RouterProvider is in `src/App.tsx`. Shared modules do not depend on features or app. Unexpected-error pages do not expose internal error details.

Package C search matches text in a project's title or summary and ignores letter case. The filter accepts one member ID and zero or more tags. Selecting a member limits results to projects that include that member. Selecting tags limits results to projects with at least one matching tag, ignoring letter case. When both filters are active, a project must satisfy both. An empty member selection or tag list leaves that filter inactive.

The projects page uses `q` for search text, `member` for a member slug and one `tag` parameter per selected tag. For example, `?tag=HTML&tag=CSS` matches projects with either tag. The page resolves the member slug to an ID. Search typing replaces the current history entry. Changing the member or selected tags adds a history entry. The tag search box narrows the checkbox options locally. Selected tags stay active even when their checkboxes are hidden by that search.

## Deployment and package D

- Browser routing needs an SPA fallback to index.html on the host; otherwise nested-route reloads can return hosting 404s.
- Router basename uses Vite BASE_URL. If GitHub Pages is selected, D must configure and test the base path and fallback.
- Dockerfile, hosting configuration and production deployment from main remain D tasks, not completed setup work.
- A client-rendered 404 on static hosting does not necessarily return HTTP status 404.

References: [React Router routing](https://reactrouter.com/start/data/routing) and [error boundaries](https://reactrouter.com/how-to/error-boundary).

Articles may include an optional 'codeExample' with a plain-text caption and code string. The detail page displays it after the paragraphs in a left-to-right code block.

### Structured article sections

Articles may include optional `sections` after their introductory `paragraphs`. Each section has a unique, stable `id`, a `title` rendered as an h2, and plain-text `paragraphs`. Existing articles without sections keep their original layout. When providing an English translation for a structured article, include translated sections with the same IDs. No raw HTML or Markdown is rendered.

Articles may provide optional reference sources with a descriptive title and an HTTPS URL. The detail page renders reference links after the body. Sources are shared across translations.

## Blog integration with Package A and member resumes

Package A owns Navbar, Footer, MobileBottomNav, theme, and language preferences. The proposed integration point in PR #6 is RootLayout. Once its SSR-compatible layout is available on features, render the routed and static blog through the same shared layout with one main outlet. The blog owns its list, article body, byline and reading suggestions. BlogShell is the interim adapter on features. Package A confirmation is pending on PR #14.

Member pages can pass showAuthor={false} to ArticleCard to hide the author link and avatar while retaining the date and topic tags. The default is true.

Production defaults to the domain root. Set PRISM_BASE_PATH=/PRISM4/ before building for a subdirectory. Serve generated article and listing HTML before falling back to the SPA index.html for unknown navigation URLs. The router renders NotFoundPage for a missing article. On GitHub Pages, publish a copy of the built index.html as 404.html so deep links receive the SPA at their original URL. The host may return HTTP 404 for that fallback. A live deployment still requires verification on its selected host.
