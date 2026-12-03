// Deck helpers (not a slide). Mono meta row [NN] · SECTION · TOPIC, and a day ruler shared by several slides.
window.AW = {
  meta(n, ...parts) {
    return `<div class="vn-meta" data-anim="fade"><b>[${String(n).padStart(2, "0")}]</b>${parts.map((p) => `<span>${p}</span>`).join("")}</div>`;
  },
  // Day ruler 09:00–17:00 across w px; marker at hour h (decimal), e.g. 9.25 for 09:15.
  dayRuler({ w = 1680, y = 40, at = null, label = "" } = {}) {
    const x = (h) => ((h - 9) / 8) * w;
    const hours = Array.from({ length: 9 }, (_, i) => `<text class="vn-t-mono" x="${x(9 + i)}" y="${y + 34}" text-anchor="${i === 0 ? "start" : i === 8 ? "end" : "middle"}" font-size="18">${String(9 + i).padStart(2, "0")}:00</text>`).join("");
    const mk = at == null ? "" : `<g><path class="vn-acc" d="M${x(at)} ${y - 34}V${y + 6}M${x(at) - 8} ${y - 34}H${x(at) + 8}" style="stroke-width:2.5"/>${label ? `<text class="vn-t-mono vn-t-acc" x="${x(at) + 14}" y="${y - 18}" font-size="18">${label}</text>` : ""}</g>`;
    return `${Vernier.ruler({ x: 0, y, len: w, step: w / 32, mid: 2, major: 4, h: 7 })}${hours}${mk}`;
  },
};
