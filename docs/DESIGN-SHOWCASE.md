# EasyUI Showcase Design Spec

Design language for the component showcase: **Discover** (gallery), **Component detail**, **Playground**, and **Blocks**. Informed by 21st.dev's showcase patterns — large interactive previews, clean card canvases with no internal scrollbars, code treated as secondary to live preview, and one unified token system across every page.

Scope: `apps/playground/src/gallery.css`, `blocks.css`, `playground.css`, and the React shells (`Gallery.tsx`, `SiteHeader.tsx`, `Blocks.tsx`). Component styles (`eui-*` in `packages/react`) are out of scope — this spec governs the chrome that frames them.

---

## 0. Principles (from 21st.dev, adapted)

1. **The preview is the product.** Every card renders a live, interactive instance. Code is one click away but never competes with the canvas.
2. **No scrollbars on stages.** Preview areas clip (`overflow: hidden`). If a component genuinely scrolls (Table rows, Carousel track), that scroll lives *inside* the component, not in its frame.
3. **Proportional sizing.** Components fill their frame — no tiny components floating in oversized whitespace, no giant components crushed into cards.
4. **One skin.** All pages draw from the same `--eui-*` tokens (`packages/tokens`). No page-local color variables, no hardcoded hex in page CSS.

---

## 1. Visual language

All values reference existing `packages/tokens` variables (`--eui-*`). **No new tokens are introduced by this spec**; layout values below are plain CSS numbers on the 4px grid.

### 1.1 Color (token table)

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--eui-color-bg` | #fffefb | #111b17 | Page background |
| `--eui-color-surface` | #f6f7f2 | #192720 | Stages, panels, preview canvases |
| `--eui-color-surface-raised` | #ffffff | #1f2f27 | Cards, toolbars |
| `--eui-color-surface-overlay` / `-floating` | #ffffff | #24362d / #2a3e34 | Modals, popovers, headers (blur bg) |
| `--eui-color-fg` | #19261f | #edf4ed | Text, titles |
| `--eui-color-fg-muted` | #50625a | #b1c2b6 | Secondary text, meta, breadcrumbs |
| `--eui-color-border` | #e2e8e0 | #304039 | Hairlines, card/stage borders |
| `--eui-color-border-subtle` | #eef2ec | #24322c | Inner dividers |
| `--eui-color-border-interactive` | #c5d0c4 | #465a50 | Hover borders |
| `--eui-color-hover` | #edf2eb | #26382e | Nav row hover/selected, segmented control bg |
| `--eui-color-accent` | #315f49 | #b5dec8 | Links, selected state, kicker dots, tab underline |
| `--eui-color-accent-fg` | #ffffff | #111b17 | Text on accent |
| `--eui-color-danger / -warning / -success` | #b4232f / #994608 / #1f6f43 | #ff7980 / #ffbe75 / #6ee7a8 | Status only |
| `--eui-color-ring` | #315f49 | #b5dec8 | Focus outlines (2px, offset 2–3px) |

Rules:

- Theme switching is via `data-theme` on the root (or `eui-root`) — the tokens package already emits light/dark blocks. Chrome must respond to it with **zero** per-page dark overrides. (Today `gallery.css` carries ~40 hardcoded `[data-theme="dark"]` color rules; delete them once the page uses tokens.)
- Accent-on-dark text: use `--eui-color-accent-fg`, never a hardcoded white.
- Code view (secondary surface): keep the fixed dark code background (`#011627`) — it is the *content* of the code panel, not themed chrome, and stays identical in light/dark like most dev tools.
- Focus: `outline: 2px solid var(--eui-color-ring); outline-offset: 2px` everywhere (already in `playground.css`).

### 1.2 Spacing (4px grid — plain CSS, no new tokens)

`4 · 8 · 12 · 16 · 24 · 32 · 48`

