# Team startup tasks

This is a local implementation checklist, not a record of created GitHub issues or team approval. Status is based on the code and Git history of `fix/home-layout` through `a00a846` (2026-12-09). Checked implementation items are present in this branch; separate PR work is identified explicitly. Pending integration, verification and team decisions remain unchecked. Package assignments are unchanged.

## Team lead

- [x] Create and publish features from main at the team lead's explicit request.
- [x] Coordinate development PRs to features (merged PRs include #2, #3, #5, #7, #11, #12, #13, #18, #26, #27, #29 and #30).
- [ ] Complete the release PR workflow to main.
- [ ] Configure production deployment from main with D.
- [x] Create the initial empty repository commit.
- [x] Complete the setup commits, push them and open the setup PR to features (merged PR #2).
- [x] Confirm all three invitations have been accepted.
- [ ] Arrange teammate review of the foundation.
- [x] After the first CI run, protect main and features with PRs, another member's approval and Quality checks.
- [x] Record all four members and package assignments in README.
- [x] Record actual member PR links in README.

## Contract review

- [x] Select React Router.
- [x] Agree on the styling approach.
- [x] Approve models and relationships with B coordinating.
- [x] Agree on shared card contracts and ownership.

## A - Arman Gholamali, member 1

- [x] Establish the original Home concept and UI direction in Figma, including section definitions, Hero and layout/theme concepts.
- [x] Submit the initial Home implementation in [PR #17](https://github.com/armin-panahi/PRISM4/pull/17) (closed without merging; original design retained as the basis for subsequent work).

The integrated Home implementation is a joint outcome: package B completed architectural integration in PR #18 and package C continued the shared-card, Hero, responsive and visual refinements on the Home follow-up branch.

- [ ] Configure verified team contact details and real contact form delivery; the current branch has no submission service or configured team email/social links.

## B - Armin Panahi, member 2 and team lead

- [x] Install React Router, temporary pages and unknown-route/entity 404 handling.
- [x] Implement the Member model and canonical member card, with canonical project/article relationships.
- [x] Shared resume template and four existing downloadable PDFs (merged resume work; generation reads production shared data).
- [x] Localize Team and member details, including role badges and resume presentation.
- [x] Integrate the original Home design with the canonical architecture, shared navigation, theme and language providers, responsive sections, slider and locally validated contact form; resolve integration, accessibility and build issues in merged PR #18.
- [ ] Confirm final cross-package model/card approval and regenerate PDFs after final content integration.

## C - Sam Ghorbani, member 3

- [x] Finalize Project and implement the shared project card.
- [x] Project list.
- [x] Complete the project detail page and verify unknown project IDs.
- [x] Set up Vitest and test project search, member filtering, tag filtering and combined member and tag filters.
- [x] Connect search, member and tag filters to the URL.
- [x] Verify sharing, reload and Back/Forward behavior for the combined filters.
- [x] Add searchable tags, reset-all-filters behavior and matching project counts.
- [x] Extract URL-backed filter orchestration into a custom hook.
- [x] Integrate shared project tags, action icons and member cards.
- [x] Implement the case study timeline and contributor carousel.
- [x] Refine the project list with a sticky desktop sidebar, a responsive scroll-aware filter disclosure and bounded tag search.
- [x] Align shared project card sections and cover sizing, and harmonize list and detail styling.
- [x] Require all selected tags and verify the updated filter behavior with regression tests.
- [x] Reuse canonical MemberCard, ProjectCard and ArticleCard in Home and remove duplicate design-system cards.
- [x] Refine the Hero with four final transparent portraits, layered interactions and canonical content counts.
- [x] Fit Home sections to the available viewport, with responsive vertical scroll snapping, reduced-motion support and orange scrollbar styling.
- [x] Align project covers and contributor rows; retain independent contributor, tag and external links, single-line titles and a shared branded fallback.
- [x] Move carousel navigation above cards, center controls, compact mobile presentation and limit each Home project/article carousel to six items.
- [x] Unify ProjectCard and ArticleCard typography across Home and directories; highlight the contributor label and refine cover hover zoom.
- [x] Strengthen light-theme contrast and unify inner-page backgrounds with the Hero grid and shared gradients.
- [ ] Complete full production verification and teammate review of the Home follow-up branch.
- [ ] Coordinate canonical ProjectCard reuse in Member Resume, including localized presentation and any compact variant.
- [ ] Complete Projects localization with the existing language context and coordinate final shared styling.
- [ ] Review final project content and validate the integration with the latest features branch.
- [ ] Optional command palette after core requirements.

## D - Amirhossein Feizi, member 4

- [x] Baseline CI quality workflow is implemented, including resume-generation browser setup.
- [x] Implement the Article model, shared article card, blog list and detail pages with related reading (merged PRs #3 and #12).
- [x] Implement Docker and deployment verification on the separate CI/CD PR #19; the reviewed `cad5f9c` snapshot passed its main CI jobs.
- [x] Implement static blog generation and reading-experience refinements on the separate PR #21; reviewed snapshot `61a5335` includes metadata/favicon corrections.
- [ ] Integrate PR #19 into the shared branch and verify the actual deployment and nested-route reloads on the integrated release.
- [ ] Resolve remaining static Blog CSS and browser-verification issues in PR #21, reconcile the build pipeline with PR #19, and verify integration.
- [ ] Collect one production article from each member and coordinate final Lighthouse checks (current branch contains articles by two distinct authors; development fixtures and draft ideas do not count).

## First collaboration exercise

After agreeing on Member, each person adds their own real data in a small PR and reviews a teammate's PR. Do not fabricate another member's contribution or article.
