# A - Home

Owner: Arman Gholamali, member 1 / package A.

Home, team identity and slider. Additional responsibilities: design system, layout and theme.

Home's Team, Projects and Insights sections render the canonical shared cards with canonical member, project and article records. Contributors and authors are resolved by ID. The Home sections own card placement and carousel behavior; shared card styling and prop contracts remain with their feature owners. Full localization is coordinated separately.

## Current implementation

- Hero: dedicated transparent portraits, layered member selection, localized copy and live counts from the full shared datasets.
- Projects: first six canonical projects; Insights: six newest articles. The full-list links and full directory data remain available.
- Carousel controls sit above the cards, centered on desktop, with responsive touch-friendly controls. Home owns compact card spacing and cover dimensions; typography remains in shared cards.
- `pages/HomeViewport.css` and the shared layout styles provide viewport-aware sections and Home-only scroll snapping with reduced-motion and small-screen fallbacks.
- The Home contact form connects to Formspree with local validation, localized feedback, duplicate-submit protection, a request timeout, and a honeypot. See [Contact delivery](../../../docs/CONTACT.md) for configuration and verification.

## Contribution history

- Arman Gholamali (A): initial Figma design, visual direction, section concepts and original Home implementation ([PR #17](https://github.com/armin-panahi/PRISM4/pull/17), closed without merging).
- Armin Panahi (B): integrated and refined that design in [PR #18](https://github.com/armin-panahi/PRISM4/pull/18), aligning routing, shared layout and data, navigation, accessibility and the build with the existing application.
- Sam Ghorbani (C): completed follow-up implementation on `fix/home-layout`, including canonical card reuse, Hero portraits and interactions, viewport-aware layout, carousel controls, scroll snapping, light-theme contrast and consistent backgrounds.

The current Home experience builds on all three contributions. Original package ownership remains unchanged; see the root README and startup checklist for the wider team responsibilities.
