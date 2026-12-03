// Deck helpers (not a slide).
window.VG = {
  // Header block for rows 1–2: mono meta row (24) + 12 + title (2 × 84). Fits 252 = 2 fields + gutter.
  head(n, parts, title, { cols = 8, rows = 2, size = "s-title" } = {}) {
    return `<div class="vg-head vn-c1 vn-w${cols} vn-r1 vn-h${rows}">
      <div class="vn-meta" data-anim="fade"><b>[${n}]</b>${parts.map((p) => `<span>${p}</span>`).join("")}</div>
      <h2 class="${size}" data-anim="up" data-delay="100">${title}</h2></div>`;
  },
  // Caption anchored to the bottom of row 6, right columns.
  tag(text, cols = "vn-c9 vn-w4") { return `<div class="vg-tag ${cols} vn-r6" data-anim="fade" data-delay="500">${text}</div>`; },
  // A miniature 12 × 6 grid with highlighted blocks [c, w, r, h, kind].
  mini(blocks, { w = 393, label = "" } = {}) {
    const s = w / 1680, colW = 107 * s, g = 36 * s, rowH = 108 * s, H = 828 * s;
    let out = "";
    for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) out += `<rect class="vn-rule" x="${(c * (colW + g)).toFixed(1)}" y="${(r * (rowH + g)).toFixed(1)}" width="${colW.toFixed(1)}" height="${rowH.toFixed(1)}"/>`;
    for (const [c, cw, r, rh, k] of blocks) {
      const x = (c - 1) * (colW + g), y = (r - 1) * (rowH + g), ww = cw * colW + (cw - 1) * g, hh = rh * rowH + (rh - 1) * g;
      out += k === "text"
        ? `<rect class="vn-ink" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${ww.toFixed(1)}" height="${hh.toFixed(1)}" style="stroke-width:2;fill:var(--deck-bg)"/><path class="vn-mute" d="M${(x + 8).toFixed(1)} ${(y + 12).toFixed(1)}h${(ww * 0.6).toFixed(1)}" style="stroke-width:5"/>`
        : k === "photo"
        ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${ww.toFixed(1)}" height="${hh.toFixed(1)}" style="fill:var(--deck-muted);opacity:.55"/>`
        : `<rect class="vn-acc vn-f-sub" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${ww.toFixed(1)}" height="${hh.toFixed(1)}" style="stroke-width:2"/>`;
    }
    return `<svg class="s-svg vn" viewBox="0 0 ${w} ${H.toFixed(0)}" style="width:${w}px;height:${H.toFixed(0)}px" aria-hidden="true">${out}</svg>`;
  },
};
