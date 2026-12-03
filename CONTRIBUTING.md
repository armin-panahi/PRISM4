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
- Reusable cards belong in `src/shared/components`; the relevant feature owner implements each card.
- Do not duplicate member, project or article data. Link records with stable identifiers.
- Explain shared contract changes and request review from affected teammates.
- Explain new dependencies in the PR.
- Create directories when actual files need them. Initial README files document ownership boundaries.

## Code formatting

Prettier reads the shared `.prettierrc.json` configuration, which targets a print width of 100 by default and 200 for `.tsx` files. In VS Code, install the recommended Prettier extension to format `.js`, `.ts`, and `.tsx` files on save using the workspace settings.

Run `npm run format:check` before opening or updating a PR. If it reports differences, run `npm run format` and review the diff before committing. CI checks formatting through `npm run check`.

## Ready to merge

- The issue's acceptance criteria are met.
- `npm run check` passes.
- Relevant behavior has been tested and results are recorded in the PR.
- Visual changes include mobile and keyboard checks and screenshot evidence.
- Dynamic routes handle unknown identifiers.
- Filters are checked for URL sharing, reload and Back/Forward behavior.
- Relevant documentation and AI usage records are updated.
- Another teammate has approved the PR.

Add meaningful tests for important logic and coordinate Vitest setup with package C. The blog owner is not responsible for writing all four members' articles.
