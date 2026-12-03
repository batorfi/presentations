// Deck helpers (not a slide). Mono meta row [NN] · SECTION · TOPIC, and a day ruler shared by several slides.
window.AW = {
  meta(n, ...parts) {
    return `<div class="vn-meta" data-anim="fade"><b>[${(typeof n === "number" ? String(n).padStart(2, "0") : n)}]</b>${parts.map((p) => `<span>${p}</span>`).join("")}</div>`;
  },
  // Day ruler 09:00–17:00 across w px; marker at hour h (decimal), e.g. 9.25 for 09:15.
  dayRuler({ w = 1680, y = 40, at = null, label = "" } = {}) {
    const x = (h) => ((h - 9) / 8) * w;
    const hours = Array.from({ length: 9 }, (_, i) => `<text class="vn-t-mono" x="${x(9 + i)}" y="${y + 34}" text-anchor="${i === 0 ? "start" : i === 8 ? "end" : "middle"}" font-size="18">${String(9 + i).padStart(2, "0")}:00</text>`).join("");
    const mk = at == null ? "" : `<g><path class="vn-acc" d="M${x(at)} ${y - 34}V${y + 6}M${x(at) - 8} ${y - 34}H${x(at) + 8}" style="stroke-width:2.5"/>${label ? `<text class="vn-t-mono vn-t-acc" x="${x(at) + 14}" y="${y - 18}" font-size="18">${label}</text>` : ""}</g>`;
    return `${Vernier.ruler({ x: 0, y, len: w, step: w / 32, mid: 2, major: 4, h: 7 })}${hours}${mk}`;
  },
};

// Swiss-style photographic poster: black-and-white photo, one big flush-left headline, one amber bar.
// layout: "bleed" (photo behind, scrim from the left) · "split" (photo on the right half) · "circle".
window.AW_POSTER = ({ img, alt, layout = "bleed", no, kicker, title, sub, credit = "PHOTO · UNSPLASH · CC0" }) => `
  <figure class="aw-ph is-${layout}" data-anim="fade"><img src="assets/photos/${img}" alt="${alt}"></figure>
  <svg class="s-svg vn aw-frame" viewBox="0 0 1920 1080" aria-hidden="true">
    ${Array.from({ length: 12 }, (_, i) => `<path class="vn-rule" d="M${120 + i * 143} 0V1080M${227 + i * 143} 0V1080" style="opacity:.35"/>`).join("")}
    ${Vernier.cross({ x: 120, y: 980, s: 14, cls: "vn-ink" })}
  </svg>
  <div class="aw-poster-text">
    <div class="aw-poster-top" data-anim="fade" data-delay="200"><span class="aw-poster-no">${no}</span><span>${kicker}</span></div>
    <div class="aw-poster-main">
      <span class="aw-poster-bar" data-anim="left" data-delay="350"></span>
      <h2 class="aw-poster-h" data-anim="up" data-delay="250">${title}</h2>
      <p class="aw-poster-sub" data-anim="up" data-delay="450">${sub}</p>
    </div>
    <div class="aw-poster-foot" data-anim="fade" data-delay="600"><span>${credit}</span><span>ADLC WORKSHOP</span></div>
  </div>`;

// Evidence slides: source line at the foot of the slide, and a big-number tile.
AW.src = (...refs) => `<p class="aw-src" data-anim="fade" data-delay="900"><b>SOURCE</b>${refs.map((r) => `<span>${r}</span>`).join("")}</p>`;
AW.stat = (n, unit, label, delay = 0) => `<div class="aw-stat" data-anim="up" data-delay="${delay}"><span class="aw-stat-n">${n}<small>${unit}</small></span><span class="aw-stat-l">${label}</span></div>`;
