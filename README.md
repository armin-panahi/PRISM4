# PRISM4

A four-person frontend bootcamp capstone. This repository provides the Home experience, shared design system, bilingual layout foundation, routing scaffolds, and test setup; feature subpages for Team, Projects, and Blog remain scaffolds for their respective package owners.

## Getting started

Install Node.js 24 and npm. The Node.js major version is recorded in `.nvmrc`.

```sh
git clone https://github.com/armin-panahi/PRISM4.git
cd PRISM4
git switch features
npm ci
npm run dev
```

| Command                | Purpose                                                     |
| ---------------------- | ----------------------------------------------------------- |
| `npm run dev`          | Start the development server                                |
| `npm run typecheck`    | Check TypeScript                                            |
| `npm run lint`         | Run ESLint                                                  |
| `npm run format`       | Format files                                                |
| `npm run format:check` | Check formatting                                            |
| `npm run test:run`     | Run Vitest unit and integration tests                       |
| `npm run build`        | Generate the production build in dist                       |
| `npm run preview`      | Preview the production build locally                        |
| `npm run check`        | Run formatting, lint, type checks, unit tests and build     |

## Branch workflow

Create task branches from `features` and target `features` in development PRs. Release PRs go from `features` to `main`. Production deployment uses `main`. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Structure and ownership

- `src/app`: application composition, routing and providers; package B.
- `src/features/home`: home page and team identity; package A.
- `src/features/team`: members and resumes; package B.
- `src/features/projects`: projects, search and filters; package C.
- `src/features/blog`: blog; package D.
- `src/shared`: models, shared datasets, selectors, reusable cards, layout and base tokens.
- `public/resumes`: real member PDFs only; do not add fabricated resumes.

See [startup tasks](docs/STARTUP.md), [decisions](docs/DECISIONS.md) and [shared contracts](docs/CONTRACTS.md).

## Team responsibilities

Assignments describe ownership, not completed contributions. Each member must add links to their actual PRs. Latin spellings of member names should be confirmed by the members.

| Member | Package | Name                     | Scope                                                                | PRs     |
| ------ | ------- | ------------------------ | -------------------------------------------------------------------- | ------- |
| 1      | A       | Arman Gholamali          | Home, design system, layout and theme                                | Pending |
| 2      | B       | Armin Panahi (team lead) | Team, resumes, routing, 404 and print resumes                        | Pending |
| 3      | C       | Sam Ghorbani             | Projects, search, filters, Vitest setup and optional command palette | Pending |
| 4      | D       | Amirhossein Feizi        | Blog, Docker, CI, deployment and Lighthouse coordination             | Pending |

## Delivery status

- Live site: not deployed.
- Four resume PDFs and four articles: not added.
- React Router: installed with `/` integrated for Home, section/detail route scaffolds, and 404 handling for unknown routes and entities.
- Data models, card contracts and base styles: proposed implementation awaiting team review.
- CI: configured; verify the GitHub run after pushing.
- Docker and deployment: initial package D tasks.
- Final deadline: unspecified in the original brief; confirm with the mentor.

Required features include home, member list, shared resume template, project list and details, blog list and details, 404 handling, responsive layouts, accessibility and shareable URL filters. Each member provides one article of about 250 words and their own resume PDF.

The hero slider is a team choice. Dark mode, print resumes, Vitest, command palette, bilingual support, extra articles and Lighthouse scores are bonus work, not substitutes for core requirements.
