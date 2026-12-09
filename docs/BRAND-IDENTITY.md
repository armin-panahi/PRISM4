# PRISM4 brand identity

This guide describes the brand direction supplied by the team lead on 2026-12-09. It does not record approval by other team members. The visual reference is the PRISM4 Branding Kit Showcase; the emblem and favicons come from the supplied Logos.zip assets.

## Brand assets

| Asset                                   | Dimensions  | Purpose                     |
| --------------------------------------- | ----------- | --------------------------- |
| `src/assets/brand/prism4-logo.webp`     | 1024 x 1024 | Original transparent emblem |
| `src/assets/brand/prism4-logo-128.webp` | 128 x 128   | Optimized shared UI mark    |
| `public/favicon.ico`                    | 64 x 64     | Browser icon                |
| `public/favicon-64.png`                 | 64 x 64     | PNG browser icon            |
| `public/brand/prism4-og.png`            | 1200 x 630  | Social preview artwork      |

The UI asset is resized from the original transparent PNG using Lanczos resampling and lossless WebP encoding. Its alpha channel and square aspect ratio are preserved. The original WebP and both favicon files are unchanged. The social preview artwork uses the supplied mark with a composed horizontal wordmark on a carbon-black background. It is not a replacement for the source emblem.

## Brand colors

| Color         | Hex       | Role                          |
| ------------- | --------- | ----------------------------- |
| Orange        | `#FF8C1A` | Brand highlight               |
| Golden orange | `#F59F0B` | Brand gradient                |
| Carbon black  | `#0D0D0E` | Dark brand artwork background |
| Pure black    | `#000000` | Brand artwork reference       |
| White         | `#FFFFFF` | Wordmark on dark artwork      |

These are brand reference colors, not replacements for every application semantic token. Semantic surface, action, focus, error and text colors remain defined by design tokens, not by the brand reference table. The Home follow-up strengthens light-theme glass, border and text contrast without replacing the brand identity. The shared logo uses the existing theme foreground for the wordmark, the orange/golden gradient in dark mode, and a darker `#B84400` orange in light mode for contrast. Do not globally replace the existing palette without testing every affected component and coordinating with feature owners.

## Shared component usage

- Use `Logo` for links to the Home route in the global Navbar and Footer. Both already consume the same component.
- Use `PrismMark` for the emblem alone. The `size` and `className` props remain available. The raster mark is intended for small UI placements; use the larger source for artwork.
- Keep the emblem square, preserve its transparency, and avoid stretching or recoloring it.
- Keep the wordmark left-to-right even when the page is RTL. Preserve the localized Home link accessible name.
- The emblem is decorative when the accessible link and visible wordmark already identify the brand; it uses empty alternative text.
- Reserve width and height in the shared logo. The 36 CSS pixel mark uses a 128 pixel source for high-density screens. Avoid loading the original 1024 pixel asset for the application shell.
- Keep the current responsive header dimensions and 44 pixel minimum link height. The existing typography and navigation remain in place.
- Keep `GlassPrism` as decorative Hero artwork, not as the team emblem.

## Social previews

The 1200 x 630 PNG is available at `public/brand/prism4-og.png`. Vite copies it into the production output. The HTML includes a static Open Graph title, description and type. Once the production origin is confirmed, configure the absolute HTTPS URL for `og:image` and verify that it returns an image without authentication. Include `og:image:width` (1200), `og:image:height` (630), `og:image:alt`, and an appropriate canonical page URL at that time. The image is not advertised to social crawlers yet; the production origin was not established for this change. Do not hard-code a guessed deployment URL.

## Verification

Run `npm run check` and review the built site through `npm run preview`. Check the shared logo in both themes and languages at mobile, tablet and desktop widths. Confirm link focus and navigation, favicon loading (including after a cache refresh), and absence of unexpected horizontal overflow or layout shift. Compare Lighthouse results on equivalent production builds. Unit tests cover the localized Home link, click callback, direction, decorative image semantics and explicit dimensions, but do not certify visual contrast or browser layout. Record actual verification and request review from the design-system owner before merging.
