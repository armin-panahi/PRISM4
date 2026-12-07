# PRISM4 design system

One system for Home, Team, Projects and Blog, in two languages (Persian first, English) and two themes.
Use the semantic tokens, shared components, content hooks and `t.*` strings below and every page will
feel like one website.

## Colour tokens

Semantic tokens switch with the theme. **Use these in feature code, never raw hex.**

| Utility (`bg-` / `text-` / `border-`…) | Purpose                                 | Dark       | Light     |
| --- | --- | --- | --- |
| `canvas` / `canvas-alt`      | Page / alternate band                     | `#050505` / `#090909` | `#F7F7F8` / `#EFEFF1` |
| `surface` / `surface-raised` | Cards, panels                             | `#111111` / `#171717` | `#FFFFFF` |
| `fg` / `fg-muted` / `fg-subtle` | Primary / secondary / caption text     | `#FFFFFF` / `#A1A1AA` / `#8A8A93` | `#111113` / `#55555C` / `#6B6B73` |
| `line` / `line-strong`       | Hairline borders (low opacity)            | white 8% / 16% | ink 10% / 20% |
| `accent`                     | Orange for fills (buttons, dots, glows)   | `#FF5A00`  | `#FF5A00` |
| `accent-hover`, `accent-bright` | Hover fill / bright orange             | `#FF7200`  | `#E65100` / `#FF7200` |
| `accent-text`                | Orange used **as text** (AA contrast)     | `#FF7200`  | `#B84400` |
| `accent-fg`                  | Text on top of `accent`                   | `#140800`  | `#140800` |
| `accent-soft`                | Tinted icon/badge backgrounds             | orange 14% | orange 10% |

Brand gradient: `--grad-brand` (`135deg, #FF5A00 → #FF7200 → #FFB000` in dark). Apply it with `.text-gradient`
(emphasised phrases), or the literal `linear-gradient(...)` for bars and borders. Static palette: `prism-300…700`, `ink-700…950`.
Orange is an accent (CTAs, active nav, key phrases, icons, progress, glows), never a page colour.

## Type

Geist (Latin) + Vazirmatn (Persian), self-hosted, `font-display: swap`, both preloaded.

| Utility          | Use                      | Size (fluid)  |
| ---------------- | ------------------------ | ------------- |
| `text-display`   | Hero heading only        | 44 → 72 px    |
| `text-headline`  | About / Contact statement| 40 → 84 px    |
| `text-title`     | Section headings (`h2`)  | 32 → 56 px    |
| `text-heading`   | Card titles              | 20 → 26 px    |
| `text-lead`      | Intro paragraphs         | 17 → 20 px    |

**Persian rules** (already in `base.css`, you get them for free): letter-spacing is forced to 0 (tracking breaks Arabic-script
joining), line-heights are larger, display sizes are smaller, bold maps to 700. Never add `tracking-*` expecting it to work in Persian.
`caps-en` uppercases a heading in English only.

## Language (i18n)

Persian is the default and the first-visit language. All text lives in `src/i18n/{fa,en}.ts`, both typed by `Dictionary`
(`i18n/types.ts`), so a missing key is a compile error (and a test compares the key sets).

```tsx
const { t, locale, dir } = useI18n()
<h2>{t.projects.title}</h2>
fmt(t.insights.minRead, { n: formatNumber(5, locale) })   // "۵ دقیقه مطالعه" / "5 min read"
formatDate('2026-11-20', locale)                          // "۲۹ آبان ۱۴۰۵" / "Nov 20, 2026"
```

* Content (members, projects, articles, slides) is **structure in `shared/data/*`** (ids, links, tech, covers) and **text in
  `i18n/*` under `content.*`, keyed by id**. Read localized objects through `useTeam()`, `useProjects()`, `useArticles()`, `useSlides()`.