| Where | Value |
|---|---|
| Grid gap (gallery) | **16px** (replace the current 28px 18px) |
| Card padding (info zone) | **24px** all sides (replace current 15/16/17 mix) |
| Card inner margin (stage inset inside card) | 8px |
| Stage content padding | 24px |
| Detail / modal padding | 24–32px |
| Section rhythm (between detail sections) | 48px top, 32px bottom |
| Sticky sidebar gap | 16px |

### 1.3 Typography

Families from tokens only: `--eui-font-sans` (Geist) for UI, `--eui-font-mono` (Geist Mono) for code, `font-family: Georgia, 'Times New Roman', serif` reserved for display titles (hero, section headings) — the established brand flourish, kept as-is.

| Role | Size / weight | Tracking |
|---|---|---|
| Kicker / eyebrow / card label | 10px / 700, letter-spaced `1.25px` upper | — |
| Meta, counts, breadcrumbs | 11px / 550–650, `--eui-color-fg-muted` | — |
| Body | 13px / 400–550, line-height 1.5–1.75 | -0.01em |
| Card title | 13–14px / 700 | -0.01em |
| Panel title | 16px / 600 | -0.012em |
| Detail H1 | clamp(34px, 5vw, 42px) / 600–720 (serif allowed) | -0.035em |
| Hero H1 | clamp(38px, 3.3vw, 50px) / 400 (serif, established) | -1.8px |
| Code | 12px / 400 mono, line-height 1.75, `tab-size: 2` | — |

### 1.4 Radius, shadows, motion

| Element | Radius | Shadow (rest → hover) |
|---|---|---|
| Buttons, chips, code copy fields | `calc(var(--eui-radius-base) * 0.75)` (6px) | none → `--eui-shadow-xs` |
| Inputs, toolbars, side cards | `var(--eui-radius-base)` (8px) | `--eui-shadow-xs` |
| Gallery cards, detail example box, panels | 12–14px (`calc(var(--eui-radius-base) * 1.5)`–`2`) | `--eui-shadow-sm` → `--eui-shadow-md` |
| Hero, modals | 14–16px | `--eui-shadow-lg` |
| Avatars, dots | `var(--eui-radius-full)` | — |

Motion: `var(--eui-duration-fast)` (140ms) for hover elevation, `var(--eui-duration-base)` (200ms) for layout/panel transitions, easing `var(--eui-ease-out)`. Card hover = border to `--eui-color-border-interactive` + `--eui-shadow-md` + `translateY(-1px)` — **subtle elevation only; no scaling.** Respect `prefers-reduced-motion` (disable transitions).

---

## 2. Card / preview system

Markup today: `article.gallery-card[data-kind]` > `.card-stage.stage-<id>` > `.stage-toolbar` + `.stage-content` > `.example-inner` > example component. The spec below targets exactly these hooks.

### 2.1 Gallery cards (Discover)

```css
.gallery-grid {
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  gap: 16px;               /* was 28px 18px */
}
.gallery-card {
  background: var(--eui-color-surface-raised);
  border: 1px solid var(--eui-color-border);
  border-radius: 14px;
  transition: border-color var(--eui-duration-fast) var(--eui-ease-out),
              box-shadow var(--eui-duration-fast) var(--eui-ease-out),
              transform var(--eui-duration-fast) var(--eui-ease-out);
}
.gallery-card:hover, .gallery-card:focus-within {
  border-color: var(--eui-color-border-interactive);
  box-shadow: var(--eui-shadow-md);
  transform: translateY(-1px);
}
.card-stage {
  aspect-ratio: 4 / 3;
  min-height: 280px;       /* guarantees ≥280px canvas even in narrow columns */
  overflow: hidden;        /* the frame never scrolls */
  background: var(--eui-color-surface);
}
.stage-content {
  overflow: hidden;        /* was overflow:auto — kill the scrollbar */
  display: grid;
  place-items: center;
  padding: 24px;
}
.stage-content .example-inner { width: min(100%, 320px); min-width: 0; }
.card-info { padding: 24px; }
```

Rules:

