# 4 · Plugins

Each plugin is one file in `framework/plugins/`, loaded by a `<script>` tag **after `deck.js`** (and `menu.js` last). Load only
what the deck uses. Pointer tools need `tools.js` + `tools.css`.

| Plugin | Load | Purpose |
|---|---|---|
| tools | `tools.js`, `tools.css` | shared bookkeeping for the four pointer tools (always load with them) |
| laser | `laser.js` | **L** — glowing dot + optional trail |
| draw | `draw.js` | **D** — annotate live: ellipse/rect/line/arrow/curve; cleared when you leave the slide |
| text | `text.js` | **A** — click to type text over the slide; colour, size, move, delete; remembered per slide |
| highlighter | `highlighter.js` | **H** — freehand glowing highlighter (mouse, touch, pen); keep or fade; remembered per slide |
| lens | `lens.js` | **Z** — magnifier following the mouse |
| spotlight | `spotlight.js` | **S** — dims everything except a window under the mouse |
| timer | `timer.js` | **P** countdown in the title bar |
| morph | `morph.js` | shared-element transitions between slides |
| storyline | `storyline.js` | **G/O** — modal map of all slides by section; type a number to jump |
| references | `references.js` | **Shift+R** — sources, readings, videos and repos: a vertical slide, an overlay and `[n]` citation markers |
| speaker | `speaker.js` | **I** / click the name / `#bio` — responsive speaker card: bio, links, save-contact, QR codes |
| qr | `qr.js` | `.s-qr` — a link as a scannable QR code, computed offline |
| notes | `notes.js` | **N** — sticky-note board for Q&A and audience feedback; lanes, drag, export as Markdown |
| menu | `menu.js` | right-click menu + `?` shortcut help (**load last**) |
| marquee | `marquee.js` | scrolling headline |
| panzoom | `panzoom.js` | pan & zoom large images/SVG |
| typewriter | `typewriter.js` | text that types itself |
| background | `background.js` | animated algorithmic backgrounds (20 full-slide themes + 5 title-slide themes) |

Common behaviours: pointer tools draw in screen space (not magnified by the lens); settings persist; reduced motion disables motion.

## Pointer tools (laser · draw · highlighter · lens · spotlight)

Presenter-only live tools — nothing to author in slides. Settings (menu or `Deck.setSetting`): `laserColor laserSize(s|m|l) laserTrail`,
`inkColor inkWidth(s|m|l) inkShape`, `hlColor hlWidth(s|m|l) hlWidthPx(8–96) hlMode(keep|fade) hlBar(auto|always|hidden)`, `txColor txSize(20–260)`, `lensWidth lensSize lensZoom(2–4)`, `spotWidth spotSize spotShape(circle|rect) spotDim(0.5–0.9)
spotBorder(animated|static)`. Spotlight and lens exclude each other; spotlight works with the laser.

## Text

**A** turns it on; click anywhere and type (theme font, so it stays offline-safe). **Enter** = new line, **Esc** or a click elsewhere finishes the text, a click on an existing text edits it, dragging moves it.
**C** (or **Tab** while typing) cycles the colour; mouse wheel, **[ ]** (or **Ctrl/⌘ + ↑ ↓** while typing) change the size; they apply to the selected text and become the default for the next one.
**Delete** removes the selected text, **U** undoes the last text, **X** clears this slide's text while the tool is on, **Shift+X** clears everything (drawings, highlights, text). **Esc** twice turns the tool off.
Text lives on its own layer above ink and highlights, stays visible when you switch to laser/draw/highlighter, and is remembered per slide. Starting laser, draw or highlighter turns the text tool off (and vice versa). Settings: `txColor`, `txSize`; the touch toolbar follows `hlBar`. Load `text.js` after `highlighter.js`.

## Highlighter

**H** turns it on; drag with a mouse, finger or pen. A glowing ring follows the pointer while the tool is on. Strokes are a soft glow band
with a bright core, drawn as SVG in stage coordinates (sharp at any size, visible in the lens).
**M** switches *keep* (strokes stay) and *fade* (each stroke fades out about a second after you lift). **C** next colour (four theme colours),
**U** undo, **X** clear this slide's highlights, **Shift** while dragging = straight line, **Esc** off.
**Width on the fly:** mouse wheel (up = thicker) or **[** / **]**; the ring shows the true stroke size (8–96 stage px). On touch use the toolbar slider. The S/M/L presets replace the free size. Highlights are remembered per slide.
On touch devices a launcher button and a toolbar (Keep/Fade, colours, width, Undo, Clear, Done) appear; `hlBar` = `auto` (touch/pen only) | `always` | `hidden`.
It turns the laser and draw tools off (and they it). The old **H** help shortcut is now **?** only. Load `highlighter.js` after `draw.js`.
Demo: `decks/basic-tools/`.

