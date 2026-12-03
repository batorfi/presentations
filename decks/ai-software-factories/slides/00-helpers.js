// Deck helpers (not a slide). The mono meta row that opens most Vernier slides: [NN] · TOPIC · SUBTOPIC.
window.ASF = {
  meta(n, ...parts) {
    return `<div class="vn-meta" data-anim="fade"><b>[${n}]</b>${parts.map((p) => `<span>${p}</span>`).join("")}</div>`;
  },
};

// Section divider markup shared by the three section slides.
window.ASF_SECTION = (n, title, lead) => {
  const ch = ["Why factories", "Anatomy", "Running it", "Wrap-up"];
  const pos = (n - 0.5) / 4 * 1680;
  return `
    <div class="vn-meta" data-anim="fade"><b>SECTION</b><span>${n} of 4</span></div>
    <div class="asf-section-body">
      <div class="asf-section-main" data-anim="up">
        <div class="asf-section-no">${String(n).padStart(2, "0")}</div>
        <h2 class="s-title">${title}</h2>
        <p class="s-lead">${lead}</p>
      </div>
      <div class="asf-section-list" data-anim="fade" data-delay="250">
        ${ch.map((t, i) => `<div class="${i + 1 === n ? "is-now" : i + 1 < n ? "is-done" : ""}"><span class="vn-index">${String(i + 1).padStart(2, "0")}</span><span>${t}</span><span class="vn-index">${i + 1 === n ? "◀ NOW" : i + 1 < n ? "✓" : ""}</span></div>`).join("")}
      </div>
    </div>
    <svg class="s-svg vn" viewBox="0 0 1680 50" style="width:1680px;height:50px" aria-hidden="true">
      ${Vernier.ruler({ x: 0, y: 40, len: 1680, step: 24, mid: 5, major: 35, h: 6 })}
      <path class="vn-ink" d="M0 40H${pos}" style="stroke-width:3"/>
      <g class="vn-acc"><path d="M${pos} 6V46M${pos - 8} 6H${pos + 8}"/></g>
    </svg>`;
};

// Swiss-style photographic poster: black-and-white photo, one big flush-left headline on a 12-column grid, one amber mark.
// layout: "bleed" (photo behind, scrim from the left) · "split" (photo on the right half) · "circle" (photo cropped to a circle).
window.ASF_POSTER = ({ img, alt, layout = "bleed", no, kicker, title, sub, credit = "PHOTO · UNSPLASH · CC0" }) => `
  <figure class="asf-ph is-${layout}" data-anim="fade"><img src="assets/photos/${img}" alt="${alt}"></figure>
  <svg class="s-svg vn asf-poster-grid" viewBox="0 0 1920 1080" aria-hidden="true">
    ${Array.from({ length: 12 }, (_, i) => `<path class="vn-rule" d="M${120 + i * 143} 0V1080M${227 + i * 143} 0V1080" style="opacity:.45"/>`).join("")}
    ${Vernier.cross({ x: 120, y: 980, s: 14, cls: "vn-ink" })}
  </svg>
  <div class="asf-poster-text">
    <div class="asf-poster-top" data-anim="fade" data-delay="200"><span class="asf-poster-no">${no}</span><span>${kicker}</span></div>
    <div class="asf-poster-main">
      <span class="asf-poster-bar" data-anim="left" data-delay="350"></span>
      <h2 class="asf-poster-h" data-anim="up" data-delay="250">${title}</h2>
      <p class="asf-poster-sub" data-anim="up" data-delay="450">${sub}</p>
    </div>
    <div class="asf-poster-foot" data-anim="fade" data-delay="600"><span>${credit}</span><span>AI SOFTWARE FACTORIES</span></div>
  </div>`;