* Adding a member/project/article: add the structural entry, then its text to **both** dictionaries.
* `?lang=en|fa` overrides the saved language; the choice is saved in `localStorage` (`prism4-lang`).
* Layout must be direction-agnostic: logical utilities (`ms-/me-/ps-/pe-/start-/end-/text-start`), `rtl:` for icons that must flip
  (arrows: `rtl:-scale-x-100`), `--dir` (±1) for JS-free offsets. Never `left/right/ml/mr` for layout.

## Layout, radius, shadow, motion

`<Container size="narrow|content|page">` (`max-w-narrow` 44rem, `max-w-content` 68rem, `max-w-page` 80rem, gutters `px-gutter`),
section rhythm `py-section`, radii `rounded-control/card/panel`, shadows `shadow-card/glow/cta`, default transition 250 ms `ease-out-expo`.

## Motion system

One vocabulary (`shared/animations/presets.ts`): **fadeUp, fadeIn, scaleIn, slideIn, stagger**.

| Need | Tool | Rule |
| --- | --- | --- |
| Scroll reveals, scroll-scrubbed parallax | **GSAP + ScrollTrigger** via `<Reveal kind>` / `<Parallax>` | Lazy chunk, loaded on first interaction; content is visible until then; `gsap.context()` per element, reverted on unmount |
| Hero entrance | **CSS** (`.hero-in`, `.hero-rise`, `.hero-scale-in`) | Zero JS so the LCP never waits on a library |
| Mouse parallax | `useMouseParallax` (rAF writes CSS vars) | Desktop + fine pointer + motion OK + not low-power; no React state |
| Menus, mount/unmount transitions, form feedback | **Motion (`motion/react`)** (`LazyMotion` + `m`) | Own chunks, fetched on first intent; never on an element GSAP also animates |
| Hovers | CSS transitions | |

Animate only `transform`/`opacity`. `prefers-reduced-motion` is honoured globally (CSS), by Motion (`MotionConfig`), and by GSAP/parallax (skipped).

## Components (`shared/components`)

| Component | Notes |
| --- | --- |
| `ui/Container`, `Section`, `SectionHeader` | Page structure. `SectionHeader caps` = English uppercase title. |
| `ui/Button`, `IconButton`, `Badge` | `Button` renders `<Link>` / `<a>` / `<button>`; `IconButton` requires `label`. Touch size ≥ 44 px below `md`. |
| `ui/Reveal`, `Parallax`, `Deferred` | Scroll reveal, scroll parallax, progressive mount (see Performance). |
| `ui/ThemeToggle`, `LanguageSwitch`, `ScrollProgress` | Header controls. |
| `ui/ResponsiveImage` | `<picture>` AVIF/WebP + width/height; set `loading="eager" fetchPriority="high"` for the LCP image only. |
| `cards/MemberCard`, `ProjectCard`, `ArticleCard`, `ArticleRow` | Typed by `Member`, `Project`, `Article`. |
| `media/MemberPhoto`, `CoverImage` | Photo → generated placeholder; layout identical. |
| `brand/Logo`, `PrismMark`, `GlassPrism` | |
| `icons` | Lucide (named imports only) + our own GitHub/LinkedIn/X/YouTube glyphs (Lucide v1 dropped brand logos). |

## Images

Drop `src/assets/{team,projects,articles}/<id>.(jpg|png|webp|avif)`. `vite-imagetools` builds AVIF + WebP + JPEG at 480/960/1440 px with
intrinsic size; components use them automatically. Photos for the hero cast should be transparent-background cut-outs (or they
are feathered into the page by `.photo-blend`).

## Performance rules for contributors

1. Anything below the fold on Home mounts through `<Deferred>` (time-sliced, per item for lists). Give it responsive `min-h-[…]` so nothing shifts.
2. Don't import `gsap` or `motion/react` at module top level in code that ships in the entry chunk; use `Reveal`/`Parallax` (GSAP) or a lazy component (Motion).
3. Never animate layout properties; infinite animations live on `will-change-transform` layers inside clipped (`overflow-hidden`) parents.
4. Format numbers/dates with `formatNumber` / `formatDate` (no `Intl.NumberFormat('fa-IR')`: its ICU load costs ~25 ms).
