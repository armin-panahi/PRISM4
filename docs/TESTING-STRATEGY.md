# Testing rationale and TDD-inspired workflow

Related work: [issue #34](https://github.com/armin-panahi/PRISM4/issues/34).

## Why more than five tests?

The capstone brief requested five Vitest tests for bonus credit. The team chose to treat testing as a learning and regression-control tool rather than a numerical grading target. The consolidated suite contains 151 tests across 28 files; this includes existing tests migrated into Vitest, not 151 newly written tests. Test count alone does not demonstrate coverage, correctness or engineering quality.

## Learning through tests and AI

Sam Ghorbani proposed using tests to clarify unfamiliar behavior and expose weaknesses before changing implementation. AI can help suggest boundary cases, draft assertions and explain failures. The intended workflow is:

1. Define the expected behavior from the requirements, independently of the current implementation.
2. RED: write a focused test and confirm it fails for the intended reason.
3. GREEN: implement the smallest meaningful correction and rerun the test.
4. REFACTOR: simplify the implementation while preserving the behavior and rerun the relevant suite.
5. Review the assertions, assumptions and proposed code; run the full quality gate before integration.

AI suggestions are hypotheses, not requirements or proof of correctness. A test must not be weakened merely to match faulty implementation. Human review remains necessary; no unrecorded review is claimed.

This is a TDD-inspired approach, not a claim that every feature was developed test-first. Some existing tests characterize behavior before refactoring, while others are regression tests written after implementation. The recorded final passing suite does not establish a historical RED/GREEN sequence for every test.

## Concrete examples for the presentation

- Projects: combine search and member filters without restoring excluded results; verify URL-backed filters and navigation.
- Home: verify typewriter behavior, slider state and contact validation, including boundary cases.
- Shared UI and localization: verify dictionaries, language-dependent rendering, navigation and image-loading behavior.
- Blog and Resume: consolidate existing script-level tests in Vitest while retaining separate production and browser verification.

A demonstration can use the project search/filter behavior: define a dataset where only one project matches both constraints, write an assertion for that result, demonstrate a deliberately incorrect composition that fails, restore the correct composition and rerun. Label this as a demonstration, not reconstructed historical evidence.

## Avoiding overengineering

Prefer observable behavior and meaningful failure modes over implementation details, duplicate assertions or a coverage target for its own sake. Keep one shared test runner and reuse existing fixtures where appropriate. Separate fast unit/component/integration checks from production browser verification. Remove redundant tests when they provide no independent confidence; do not add tooling solely to increase test count.

## Evidence and limits

- `f6739b0`: unified Vitest suites and added V8 coverage support.
- `b76c655`: consolidated localization and bilingual content.
- `e1f8e44`: strengthened TypeScript checks and updated documentation.
- Recorded local verification: 151 passing Vitest tests in 28 files, formatting, lint, type checking, production build and eight static blog checks.
- No new coverage percentage, browser verification result or CI approval is asserted here.

Run `npm test` for the unified suite, `npm run test:coverage` for coverage, and `npm run check` for the quality gate. See [AI usage](../AI-USAGE.md) for recorded assistance and verification.
