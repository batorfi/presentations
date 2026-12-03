// 04 — Anatomy, drawn on the real stage: margins → columns → rows → fields and baseline. Full-stage SVG behind the header.
(() => {
  const cx = (c) => 120 + c * 143, ry = (r) => 156 + r * 144;
  const dim = (x1, x2, y, t) => Vernier.dimension({ x1, x2, y, ext: 10, label: t });
  const dimV = (y1, y2, x, t) => `<g><path class="vn-ink" d="M${x} ${y1}V${y2}M${x - 10} ${y1}H${x + 10}M${x - 10} ${y2}H${x + 10}"/><text class="vn-t-mono" x="${x + 14}" y="${(y1 + y2) / 2 + 6}" font-size="18">${t}</text></g>`;
  Deck.slide({
    id: "anatomy", section: "system", title: "Anatomy", className: "vg",
    html: `
      <svg class="s-svg vn vg-full" viewBox="0 0 1920 1080" aria-hidden="true">
        <g data-step="4" data-anim="fade">${Array.from({ length: 90 }, (_, i) => `<path class="vn-rule" d="M0 ${i * 12}H1920" style="opacity:.5"/>`).join("")}</g>
        <g data-step="1" data-anim="fade">
          <rect class="vn-acc vn-dash" x="120" y="156" width="1680" height="828" style="stroke-width:2"/>
          ${dim(0, 120, 1056, "120")}${dim(1800, 1920, 1056, "120")}${dimV(96, 156, 1868, "60")}${dimV(984, 1040, 1868, "96")}
        </g>
        <g data-step="2" data-anim="fade">${Array.from({ length: 12 }, (_, c) => `<rect x="${cx(c)}" y="156" width="107" height="828" style="fill:var(--deck-accent-subtle);opacity:.55"/>`).join("")}
          ${dim(cx(0), cx(0) + 107, 1012, "107")}${dim(cx(0) + 107, cx(1), 1050, "36")}</g>
        <g data-step="3" data-anim="fade">${Array.from({ length: 6 }, (_, r) => `<rect x="120" y="${ry(r)}" width="1680" height="108" style="fill:var(--deck-accent-subtle);opacity:.45"/>`).join("")}</g>
        <g data-step="4" data-anim="fade">${Array.from({ length: 6 }, (_, r) => Array.from({ length: 12 }, (_, c) => `<rect class="vn-acc" x="${cx(c)}" y="${ry(r)}" width="107" height="108" style="stroke-width:1;fill:none"/>`).join("")).join("")}</g>
      </svg>
      <div class="vn-grid" style="position:relative;z-index:1">
        <div class="vg-head vn-c1 vn-w5 vn-r1 vn-h2" style="background:var(--deck-bg);padding-right:24px">
          <div class="vn-meta"><b>[03]</b><span>The system</span><span>Anatomy</span></div>
          <h2 class="s-h2">Margins, columns,<br>rows, fields</h2>
        </div>
        <ol class="vg-list vn-c1 vn-w4 vn-r3 vn-h4" style="background:var(--deck-bg)">
          <li data-step="1" data-anim="fade"><span class="vn-index">01</span><div><b>Margins</b><span class="s-small s-muted">120 sides · 156 top · 96 bottom</span></div></li>
          <li data-step="2" data-anim="fade"><span class="vn-index">02</span><div><b>12 columns</b><span class="s-small s-muted">107 wide, 36 apart</span></div></li>
          <li data-step="3" data-anim="fade"><span class="vn-index">03</span><div><b>6 rows</b><span class="s-small s-muted">108 tall = 3 body lines</span></div></li>
          <li data-step="4" data-anim="fade"><span class="vn-index">04</span><div><b>72 fields</b><span class="s-small s-muted">on a 12 px baseline</span></div></li>
        </ol>
      </div>`,
    notes: "Build the grid in four clicks: margins, columns, rows, then the fields with the baseline.",
  });
})();
