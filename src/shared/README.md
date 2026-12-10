# Shared core

Canonical domain models live in `types`, real datasets and isolated development fixtures in `data`, reusable MemberCard, ProjectCard and ArticleCard implementations and contracts in `components`, shared SiteLayout and BlogShell in `layouts`, and base tokens in `styles`. The integrated visual system, theme/language providers, shared Hero grid, interior page backgrounds and motion/interaction utilities live in `prism-design`. Home consumes the canonical cards rather than duplicate adapters.

This layer does not import feature modules. Contracts are documented in [CONTRACTS.md](../../docs/CONTRACTS.md) and await team review.
