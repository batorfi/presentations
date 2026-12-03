// 16 — When to leave the grid: three allowed exceptions, as Layout E.
(() => {
  const X = [
    ["Photos and backgrounds", "may bleed to the stage edge; the text on them stays on the grid.", `<rect x="0" y="0" width="536" height="250" style="fill:var(--deck-muted);opacity:.45"/><rect class="vn-ink" x="36" y="72" width="250" height="108" style="fill:var(--deck-bg)"/>`],
    ["Decorative geometry", "rulers, reticles and registration marks may sit in the margin if they carry no content.", `${Vernier.ruler({ x: 20, y: 40, len: 496, step: 12, mid: 3, major: 12, h: 6 })}${Vernier.reticle({ cx: 268, cy: 150, r: 70, spin: true })}`],
    ["One crossing per slide", "an annotation leader may cross one gutter. Never more than one.", `<rect class="vn-rule" x="0" y="40" width="250" height="180"/><rect class="vn-rule" x="286" y="40" width="250" height="180"/><path class="vn-acc" d="M120 160L200 100H420"/><circle class="vn-f-acc" cx="120" cy="160" r="6"/>`],
  ];
  Deck.slide({
    id: "breaking", section: "rules", title: "Leaving the grid", className: "vg",
    html: `<div class="vn-grid">
      ${VG.head("07", ["Rules", "Exceptions"], "Three ways to leave the grid")}
      ${X.map(([t, d, svg], i) => `<section class="vg-cell vn-c${i * 4 + 1} vn-w4 vn-r3 vn-h4" ${i ? `data-step="${i}"` : ""} data-anim="up">
        <svg class="s-svg vn" viewBox="0 0 536 250" style="width:100%;height:250px" aria-hidden="true">${svg}</svg>
        <h3 class="s-h3">${t}</h3><p class="s-small s-muted">${d}</p></section>`).join("")}
    </div>`,
    notes: "Break the grid on purpose, and only in these ways.",
  });
})();
