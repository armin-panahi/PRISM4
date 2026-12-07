# Shared foundation contracts

Status: an executable proposal for development. Team approval has not been recorded.

## Models and relationships

TypeScript source: `src/shared/types/index.ts`.

- Member: stable id, portrait variant, skills, optional social links, optional image, plus localized name, role, and bio keyed by id.
- Project: unique id/href, technologies, cover variant, optional image, plus localized title and summary keyed by id.
- Article: unique id/href, ISO date (`YYYY-MM-DD`), existing `authorId`, reading minutes, cover variant, optional image, plus localized title, excerpt, and category keyed by id.
- Resolve author and contributor names from shared members rather than duplicating them. Shared selectors find entities and handle empty production lists cleanly.
- Production project and article arrays are intentionally empty until real teammate entries are submitted. Do not insert fabricated names, resumes, projects, or articles. Missing records produce detail-page 404s.
- Route slugs and ids should be short, stable and contain lowercase Latin letters, numbers and hyphens. Record personal details only from information provided by members.
- Real resume PDFs belong under `public/resumes`. Never display a download link to a nonexistent PDF.

## Card contracts

Source: `src/shared/components/cards/`.

| Card        | Input                              | Owner | Expected behavior                                                    |
| ----------- | ---------------------------------- | ----- | -------------------------------------------------------------------- |
| MemberCard  | member                             | B     | Name, role, skills, optional social links and link to /team/:slug    |
| ProjectCard | project                            | C     | Title, summary, technologies and link to /projects/:id               |
| ArticleCard | article (with resolved author)     | D     | Title, excerpt, category, date, reading time, author and /blog/:slug |

Cards receive props instead of importing datasets directly. The consuming page or hook prepares the data. Home reuses these shared cards. Do not nest individual links inside a parent link.

## Styling and layout

- Design tokens live in `src/shared/styles/tokens.css`, base logical styles in `src/shared/styles/base.css`, and utility classes in `src/shared/styles/effects.css`.
- Use logical properties such as `margin-inline`, `padding-inline`, `ms-*`, `me-*`, `start-*`, and `end-*` for RTL/LTR support. Preserve `:focus-visible` indicators.
- `RootLayout` provides navigation, main landmark, footer, and bottom mobile navigation across routes.
- Each page has one `h1`, a skip link (`#main-content`), and accessible navigation landmarks.
- Review token and shared prop changes with the owner and affected consumers.

## Routing and ownership

Home (`/`), team list (`/team`), member details (`/team/:slug`), projects list (`/projects`), project details (`/projects/:id`), blog list (`/blog`), article details (`/blog/:slug`) and catch-all 404 routes exist. Detail scaffolds display the matched record title or 404; they are not full product features.

React Router uses `createBrowserRouter` in `src/app/router/index.tsx` and `RouterProvider` in `src/app/App.tsx`. Shared modules do not depend on features or app.

Proposed package C filter contract: `q` is search text, `member` is the member slug, and `tag` is the tag value. Remove empty parameters. C owns filtering and Back/Forward behavior.

## Deployment and package D

- Browser routing needs an SPA fallback to `index.html` on the host; otherwise nested-route reloads can return hosting 404s.
- Router basename uses Vite `BASE_URL`. If GitHub Pages is selected, D must configure and test the base path and fallback.
- Dockerfile, hosting configuration and production deployment from `main` remain D tasks, not completed setup work.
- A client-rendered 404 on static hosting does not necessarily return HTTP status 404.

References: [React Router routing](https://reactrouter.com/start/data/routing) and [error boundaries](https://reactrouter.com/how-to/error-boundary).
