# Contributing

## Branch workflow

`features` is the shared integration branch, created once from `main`. Create task branches from `features` and send development PRs to it. Release the integrated version through a PR from `features` to `main`. Production deployment uses `main`.

Every PR, including a release PR, requires review by another teammate and passing quality checks. Do not commit directly to shared branches.

### Initial integration branch setup

The following commands are for team members to run. The assistant only edits files and runs checks unless a specific Git operation is explicitly requested. Preserve local work and inspect the working tree before switching branches.

Run this only if `features` has not already been created:

```sh
git switch main
git pull --ff-only
git switch -c features
git push -u origin features
```

### Starting a task

```sh
git fetch origin
git switch features
git pull --ff-only
git switch -c feat/team-resume
npm ci
# Implement and verify the change.
npm run check
# Example: stage only the team feature files changed for this task.
git add src/features/team/
git diff --cached --stat
git diff --cached
git commit -m "feat: describe the change"
git push -u origin feat/team-resume
```

Adjust the example staging path to match your task. Explicitly add any related shared files or lockfile changes, and review the staged diff before committing.

Set the PR base to `features`. Example branches include `feat/home`, `feat/team-resume`, `feat/projects` and `feat/blog`. Keep PRs focused and reviewable. Create a fresh branch from the latest integration branch for the next task. Commit lockfile updates with dependency changes.

For review fixes to an existing PR, continue on that PR's existing task branch unless the team explicitly agrees otherwise. For PR #18, use `fix/pr-6-home` and target `features`. A push to the existing branch updates the same PR; do not open a second replacement PR for ordinary review fixes.

### Receiving team changes

On your task branch, with a clean working tree:

```sh
git fetch origin
git merge origin/features
npm ci
npm run check
```

Resolve conflicts with the relevant file owner and verify the result. Do not force-push shared branches.

### Releases

- Review the integrated version, then open a PR from `features` to `main`.
- Use a merge commit for this release PR to preserve the long-lived integration history. Keep `features` after release.
- Synchronize `main` back into `features` through the protected-branch workflow below. Do not push directly to either shared branch.
- Configure production deployment to use only `main`. Optional branch previews are not production deployments.
- CI runs on pushes to both shared branches and on PRs targeting them. The current workflow checks quality; it does not deploy.

### Synchronizing after a release

1. After the release PR is merged, open a synchronization PR with head `main` and base `features`. If GitHub reports no changes to merge, skip this PR.
2. Require teammate review and passing CI, then merge using a merge commit. Do not bypass branch protection or force-push. If conflicts block the PR, resolve them on a separate task branch and submit that branch to `features` for review.
3. After the synchronization PR is merged, update your local integration branch with a clean working tree:

```sh
git fetch origin
git switch features
git merge --ff-only origin/features
```

These commands only update your local branch; the reviewed PR has already updated GitHub. No additional push is needed. If the fast-forward fails, stop and inspect the local commits with the team lead. Do not reset or force-push to discard them.

## Architecture

- Features may import shared modules. Shared modules must not import features or app modules.
- Do not import another feature's internal files.
- Reusable cards belong in `src/shared/components`; the relevant feature owner implements each card. Home uses canonical shared cards; the former Home-only adapters have been removed. Coordinate remaining Member Resume preview reuse and shared changes with the feature owners.
- Do not duplicate member, project or article data. Link records with stable identifiers. `src/shared/prism-design/hooks/useContent.ts` adapts canonical records for the Home presentation layer.
- Keep routing in `src/app/router`. `SiteLayout` owns the global chrome and outlet; `BlogShell` owns the reading surface only. Do not add independent global headers, footers or mobile navigation to feature pages.
- Use the existing language and theme providers instead of creating feature-specific preference stores. Use scoped styles and logical CSS properties for RTL/LTR support.
- Explain shared contract changes and request review from affected teammates.
- Explain new dependencies in the PR.
- Create directories when actual files need them. Initial README files document ownership boundaries.

## Code formatting

Prettier reads the shared `.prettierrc.json` configuration, which targets a print width of 100 by default and 200 for `.tsx` files. In VS Code, install the recommended Prettier extension to format `.js`, `.ts`, and `.tsx` files on save using the workspace settings.

Run `npm run format:check` before opening or updating a PR. If it reports differences, run `npm run format` and review the diff before committing. CI checks formatting through `npm run check`. For scoped changes, prefer `npx prettier --write` followed by the affected paths rather than unrelated formatting changes.

## Local verification and CI

Use Node.js 24 and the committed lockfile. The CI workflow is `.github/workflows/ci.yml`; it uses Ubuntu, the Node version from `.nvmrc`, `npm ci` and `npm run check`. Run the same checks locally before requesting review:

```sh
npm ci
npm run check
```

