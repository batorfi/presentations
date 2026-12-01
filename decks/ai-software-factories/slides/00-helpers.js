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
