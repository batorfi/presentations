# Vernier theme

Instrument precision for technical talks: hairlines, scales, cross-hairs and dimension lines, one amber accent,
Tufte-style charts. Geist + Geist Mono (SIL OFL, embedded). Light and dark (press **T**).

Demo deck: [`decks/ai-software-factories`](../../../decks/ai-software-factories/) · Mockups: the PNGs in this folder.

## Use it in a deck

```html
<link rel="stylesheet" href="../../framework/themes/vernier/fonts.css">
<link rel="stylesheet" href="../../framework/themes/vernier/tokens.css">
<link rel="stylesheet" href="../../framework/themes/vernier/theme.css">
<link rel="stylesheet" href="../../framework/deck.css">
<link rel="stylesheet" href="../../framework/plugins/tools.css">
<link rel="stylesheet" href="../../framework/themes/vernier/vernier.css">   <!-- shape library styles + motion -->
<link rel="stylesheet" href="deck.css">
…
<script src="../../framework/plugins/menu.js"></script>
<script src="../../framework/themes/vernier/vernier.js"></script>         <!-- shape library helpers, before the slides -->
```

## Files

| File | What it holds |
|---|---|
| `framework/themes/vernier/tokens.css` | `--vn-*` colours and fonts, light on `:root`, dark on `[data-theme="dark"]` (hand-written) |
| `framework/themes/vernier/theme.css` | maps `--vn-*` onto the `--deck-*` roles; square corners; mono labels; title bar on the page with a hairline |
| `framework/themes/vernier/fonts.css` | Geist 400/500/600/700 and Geist Mono 400/500, embedded (`node tools/embed-fonts.mjs framework/themes/vernier`) |
| `framework/themes/vernier/vernier.css` | shape-library classes (`.vn-ink`, `.vn-acc`, `.vn-spin`, `.vn-march` …) and the `.vn-meta` label row |
| `framework/themes/vernier/vernier.js` | `window.Vernier` helpers that return SVG markup |

## Colours

| Role | Light | Dark | Use |
|---|---|---|---|
| page | `#F7F7F5` | `#0E1012` | background, also the title bar |
| ink | `#16181A` (16.6:1) | `#ECEDEE` (16.3:1) | titles, body, key lines |
| mute | `#62666B` (5.4:1) | `#969BA1` (6.8:1) | secondary text, labels, other series |
| rule | `#DADCDF` | `#2A2E33` | grid, separators (decoration only) |
| accent (text) | `#A35A07` (4.9:1) | `#F2A33A` (9.1:1) | `--deck-accent`: kickers, highlighted values |
| accent (line) | `#B8680A` | `#F2A33A` | `--vn-accent-line`: strokes, large type, the moving parts |

One accent per slide, on the one thing that matters. State colours (wait, ok, delegated, info, danger) exist for pills and must be
paired with a word.

## Type

Geist for words, Geist Mono for numbers, indices, units and labels. Display tracking tightens with size (hero −0.05em, title −0.04em).
Slide header convention: `${ASF.meta("07", "Topic", "Subtopic")}` style row → `[07] · TOPIC · SUBTOPIC`, index in accent.

## Shape library (`window.Vernier`)

All helpers return a `<g>` for an `<svg class="s-svg vn" viewBox="…">`.

| Helper | Draws | Motion |
|---|---|---|
| `ruler({x,y,len,step,mid,major,h,dir})` | scale with minor/mid/major ticks | — |
| `tickRing({cx,cy,r,count,major,spin})` | ticks on a circle | slow spin |
| `reticle({cx,cy,r,spin,arc})` | rings, cross-hair, accent arc | arc counter-rotates |
| `dimension({x1,x2,y,label,draw})` | dimension line with arrows and a mono label | optional draw-in |
| `regMarks({x,y,w,h,s})`, `cross({x,y,s})` | registration corners, plus mark | — |
| `gate({cx,cy,s,label,blink})` | human gate diamond | optional blink |
| `ping({cx,cy,r})` | "alive / now" dot with pulse | ping |
| `packet({path,dur,r})` | dot travelling along a path (SMIL) | travel |

Motion classes for any SVG element: `vn-spin`, `vn-spin-slow`, `vn-spin-rev`, `vn-march` (dashed flow), `vn-ping`, `vn-blink`,
`vn-scan-x` / `vn-scan-y` (set `--vn-scan` and `--vn-scan-ms`), `vn-grow-x`, `vn-draw` (set `--vn-len`). All stop under reduced motion.

## Layout grid

12 × 6 field grid on a 12 px baseline: margins 120 left/right, 156 top (title bar 96 + 60), 96 bottom; column 107, row 108, gutter 36.
Theme values follow it (pad-top 60, pad-bottom 96, body 30/36, gap 36, every leading a multiple of 12).
Lay slides out with `.vn-grid` and `.vn-c{1-12} .vn-w{1-12} .vn-r{1-6} .vn-h{1-6}` (start / span), and check with the
overlay plugin `framework/plugins/grid.js` (**Shift+G**, or `?grid`). Demo deck: `decks/vernier-grid`.
Spec sheets in [grid/](grid/) (regenerate with `python3 grid/render-grid-sheets.py`); full guidance in Notion (Vernier téma › Rácsrendszer).

## Charts

Range-frame axes, direct labels instead of legends, one highlighted series in the accent and the rest muted, one annotation for the one
event that matters. Sample data is always labelled **Illustrative**.