`npm run check` runs `format:check`, `lint`, `typecheck`, `test`, `build` and static blog verification in that order. The build also runs `validate:blog`, TypeScript compilation and `resumes:generate` before Vite. Install Playwright Chromium with `npx playwright install chromium`; CI installs it with system dependencies. See [RESUME-PDFS.md](docs/RESUME-PDFS.md). A failure stops the sequence; a pre-existing `dist` directory is not evidence that the new build succeeded. Run `npm audit` when reviewing dependency changes, and inspect and test lockfile updates before committing. Do not bypass checks or use forced dependency upgrades to make warnings disappear.

### Tests and current configuration

`package.json` defines the test scripts. The current Vite configuration is `vite.config.ts`; it configures React, Tailwind and production output. `vitest.config.ts` defines the common test discovery, Node environment and V8 coverage. Tests requiring a DOM use the file-level `@vitest-environment jsdom` directive; React Testing Library is used for component and route integration coverage. Pure logic tests use the default environment.

- Home tests: `src/features/home/data`, `hooks`, `utils` and `tests/home-design.test.tsx`.
- Projects tests: `src/features/projects/tests/`.
- Route/layout integration: `src/app/router/SiteLayout.integration.test.tsx`. It belongs at the app layer so tests can use the production route tree without introducing a shared-to-app dependency.
- Design image loading: `src/shared/prism-design/components/media/image-loading.test.tsx`.
- Blog tests and article validation: `scripts/blog.test.mjs` and `scripts/validate-blog.mjs`.
- Resume tests and generation: `scripts/resume.test.mjs` and `scripts/generate-resumes.mjs`.
- Team tests: `src/features/team/tests/`; brand and navigation tests live alongside shared visual components.

```sh
npm test
npx vitest run src/app/router/SiteLayout.integration.test.tsx
npx vitest run src/shared/prism-design/components/media/image-loading.test.tsx
npm run test:blog
npm run test:resumes
npm run validate:blog
```

`npm test` invokes `vitest run` and includes the Blog and Resume suites. The focused commands are optional. Use `npm run test:coverage` for coverage; keep real-browser and static deployment checks separate. Do not remove existing tests, relax assertions without a justified behavioral reason, or disable lint/type rules. Report exact test counts from the executed revision, not the expected number of tests.

Package C coordinates shared Vitest configuration. Sam's PR #18 review records planned post-merge consolidation of Home and Projects tests, then Blog and Resume tests when their changes are integrated. It also records the card consolidation follow-up. Home card consolidation is implemented on the Home follow-up branch. The unified Vitest migration is implemented on the application-consolidation branch and remains subject to team review.

### Localization and type safety

Use the shared `src/shared/prism-design/i18n` dictionaries and localization hooks for UI text. Add matching keys and formatting placeholders to both languages, and use the canonical content selectors and localized content helpers instead of duplicate records. Keep stable IDs, routes and query parameters independent of locale. Test RTL/LTR switching, persistence and fallback behavior.

Both TypeScript configurations enable `strict`, `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`. Narrow missing values before use; omit absent optional properties unless explicit `undefined` is part of the component contract. Avoid unchecked assertions and implicit `any` at external boundaries. Prefer explicit public utility return types and JSDoc with `@ts-check` for JavaScript scripts included in type checking.

### Bundle reporting

`vite.config.ts` enables the Vite build manifest and defines Rolldown code-splitting groups for React runtime, Router and Motion. `scripts/report-bundle.mjs` uses the manifest, not source-file sizes.

```sh
npm run build
node scripts/report-bundle.mjs
npm run preview
```

The report follows static imports from all manifest entries and deduplicates emitted JS/CSS files. It prints raw bytes and gzip sizes in decimal kB. Dynamic imports, images, fonts and network/cache effects are excluded. Compare reports generated using the same measurement method, and distinguish total initial assets from the largest single chunk. Do not increase the chunk warning threshold simply to hide a warning. A browser trace or Lighthouse run is needed to evaluate actual loading performance.

### Visual and accessibility verification

Use the freshly built production preview for final verification. Check Home, Team, member details, Projects, project details, Blog, article details and unknown routes where applicable. Verify widths such as 375, 390, 768, 1280 and 1440 CSS pixels in both themes and directions. Check navigation, hash links, keyboard focus, skip links, reduced motion, carousel controls, responsive cards, form validation, and absence of unexpected horizontal overflow. For contact, verify that local validation does not claim delivery when no submission callback is configured. Record actual tested combinations, evidence and known gaps; integration tests and isolated CSS checks do not replace full browser QA.

## Ready to merge

- The issue's acceptance criteria are met.
- `npm run check` passes on the revision under review, and GitHub CI is green.
- Relevant behavior has been tested and results are recorded in the PR.
- Visual changes include mobile and keyboard checks and screenshot evidence.
- Dynamic routes handle unknown identifiers.
- Filters are checked for URL sharing, reload and Back/Forward behavior.
- Relevant documentation and AI usage records are updated in English. Append actual tool usage, changes and verification results to `AI-USAGE.md` without removing another member's entries.
- Another teammate has approved the PR and required review threads have been addressed.

Add meaningful tests for important logic and coordinate Vitest setup with package C. The blog owner is not responsible for writing all four members' articles.