- **Fixed 4:3 stage** (was fixed 220px height): the card's canvas is a true ratio, so all cards in a row share identical proportions. `min-height: 280px` protects narrow mobile columns.
- **No internal scrollbars.** `overflow: hidden` on `.card-stage` and `.stage-content`. A component that overflows at card scale gets *sized down* (see 2.4), never a scrollbar.
- **Component fills the frame.** `.example-inner` at `min(100%, 320px)` replaces the current `flex-basis: 260px` + `flex: none` (components rendered at 260px in a ~400px canvas look lost). The stage's `place-items: center` keeps it centered; the 24px padding is the only breathing room.
- **Hover chrome** (view toggle, "code" chip) fades in at opacity only — no layout shift.
- Card padding is 24px everywhere (info zone, stage inset 8px).
- Pattern cards (`.gallery-card[data-kind="pattern"]`): composed patterns stack vertically, so they get **16:9 with a taller floor** — `aspect-ratio: 16 / 9; min-height: 340px` (the min-height wins at normal column widths, giving a taller card than component cards). Content padding 24px; label chip uses `--eui-color-hover` bg + `--eui-color-accent` text.

### 2.2 Component detail (detail page + preview dialog)

- **Canvas ≥ 600px wide.**

```css
.detail-preview, .component-modal__preview {
  min-height: 480px;
  padding: 32px 24px;
  background: var(--eui-color-surface);
}
.detail-preview .example-inner,
.component-modal__preview .example-inner {
  width: min(100%, 600px);
}
```

- Live preview is the default and the hero: full-width stage with dot-grid texture (`radial-gradient(color-mix(in oklab, var(--eui-color-border-interactive) 45%, transparent) 1px, transparent 1px)` 18px grid — replaces the hardcoded `#d5e1d3`/`#3c5043` dot colors).
- **Code is secondary**: same bounding box, tabbed switch (Preview | Code), code tab uses the dark code surface (§1.1), monospace 12px, copy button top-right. On detail pages the tab switcher replaces the "view toggle" overlay.
- Detail page max-width 1100px; two-column layout (`1fr + 190px` aside) collapses below 850px (→ tablet tier, see §4).
- Modal (preview dialog): `min(860px, 100vw - 40px)`, `max-height: 90dvh`, bottom-sheet on mobile (radius 16px top only). The modal's internal preview/code panels may scroll — a *dialog* is a document, not a card.

### 2.3 Pattern cards

Covered in 2.1 (16:9 + `min-height: 340px`). Patterns use the same `.example-inner` fill rule; composed layouts should be authored to fit within a 320px × ~300px box (mobile) up to full stage width (wide desktop columns) — i.e. fluid `max-width: 100%` examples, no fixed px.

### 2.4 Large-component sizing overrides

Components wider/taller than their peers get stage-scoped rules (the stage already carries `.stage-<id>`):

```css
/* Calendar: month grid is ~280px square — fill the stage width. */
.stage-calendar .example-inner { width: min(100%, 320px); }
.stage-calendar .eui-calendar { width: 100%; }

/* Table: wide — fill 100% of the stage; horizontal scroll stays INSIDE the table wrapper. */
.stage-table .example-inner { width: 100%; }
.stage-table { overflow: hidden; }   /* frame clips; table scrolls itself */

/* Carousel: width-driven — give it a wide box, let its aspect ratio set height. */
.stage-carousel .example-inner { width: min(100%, 360px); }
.stage-carousel .eui-carousel { height: auto; }
```

Detail/modal canvases simply use their larger `.example-inner` (600px) — these three render comfortably at 480–600px there. Any future wide component (≥ 400px natural width) must declare its `.stage-<id>` rule the same way: fill the frame, clip internally.

---

## 3. Unified theming

**Hard rule: page CSS may reference only `--eui-*` variables from `packages/tokens` (plus the one dark code surface and the serif stack).**

