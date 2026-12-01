/* VERNIER shape library — tiny helpers that return SVG markup strings for the theme's precision primitives.
   Use them inside a slide's html template, within <svg class="s-svg vn" viewBox="…">…</svg>:

     ${Vernier.reticle({ cx: 200, cy: 200, r: 120, spin: true })}

   Every helper returns a <g>. Coordinates are in the SVG's own units. Classes come from vernier.css.
   Offline-safe, no dependencies. Load after deck.js:  <script src="../../framework/themes/vernier/vernier.js"></script> */
(function () {
  const f = (n) => (Math.round(n * 10) / 10).toString();
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /** Ruler: ticks every `step`, longer every `mid` and `major`. dir "h" (ticks up) or "v" (ticks left). */
  function ruler({ x = 0, y = 0, len = 400, step = 10, mid = 5, major = 10, h = 8, dir = "h", baseline = true, cls = "vn-mute" } = {}) {
    let d = "";
    const n = Math.floor(len / step);
    for (let i = 0; i <= n; i++) {
      const t = i % major === 0 ? h * 2.4 : i % mid === 0 ? h * 1.6 : h;
      d += dir === "h" ? `M${f(x + i * step)} ${f(y)}V${f(y - t)}` : `M${f(x)} ${f(y + i * step)}H${f(x - t)}`;
    }
    const base = baseline ? (dir === "h" ? `<path class="vn-rule" d="M${f(x)} ${f(y)}H${f(x + len)}"/>` : `<path class="vn-rule" d="M${f(x)} ${f(y)}V${f(y + len)}"/>`) : "";
    return `<g>${base}<path class="${cls}" d="${d}"/></g>`;
  }

  /** Tick ring: `count` ticks on a circle, every `major`th longer. spin: "slow" | true | false. */
  function tickRing({ cx = 0, cy = 0, r = 100, count = 72, major = 6, len = 8, majorLen = 18, spin = "slow", cls = "vn-mute" } = {}) {
    let d = "";
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2, l = i % major === 0 ? majorLen : len;
      d += `M${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}L${f(cx + (r - l) * Math.cos(a))} ${f(cy + (r - l) * Math.sin(a))}`;
    }
    const k = spin === "slow" ? "vn-spin-slow" : spin ? "vn-spin" : "";
    return `<g class="${k}"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r + 2)}" fill="none" stroke="none"/><path class="${cls}" d="${d}"/></g>`;
  }

  /** Reticle: outer circle, inner circle, accent cross-hair, rotating accent arc. */
  function reticle({ cx = 0, cy = 0, r = 100, spin = true, arc = 90 } = {}) {
    const a = (arc / 180) * Math.PI, x2 = cx + r * Math.sin(a), y2 = cy - r * Math.cos(a);
    const c = r * 0.32;
    return `<g>
      <circle class="vn-rule" cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/>
      <circle class="vn-ink" cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 0.5)}"/>
      <path class="vn-rule" d="M${f(cx - r * 1.15)} ${f(cy)}H${f(cx + r * 1.15)}M${f(cx)} ${f(cy - r * 1.15)}V${f(cy + r * 1.15)}"/>
      <g class="${spin ? "vn-spin-rev" : ""}"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r + 3)}" fill="none" stroke="none"/>
        <path class="vn-acc" d="M${f(cx)} ${f(cy - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x2)} ${f(y2)}"/></g>
      <path class="vn-acc" d="M${f(cx - c)} ${f(cy)}H${f(cx + c)}M${f(cx)} ${f(cy - c)}V${f(cy + c)}"/>
      <circle class="vn-f-acc" cx="${f(cx)}" cy="${f(cy)}" r="5"/></g>`;
  }

  /** Dimension line between x1 and x2 at y, with extension lines, arrowheads and a mono label. */
  function dimension({ x1 = 0, x2 = 200, y = 0, ext = 16, label = "", draw = false } = {}) {
    const k = draw ? ` class="vn-ink vn-draw" style="--vn-len:${f(x2 - x1)}"` : ` class="vn-ink"`;
    return `<g>
      <path class="vn-mute" d="M${f(x1)} ${f(y - ext)}V${f(y + ext)}M${f(x2)} ${f(y - ext)}V${f(y + ext)}"/>
      <path${k} d="M${f(x1)} ${f(y)}H${f(x2)}"/>
      <path class="vn-f-ink" d="M${f(x1)} ${f(y)}l12 -5v10zM${f(x2)} ${f(y)}l-12 -5v10z"/>
      ${label ? `<text class="vn-t-mono" x="${f((x1 + x2) / 2)}" y="${f(y - 12)}" text-anchor="middle" font-size="18">${esc(label)}</text>` : ""}</g>`;
  }

  /** Registration marks in the four corners of a box. */
  function regMarks({ x = 0, y = 0, w = 100, h = 100, s = 24, cls = "vn-mute" } = {}) {
    return `<g><path class="${cls}" d="M${f(x)} ${f(y + s)}V${f(y)}H${f(x + s)}M${f(x + w - s)} ${f(y)}H${f(x + w)}V${f(y + s)}M${f(x + w)} ${f(y + h - s)}V${f(y + h)}H${f(x + w - s)}M${f(x + s)} ${f(y + h)}H${f(x)}V${f(y + h - s)}"/></g>`;
  }

  /** Cross mark (registration plus). */
  function cross({ x = 0, y = 0, s = 12, cls = "vn-ink" } = {}) {
    return `<path class="${cls}" d="M${f(x - s)} ${f(y)}H${f(x + s)}M${f(x)} ${f(y - s)}V${f(y + s)}"/>`;
  }

  /** Human gate: a diamond, optionally blinking, with a mono label above. */
  function gate({ cx = 0, cy = 0, s = 22, label = "", blink = false, fill = true } = {}) {
    return `<g>
      <path class="vn-acc ${blink ? "vn-blink" : ""}" ${fill ? 'style="fill:var(--deck-bg)"' : ""} d="M${f(cx)} ${f(cy - s)}L${f(cx + s)} ${f(cy)}L${f(cx)} ${f(cy + s)}L${f(cx - s)} ${f(cy)}Z"/>
      ${label ? `<text class="vn-t-mono vn-t-acc" x="${f(cx)}" y="${f(cy - s - 12)}" text-anchor="middle" font-size="16">${esc(label)}</text>` : ""}</g>`;
  }

  /** Ping: concentric pulse around a dot — "alive" / "now". */
  function ping({ cx = 0, cy = 0, r = 10 } = {}) {
    return `<g><circle class="vn-acc vn-ping" cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 1.6)}"/><circle class="vn-f-acc" cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/></g>`;
  }

  /** A travelling packet along a path (SMIL, works offline). */
  function packet({ path = "M0 0H100", dur = 4, r = 7, begin = 0 } = {}) {
    return `<circle class="vn-f-acc" r="${f(r)}"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${path}"/></circle>`;
  }

  window.Vernier = { ruler, tickRing, reticle, dimension, regMarks, cross, gate, ping, packet };
})();
