# Repository instructions

- This is a four-person educational capstone. Preserve feature ownership and explain generated changes.
- Use React, Vite and TypeScript with strict enabled. Do not implement a teammate's entire feature as incidental setup work.
- Follow CONTRIBUTING.md and docs/DECISIONS.md.
- Features may depend on shared; shared must not depend on features or app. Avoid feature-to-feature internal imports.
- Do not invent member identities, biographies, projects, resume PDFs, articles, contribution history or review approvals.
- Record actual AI-assisted work and actual verification in AI-USAGE.md. Never claim human review or unrun tests.
- Do not place secrets, tokens or real .env contents in code, documentation or assistant messages.
- Keep changes scoped. Run npm run check before reporting implementation complete.
- Product requirements include reusable member resumes, related content derived from shared data, URL-backed project filters and unknown-entity 404 handling.
- Use React Router, as selected by the team. Routing infrastructure remains package B responsibility. Proposed data and card contracts are implemented and documented in docs/CONTRACTS.md; team review is pending.
- Armin Panahi is the team leader and member 2 / package B owner (Team, Resume, React Router infrastructure, 404 and optional print resume).
- Arman Gholamali owns member 1 / package A (Home, Design System, Layout and Theme).
- Sam Ghorbani owns member 3 / package C (Projects, Search, Filter, Vitest setup and optional Command Palette).
- Amirhossein Feyzi owns member 4 / package D (Blog, Docker, CI, Deployment and Lighthouse coordination).
- Only edit files and run checks. The user handles commits, pushes, pull requests and merges; do not perform these operations unless explicitly requested for that action.

- Team workflow: task branches start from features and target features in PRs. Release PRs go from features to main; main is the production deployment branch. Do not create or change branches unless explicitly requested.

- Repository documentation uses English. Avoid mixed-direction prose. When responding in Persian, do not use tanwin, word-final hamza or zero-width non-joiners.