## Timer

`Deck.configure({ timer: { minutes: 50 } })`. P start/pause/resume · Shift+P stop · R restart. Ring in the title bar: teal →
amber (last 20 %) → red (last 5 %); counts overrun after zero; survives reload. Title-bar-less slides show a small chip.

## Morph — shared-element transitions

```html
<!-- slide 3 -->  <div class="s-card" data-morph="arch"><h3>Architecture</h3></div>
<!-- slide 4 -->  <div class="s-card big" data-morph="arch"><h3>Architecture</h3><p>More…</p></div>
```
`data-morph-fit="uniform"` (pictures/SVG/text), `data-morph-duration`, `data-morph-delay` (stagger). Config `morph:{reach}`.
Skipped under reduced motion. Only visible elements morph. Rules depending on sibling order or `:hover` don't carry to the clone.
Demos: `decks/focus-morphs/slides/06…15`.

## Marquee — scrolling headline

```html
<div class="s-marquee" data-size="xl" data-wpm="120">Agents write the code. Engineers own the outcome.</div>
```
| Attribute | Meaning |
|---|---|
| `data-size` | `s m l xl` = 56 / 88 / 136 / 208 px |
| `data-wpm` | reading pace (default 120); speed clamped 60–260 px/s |
| `data-width` | CSS length or `bleed` (full stage width) |
| `data-height`, `data-align="center"`, `data-direction="ltr"`, `data-gap` (em), `data-fade="none"` | layout/behaviour |
| classes `is-rail` `is-accent` | dark band / accent text |

Seamless loop, restarts when the slide shows, runs only while on screen; static wrapped text under reduced motion.

## Pan & zoom

```html
<div class="s-panzoom" data-height="640px" data-views="Overview=0,0,4000,2250; Detail=1200,800,900,500">
  <img src="assets/big-map.png" alt="…">
</div>
```
Size: `data-width`/`data-height` (any CSS length, `fill` for remaining height), `data-aspect="16/9"`, `data-bleed` (whole area under the title bar —
use alone on a slide). `data-fit="contain|cover|width|height"`, `data-max-zoom` (default 4× picture size), `data-views="Name=x,y,w,h; …"` (picture pixels,
keys 1–9), `data-content-width/-height`, `data-minimap="off"`, `data-minimap-size`, `data-badge="off"`.
Mouse: drag pans, wheel/pinch zooms to pointer, double-click toggles. Keyboard: arrows keep changing slides; **E**, click, or Enter over it starts
*explore* (arrows pan, `+ −` zoom, `0` fit, `O` 100 %, `1–9` views, Esc/E leaves). Resets on slide change.

## Typewriter

```html
<div class="s-typewriter" data-size="l" data-cps="16" data-width="62%" data-style="bar">
  <p>Code is cheap now. **Judgement** is not.</p>
  <cite>Someone Wise</cite>
</div>
```
`data-size s|m|l|xl` (36/48/68/96 px) or `data-font-size`; `data-cps` (2–120); `data-rhythm="steady|natural"` (natural is deterministic);
`data-width`, `data-align`, `data-text-align`; `data-font serif|sans|mono`; `data-style bar|panel|rail`; `data-delay`; `data-cursor
bar|block|underscore|none`, `data-cursor-end="hide"`; `data-replay="off"`, `data-skip="off"`. Emphasis: `**x**`, `<em> <strong> <mark>`;
`<cite>`/`<footer>`/`.s-tw-by` = attribution typed last. Several on a slide type in sequence. Next-key finishes the text, next press moves on; **Y** retypes.
Whole text is laid out from the start (no reflow). Screen readers get all text; reduced motion shows it finished.

## Animated backgrounds

```js
Deck.configure({ background: "aurora" });                         // deck default
Deck.slide({ …, background: "circuit" });                          // this slide
Deck.slide({ …, background: { theme: "flow", intensity: 1.4, speed: 0.7, seed: 3, colors: ["#0F7B6C", "#3B6FB6"] } });
Deck.slide({ …, background: "none" });                             // plain slide
```
**Themes (20):** `constellation flow aurora ripples grid orbits waves circuit contours bokeh network hexgrid metro lattice branches pcb facets radar zodiac lanes`.

| Option | Meaning |
|---|---|
| `theme` | one of the names above (unknown → console warning, no background) |
| `intensity` | visibility multiplier (default 1; 0.3 whisper … 2 strong) |
| `speed` | pace multiplier (default 1) |
| `seed` | different random layout, identical every time |
| `colors` | 1–3 CSS colours (default: `--deck-accent`, `--deck-info`, `--deck-text-2`) |

