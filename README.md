# PRISM4

A four-person frontend bootcamp capstone. This repository currently provides the shared development foundation; product features are still scaffolds.

## Getting started

These instructions apply after the setup PR is merged into `features`. Until then, use the setup branch containing these files.

Install Node.js 24 and npm. The Node.js major version is recorded in `.nvmrc`.

```sh
git clone https://github.com/armin-panahi/PRISM4.git
cd PRISM4
git switch features
npm ci
npm run dev
```

| Command                | Purpose                                     |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Start the development server                |
| `npm run typecheck`    | Check TypeScript                            |
| `npm run lint`         | Run ESLint                                  |
| `npm run format`       | Format files                                |
| `npm run format:check` | Check formatting                            |
| `npm run build`        | Generate the production build in dist       |
| `npm run preview`      | Preview the production build locally        |
| `npm run check`        | Run formatting, lint, type checks and build |

## Branch workflow

Create task branches from `features` and target `features` in development PRs. Release PRs go from `features` to `main`. Production deployment uses `main`. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Structure and ownership

- `src/app`: application composition, routing and providers; package B.
- `src/features/home`: home page and team identity; package A.
- `src/features/team`: members and resumes; package B.
- `src/features/projects`: projects, search and filters; package C.
- `src/features/blog`: blog; package D.
- `src/shared`: models, empty datasets, selectors, card contracts, layout and base tokens.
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
- React Router: installed with initial routes, temporary layout and 404 handling.
- Data models, card contracts and base styles: proposed implementation awaiting team review.
- CI: configured; verify the GitHub run after pushing.
- Docker and deployment: Nginx container checks and the GitHub Pages release workflow are tracked in [PR #19](https://github.com/armin-panahi/PRISM4/pull/19). Pages activation and the first release are pending.
- Final deadline: unspecified in the original brief; confirm with the mentor.

Required features include home, member list, shared resume template, project list and details, blog list and details, 404 handling, responsive layouts, accessibility and shareable URL filters. Each member provides one article of about 250 words and their own resume PDF.

The hero slider is a team choice. Dark mode, print resumes, Vitest, command palette, bilingual support, extra articles and Lighthouse scores are bonus work, not substitutes for core requirements.

## Production deployment

GitHub Pages serves the production build from main. A repository admin must set Settings → Pages → Build and deployment → Source to GitHub Actions. The expected project URL is https://armin-panahi.github.io/PRISM4/. The first production release requires the reviewed features-to-main release PR.

CI builds the app with its repository base path, checks compiled assets, and packages dist as a Pages artifact. The container job independently tests Nginx at the domain root. Publishing requires both jobs to pass. Use the CI workflow's manual run on main to redeploy. To roll back, revert the release change on main through review and deploy the resulting commit.

Pages serves 404.html for an unmatched deep link. That file boots the router at the original URL (including its query). Known prerendered pages take precedence. An SPA route can therefore render correctly on direct entry even when Pages returns HTTP 404. After release, verify a direct visit and reload for /team, /projects, and /blog, switch language and theme, and open an unknown route.

### Preview release gate

Before releasing to main, build an integration revision containing the resume generator and static blog renderer. Run validation and TypeScript, generate the four resume PDFs, build Vite with its manifest, then render the static blog from that manifest. Install Chromium from the locked Playwright dependency before the build. The Docker browser and its system libraries live in the Node build stage.

Run the Vercel preview workflow on that revision after the workflow is available on the default branch. Configure VERCEL_TOKEN, VERCEL_ORG_ID, and VERCEL_PROJECT_ID in the preview environment. The workflow builds on Ubuntu and sends prebuilt static output to Vercel. Use a publicly readable preview for the download test. Verify all four downloaded PDFs against the generated bytes before approving release.
