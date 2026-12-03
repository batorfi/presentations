/* Grid overlay — Shift+G shows the layout grid over the current slide (fields, gutters, baseline, margins).
   Theme-agnostic: reads --deck-grid-cols / -rows / -gutter / -row / -baseline and the --deck-pad-* / --deck-titlebar-h
   variables. A theme without grid variables gets 12 columns and the theme's padding. Open a deck with ?grid to start with it on.
   Pointer events pass through; nothing is saved. */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  let el = null;

  function num(style, name, fallback) {
    const v = parseFloat(style.getPropertyValue(name));
    return Number.isFinite(v) ? v : fallback;
  }

  function build() {
    const st = getComputedStyle(document.documentElement);
    const W = 1920, H = 1080;
    const padX = num(st, "--deck-pad-x", 120), tb = num(st, "--deck-titlebar-h", 96);
    const padTop = num(st, "--deck-pad-top", 64), padBottom = num(st, "--deck-pad-bottom", 72);
    const cols = num(st, "--deck-grid-cols", 12), rows = num(st, "--deck-grid-rows", 0);
    const gut = num(st, "--deck-grid-gutter", num(st, "--deck-gap", 32)), base = num(st, "--deck-grid-baseline", 0);
    const x0 = padX, y0 = tb + padTop, cw = W - 2 * padX, ch = H - y0 - padBottom;
    const colW = (cw - (cols - 1) * gut) / cols;
    const rowH = rows ? num(st, "--deck-grid-row", (ch - (rows - 1) * gut) / rows) : ch;
    const nRows = rows || 1;

    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("aria-hidden", "true");
    let s = "";
    if (base > 0) for (let y = 0; y <= H; y += base) s += `<path d="M0 ${y}H${W}" class="g-base${y % (base * 3) === 0 ? " is-major" : ""}"/>`;
    for (let r = 0; r < nRows; r++)
      for (let c = 0; c < cols; c++)
        s += `<rect class="g-field" x="${x0 + c * (colW + gut)}" y="${y0 + r * (rowH + gut)}" width="${colW}" height="${rowH}"/>`;
    s += `<rect class="g-frame" x="${x0}" y="${y0}" width="${cw}" height="${ch}"/>`;
    for (let c = 0; c < cols; c++) s += `<text class="g-num" x="${x0 + c * (colW + gut) + 6}" y="${y0 - 8}">${c + 1}</text>`;
    for (let r = 0; r < (rows || 0); r++) s += `<text class="g-num" x="${x0 - 30}" y="${y0 + r * (rowH + gut) + 18}">${r + 1}</text>`;
    s += `<text class="g-label" x="${W - padX}" y="${H - 24}" text-anchor="end">GRID ${cols} × ${rows || "—"} · COL ${Math.round(colW)} · GUTTER ${gut}${base ? ` · BASELINE ${base}` : ""} · SHIFT+G</text>`;
    svg.innerHTML = s;

    const wrap = document.createElement("div");
    wrap.className = "deck-grid-overlay";
    wrap.appendChild(svg);
    return wrap;
  }

  function show(on) {
    const stage = document.querySelector(".deck-stage");
    if (!stage) return;
    if (on && !el) { el = build(); stage.appendChild(el); }
    else if (!on && el) { el.remove(); el = null; }
  }
  const toggle = () => show(!el);

  const css = document.createElement("style");
  css.textContent = `
    .deck-grid-overlay { position: absolute; inset: 0; z-index: 40; pointer-events: none; color: var(--deck-accent); }
    .deck-grid-overlay svg { width: 100%; height: 100%; display: block; }
    .deck-grid-overlay .g-base { stroke: currentColor; stroke-width: 1; opacity: .10; }
    .deck-grid-overlay .g-base.is-major { opacity: .2; }
    .deck-grid-overlay .g-field { fill: currentColor; fill-opacity: .07; stroke: currentColor; stroke-opacity: .5; stroke-width: 1; }
    .deck-grid-overlay .g-frame { fill: none; stroke: currentColor; stroke-width: 2; stroke-dasharray: 8 6; }
    .deck-grid-overlay .g-num { fill: currentColor; font: 500 14px var(--deck-font-mono, monospace); }
    .deck-grid-overlay .g-label { fill: currentColor; font: 500 16px var(--deck-font-mono, monospace); letter-spacing: .06em; }`;
  document.head.appendChild(css);

  Deck.addKeys(["Shift+g"], toggle, "Layout grid overlay", "View");
  Deck.on("ready", () => { if (/[?&]grid\b/.test(location.search)) show(true); });
  Deck.grid = { show, toggle };
})();