Behaviour: one half-resolution `<canvas class="deck-bg">` behind the slides; a radial mask keeps the middle quiet and the edges stronger;
slides with a background get `.has-bg` (transparent). A new theme fades in after the slide settles; the same theme on the next slide carries on.
**Mode** (menu → View → Background, or **B**): Animated → Still → Off (persisted as `backgroundMode`). Reduced motion = one still frame.
**CPU safety:** 30 fps cap, per-theme canvas scale (0.25–0.5), pauses in hidden tabs and while a pointer tool is on (not on window blur —
Teams screen-share blurs the window), governor lowers 30 → 20 → 12 fps then still if frames run long. `Deck.background.stats()` reports it.
**Title-slide themes** — `edge-network`, `edge-branches`, `edge-pcb`, `edge-hex`, `edge-stars` draw only in the right quarter of the slide (x 1440–1920, on a small canvas that fades out toward the left), so a left-aligned title stays clear. Same options as the others; demo: `decks/title-backgrounds/`. A theme becomes one of these by returning `side: true` and keeping its geometry inside `RX…W` (`RX = 1440`).
Adding a theme: see [07-recipes.md](07-recipes.md#add-a-background-theme). Demo: `decks/backgrounds/`.

## Countdown lobby

`countdown.js` adds a full-screen "The presentation is about to begin in…" screen for the minutes before the talk: headline, big digits, deck title, author and duration, with a generative visual that shows how much time is left. At zero it celebrates (confetti, "Let’s begin") and waits for you; **Begin** (→ / Enter) closes it and replays slide 1's entrance.

```js
Deck.configure({ countdown: { title: "ADLC · Part 1", author: "Zsolt Batorfi", duration: "90 minutes",
                              minutes: 5, visual: "hourglass", show: false } });
```
All options are optional: `title` (default deck title), `author`, `duration` (default timer length), `minutes` (initial time, default **5**), `headline`, `startText`, `visual`, `show` (open at load), `autoStart`, `startTimer` (start the talk timer on Begin). `?lobby` in the URL also opens it.

Keys in the lobby: Space start/pause · `+`/`−` ±5 min · `V`/`Shift+V` next/previous visual · `R` reset · → / Enter begin · `K`/Esc close. `K` toggles it from any slide. Load `countdown.js` before `typewriter.js`/`panzoom.js` and `menu.js`.

Ten visuals (choice is remembered in the `countdownVisual` setting): `hourglass`, `tide`, `mosaic`, `fuse`, `summit`, `pendulum`, `puzzle`, `assembly`, `dominoes`, `sunrise`. The timer uses the wall clock, survives reloads, and drops to one frame per second under reduced motion. API: `Deck.countdown.{open, close, toggle, begin, start, pause, reset, adjust, setRemaining, visual, visuals, isOpen, state, stats}`.

## Storyline and menu

Storyline (G/O): modal listing slides grouped by section; arrows + Enter, or type a number then Enter. Menu (right-click): navigation, tools and their
settings, timer, view (theme, motion, background, fullscreen), help. The menu reads other plugins' registrations when opened, so load order only
matters in that `menu.js` should come after `Deck` exists.

## Writing your own plugin

See [07-recipes.md](07-recipes.md#write-a-plugin). Pattern: an IIFE; `Deck.on("ready", () => { … })`; read `Deck.slides[i].yourField`
and `Deck.config.yourKey`; react to `slidechange/beforeleave/theme/settings`; `Deck.addKeys` for hotkeys; expose `Deck.yourPlugin`; add styles in
`deck.css` or a plugin CSS file; only transform/opacity animation; honour `Deck.context(i).reduced()`; pause when `document.hidden`.

## Notes board

**N** (or right-click → *Notes board…*) opens a canvas of uniform sticky notes over the slide; **N** or **Esc** closes it, the slide never moves while it is open. Load `notes.js` after `storyline.js` and before `menu.js`.
**Click a lane** (anywhere in the column) to choose where the next note goes, then **Enter**; double-click empty lane space adds a note there. **Enter** adds a note in the active lane and you type at once; **Enter** again saves it and opens the next (**Shift+Enter** = new line in the note, **Esc** saves and stops). Each note records the slide and the time automatically.
Drag notes to arrange them (snaps to a grid); the lane is whichever column the note sits in. Keys **1–5** or **Tab** pick the lane new notes land in; double-click a lane name to rename it; *+ Lane* / *− Lane* add or remove lanes (max 5, the last one must be empty).
On a note: **✓** (or **Space**) marks it answered, **●** cycles its colour, **×** (or **Delete**) removes it, double-click (or **Shift+Enter**) edits, arrow keys nudge. **U** or **Ctrl/⌘+Z** undoes; *Clear all* asks twice.
**E** or *Export .md* downloads one Markdown file grouped by lane (`- [ ] text _(slide 8 · Title · 15:54)_`, answered notes `[x]`); *Copy .md* puts the same text on the clipboard.
Notes are stored in this browser per deck (`localStorage`), never sent anywhere, and survive a reload. Lane names for a deck: `Deck.configure({ notes: { lanes: ["Questions", "Feedback", "Follow-ups"] } })`.
API: `Deck.notes.toggle() / show() / hide() / markdown() / add(text, lane)`, `Deck.notes.count`.

## QR code

`qr.js` turns a link into a scannable code drawn as inline SVG. It needs no library and no network, so it works from `file://`. Load it anywhere before `menu.js`.

```html
<div class="s-qr" data-qr="https://example.com/feedback" data-label="Scan to share feedback" data-anim="zoom"></div>
```

`data-qr` (the text: link, `mailto:`, `WIFI:T:WPA;S:name;P:pass;;`) · `data-label` (line above) · `data-caption` (line under; default is the link, `""` hides it) · `data-size` (px, default 460; keep ≥ 360 for a room) · `data-ecc` (`L M Q H`, default M) · `data-style` (`square` is the most reliable, `rounded`, `dots`) · `data-layout="side"` (label to the left).
The code is always dark on a light card, because scanners need that contrast, also in the dark theme. Override with `--deck-qr-ink` / `--deck-qr-paper` only if the contrast stays high. Longer text makes a denser code; keep links short and test with a phone from the back of the room.
API: `Deck.qr.svg(text, { ecc, style, quiet })`, `Deck.qr.matrix(text, ecc)`, `Deck.qr.render(el)` after changing `data-*`.

## Speaker card

`speaker.js` shows a profile of the presenter that the audience can open from the published deck, also on a phone: the card is drawn outside the scaled stage as a real responsive page.

```html
<script src="../../speakers/zsolt-batorfi.js"></script>    <!-- the profile (public data), before the config -->
<script src="../../framework/plugins/speaker.js"></script>  <!-- after qr.js -->
Deck.configure({ speaker: "zsolt-batorfi" })                // slug in window.DeckSpeakers, or the profile object
<div data-speaker-open>presenter name</div>                 // click target on any slide
Deck.speakerSlide({ section: "next" })                      // optional closing "About the speaker" slide
```

Opens from a click on any `data-speaker-open` element, **I**, the link `…/deck/#bio`, or the closing slide. **Esc** or **I** closes; **Shift+I** shows the QR codes full screen. Save contact builds a `.vcf` in the browser. Email, phone and WhatsApp show after a tap. EN/HU toggle appears when the profile has `intro.hu`. Profile fields live in `speakers/<slug>.js`; optional `photo`, default is a monogram. Everything in a profile is public once the deck is published. API: `Deck.speaker.open/close/toggle/contactMode/vcard`.

## References

`references.js` shows sources, readings, videos, repos and other related material, each with a title, a short description and a link. Categories are stacked vertically on the slide, with the cards of a category in a row.

```html
<script src="../../references/adlc.js"></script>               <!-- the list (public data), before the config -->
<script src="../../framework/plugins/references.js"></script>
Deck.configure({ references: "adlc" })                          // slug in window.DeckReferences, or the object
<span data-ref="graphrag">any text</span>                       // citation marker [n]; "a,b" cites several
Deck.referencesSlide({ section: "close" })                      // slide(s) from the list; perRow (3), maxRows (3) per slide
```

List shape (`references/<slug>.js`; text is a string or `{ en, hu }`):
`{ title, categories: [{ id, label, icon?, items: [{ id, title, desc, url, placeholder? }] }] }`. Category ids with an icon: `sources readings videos repos tools other`. The number of an item is its position in the list. Long lists continue on numbered slides, and a category continues on the next slide with "(continued)". Entries marked `placeholder: true` show a "Placeholder" tag and log a console warning until you replace them.

The overlay opens with **Shift+R**, the right-click menu, a click on a marker or the "Links" button on the slide. It lists every item by category and shows the items cited on the current slide first ("This slide"). Each item shows the slides that cite it, and a click jumps there. *Copy all links* and *Export Markdown* are in the bar. It is a real responsive page, so it works on a phone. API: `Deck.references.open(id?) / close() / toggle() / markdown() / items`. The list is public once the deck is published.

## Grid overlay (`plugins/grid.js`)

**Shift+G** draws the layout grid over the current slide: content frame, column × row fields, gutters, numbered columns and rows,
and the baseline. Open a deck with `?grid` to start with it on. It reads `--deck-grid-cols`, `--deck-grid-rows`, `--deck-grid-gutter`,
`--deck-grid-row` and `--deck-grid-baseline` from the theme (Vernier sets 12 × 6, 36, 108, 12) plus the `--deck-pad-*` and
`--deck-titlebar-h` values; a theme without them gets 12 columns with `--deck-gap` gutters. Pointer events pass through.
