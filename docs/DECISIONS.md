# Project decisions

## Implemented foundation

- Vite, React and TypeScript with strict explicitly enabled.
- npm and package-lock.json; install with `npm ci`.
- Node.js 24, recorded in `.nvmrc`.
- ESLint and Prettier. Prettier targets a print width of 100 by default and 200 for `.tsx` files to keep nested JSX more compact. See [Contributing](../CONTRIBUTING.md#code-formatting) for the editor and CI workflow.
- Four feature directories with a shared core.
- Temporary Persian pages for verifying the scaffold, not the final visual design.

## Confirmed team decisions

- Task branches start from `features` and target it in PRs. Release PRs go to `main`; production uses only `main`.
- CI targets both branches. The integration branch exists; branch protection and hosting configuration remain team tasks.
- React Router is installed with route scaffolds and 404 handling.
- Member 1 / A: Arman Gholamali owns Home, design system, layout and theme.
- Member 2 / B: Armin Panahi, team lead, owns Team, Resume, routing, 404 and optional print resumes.
- Member 3 / C: Sam Ghorbani owns Projects, search, filters, Vitest setup and optional command palette.
- Member 4 / D: Amirhossein Feizi owns Blog, Docker, CI, deployment and Lighthouse coordination.
- Repository documentation uses English. Product language is a separate decision. Confirm Latin name spellings with members.

## Decisions awaiting team agreement

| Topic                                  | Coordinator             | Expected outcome                                                  |
| -------------------------------------- | ----------------------- | ----------------------------------------------------------------- |
| Member / Project / Article             | B with everyone         | Fields, identifiers, relationships and clearly marked sample data |
| Design tokens and styling              | A                       | Colors, typography, spacing and UI contracts                      |
| Shared cards                           | A and the feature owner | Member, project and article card props                            |
| Vitest                                 | C                       | Setup and tests for important logic                               |
| Hosting                                | D                       | Vercel or GitHub Pages, including nested-route fallback           |
| Product language and bilingual support | Everyone                | Required scope versus bonus scope                                 |
| Reviews                                | Team lead with everyone | A teammate reviewer for each task                                 |

## Required routes

`/`, `/team`, `/team/:slug`, `/projects`, `/projects/:id`, `/blog`, `/blog/:slug` and 404 handling for unknown routes and entities.

Example filter URL: `/projects?q=shop&member=sara&tag=react`. This is a URL example, not a real member record. Finalize the member parameter with the data contract. Sharing, reload and Back/Forward must restore the same state.

## Proposed contracts

Models are in `src/shared/types/content.ts`, card props in `src/shared/components/card-contracts.ts`, and neutral tokens in `src/shared/styles/tokens.css`. These are reviewable proposals, not recorded team approval. See [CONTRACTS.md](CONTRACTS.md).

The current foundation uses CSS and CSS variables. CSS Modules are recommended for component styles; the final styling agreement remains pending. Package A owns final visual design.
