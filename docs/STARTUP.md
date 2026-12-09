# Team startup tasks

This is a local task list, not a record of created GitHub issues. Create focused issues with acceptance criteria and assign them to the relevant package owner.

## Team lead

- [x] Create and publish features from main at the team lead's explicit request.
- [ ] Coordinate development PRs to features and release PRs to main.
- [ ] Configure production deployment from main with D.
- [x] Create the initial empty repository commit.
- [ ] Complete the setup commits, push them and open the setup PR to features.
- [ ] Confirm all three invitations have been accepted.
- [ ] Arrange teammate review of the foundation.
- [ ] After the first CI run, protect main and features with PRs, another member's approval and Quality checks.
- [ ] Confirm the final deadline with the mentor.
- [x] Record all four members and package assignments in README.
- [ ] Record actual member PR links in README.

## Contract review

- [x] Select React Router.
- [ ] Agree on the styling approach.
- [ ] Approve models and relationships with B coordinating.
- [ ] Agree on shared card contracts and ownership.

## A - Arman Gholamali, member 1

- [ ] Design tokens, shared layout, navigation and footer with mobile and keyboard checks.
- [ ] Home sections using shared data, including contact information.
- [ ] Slider and persistent dark mode according to team priorities.

## B - Armin Panahi, member 2 and team lead

- [x] Install React Router, temporary pages and unknown-route/entity 404 handling.
- [ ] Finalize Member and implement the member card; coordinate relationships with C and D.
- [ ] Shared resume template and four actual downloadable PDFs.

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
- [ ] Coordinate canonical ProjectCard reuse in Member Resume, including localized presentation and any compact variant.
- [ ] Complete Projects localization with the existing language context and coordinate final shared styling.
- [ ] Review final project content and validate the integration with the latest features branch.
- [ ] Optional command palette after core requirements.

## D - Amirhossein Feizi, member 4

- [ ] Review and extend baseline CI in the first PR.
- [ ] Dockerfile that builds and runs.
- [ ] Deploy the initial scaffold and verify nested-route reloads without waiting for the blog to be complete.
- [ ] Finalize Article, implement the shared card and blog pages.
- [ ] Collect one article from each member and coordinate Lighthouse checks.

## First collaboration exercise

After agreeing on Member, each person adds their own real data in a small PR and reviews a teammate's PR. Do not fabricate another member's contribution or article.