- The current `.discovery` block in `gallery.css` defines `--ink / --muted / --purple / --line` and ~150 hardcoded hex rules. **Delete them all.** Every declaration becomes its token equivalent:

  | Current (page-local) | Replace with |
  |---|---|
  | `#f9f8f4` page bg | `var(--eui-color-bg)` |
  | `#fffefb` cards | `var(--eui-color-surface-raised)` |
  | `#19261f` text | `var(--eui-color-fg)` |
  | `#50625a` muted | `var(--eui-color-fg-muted)` |
  | `#e0e7de` borders | `var(--eui-color-border)` |
  | `#315f49` accent/link/hover | `var(--eui-color-accent)` |
  | `#315f49` selected bg `#e9f1e9` | `var(--eui-color-hover)` / `--eui-color-accent` |
  | hardcoded `[data-theme="dark"]` overrides (~40 rules) | **none** — tokens already flip |

- `playground.css` and `blocks.css` are the reference implementation (they already use tokens only) — they are the target state for `gallery.css`.
- **Preview theming stays**: a card's *inner example* can be rendered with an alternate theme (existing `previewTheme.ts` behavior) while the card chrome stays on the page theme. The preview surface (`.stage-content` bg) is always page-themed `--eui-color-surface`; only the example subtree may carry `data-theme`.
- Theme switching on the playground (swatches) writes to the root; chrome and previews react together. No per-page theme state.

---

## 4. Responsive breakpoints — 3 tiers

Collapse the current scattered breakpoints (580 / 639 / 850 / 900 / 1200) into three:

| Tier | Range | Layout |
|---|---|---|
| **Mobile** | `< 640px` | 1-column gallery; sidebar hidden (sheet menu via `eui-sheet`, width `min(320px, 84vw)`); hero art de-emphasized (low opacity, decorative); filters become scrollable pill row; detail aside hidden; modal = bottom sheet (full width, top-radius 16px, code/preview `max-height: 48dvh`); touch targets ≥ 44px (`pointer: coarse`). |
| **Tablet** | `640–1024px` | 2-column gallery (`auto-fill minmax(280px,1fr)` naturally yields 2); sticky sidebar visible ≥ 850px inside this tier — keep the 850px sub-switch or move it to 1024 (preferred: sidebar appears at tablet-large ≥ 900px, matching Blocks' shell). |
| **Desktop** | `> 1024px` | 3+ column gallery; sticky sidebar + full detail two-column layout; modal centered; all hover chrome active. |

Implementation: define the tiers once in a shared comment header for all three page stylesheets; write media queries as `max-width: 639px` (mobile) and `min-width: 640px` / `min-width: 1025px` (tablet/desktop) only. Blocks' table→cards switch stays at `< 640px`.

---

## 5. Fix list for current issues

All targets below replace live values in `apps/playground/src/gallery.css` unless noted.

| # | Issue | Fix |
|---|---|---|
| 5.1 | **Scrollbars in `.card-stage` / `.stage-content`** (`overflow: auto` on `.stage-content`, ~line 48) | `.card-stage { overflow: hidden }`; `.stage-content { overflow: hidden }` (delete `overscroll-behavior: auto`). Frame is a viewport, not a scroller. |
| 5.2 | **Previews too small** (stage 220px; `.example-inner` 260px in a wider canvas) | `.card-stage { aspect-ratio: 4/3; min-height: 280px }` (was fixed `height: 220px`, lines 367 & 384–386). `.example-inner { width: min(100%, 320px) }` (was `min(100%, 260px)` + `flex: none`). Card column min width 280px (`minmax(min(100%, 280px), 1fr)` — the column already enforces ≥280px on desktop). |
| 5.3 | **Detail canvas too small** (`.detail-preview` min-height 220px; modal preview 220px; example 360px) | `.detail-preview, .component-modal__preview { min-height: 480px }`; their `.example-inner { width: min(100%, 600px) }`. |
| 5.4 | **Inconsistent padding** (card-info 15/16/17px, stage 16/20/20, detail 32/24) | Card padding **24px** (info + stage content), stage inset 8px, detail/modal padding 32px vertical / 24px horizontal. |
| 5.5 | **Grid gap 28px 18px** | `gap: 16px`. |
| 5.6 | **Large components** | Stage-scoped rules §2.4 for `calendar`, `table`, `carousel` (+ any future wide component). |
| 5.7 | **Breakpoint sprawl** | Consolidate to §4 tiers. |
| 5.8 | **Page-local colors** | Token-only rewrite §3; drop `--ink/--muted/--purple/--line` and all dark-mode override blocks. |

Non-goals: component internals (`packages/react` styles), code-view syntax highlighting, and search/filter behavior.

### Acceptance checklist

- [ ] No `::-webkit-scrollbar` or `overflow: auto` on any `.card-stage` / `.stage-content` descendant.
- [ ] Gallery row: all stages in a row are the same height; smallest desktop stage ≥ 280px; mobile ≥ 280px via min-height.
- [ ] Detail & modal preview canvas ≥ 480px tall; `.example-inner` ≤ 600px, centered.
- [ ] `grep -E "#[0-9a-fA-F]{3,6}" gallery.css` hits only: the dark code surface (`#011627` family), focus rings on code, and pre-token legacy lines awaiting removal (target: zero legacy hex outside code view).
- [ ] Toggle `data-theme="dark"`: no chrome color changes are required by page CSS; all chrome follows tokens.
- [ ] Grid gap 16px; card padding 24px on desktop and mobile.
- [ ] 3-breakpoint audit: every media query in the three page stylesheets is `< 640` or `≥ 640`/`> 1024`.
- [ ] `prefers-reduced-motion`: card hover elevation disabled.
- [ ] Touch: ≥ 44px targets on mobile; stage controls remain visible (opacity 1) at `pointer: coarse`.

---

## 6. Playground & Blocks integration — one product

Playground, Blocks, Discover, and detail pages must be indistinguishable at the chrome level.

1. **Same header.** One product header (the `.site-header` pattern: 68px, sticky, `var(--eui-z-sticky)`, `color-mix(in oklab, var(--eui-color-bg) 85%, transparent)` + `backdrop-filter: blur(12px)`, 1px `--eui-color-border` bottom border, brand mark + `.` accent + top-nav with 2px accent underline on current). Blocks' shell header (`min-height: 56px`) is a *second-level* nav inside the Blocks surface: when under the product header it sits at `top: 68px`; on standalone Blocks it may *replace* the shell header but must keep 68px + the same border/bg treatment. SiteHeader.tsx is the single source for the product header — Playground currently has its own `.page__header`; fold it to SiteHeader so all four routes render the identical bar.
2. **Same tokens.** §3 applies to all four pages: `--eui-*` only, shared theme via `data-theme`.
3. **Same components.** All chrome controls are `eui-*` (select for sort/switcher, switch in previews, sheet for mobile nav). No native `<select>`/`<input>` in page chrome — the sort box and detail switcher already use EuiSelect; extend that to the Blocks shell menu (currently a custom `.shell__menu`).
4. **Same component library for examples.** Every Discover/Blocks card renders an actual `packages/react` example (`apps/playground/src/examples/*`), never a hand-drawn mock — the existing `.mini-card`/`.notification-demo` fakes in `gallery.css` should be replaced with real component examples where one exists.
5. **Shared preview chrome.** `.stage-<id>` / `.example-inner` rules live once (gallery.css is the shared sheet) and are reused by Blocks' pattern previews, so a pattern and its components look identical everywhere.

---

## 7. What was *not* decided here

- The dot-grid stage texture stays, but its colors move to `color-mix()` on tokens (dark-mode support comes free).
- No new tokens: if spacing/ratio tokens ever get demanded, that is a `packages/tokens` change with a separate review — this spec deliberately works with the current set.
- Card view-toggle (Preview/Code) affordance shape stays as-is; only its styling is tokenized.

*Sources for the showcase patterns: 21st.dev component registry conventions (live micro-previews in cards, hidden overflow, large centered canvas with subtle grid texture, code-as-secondary with copy affordances, semantic CSS-variable theming). Token values: `packages/tokens/src/{shared,light,dark}.json`.*
