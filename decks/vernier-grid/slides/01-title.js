// 01 — Title, composed on the grid: hero rows 2–3, lead row 4, byline row 6; a live miniature of the grid on columns 9–12.
Deck.slide({
  id: "title", section: "intro", title: "The Vernier Grid", navTitle: "Title", titlebar: false, className: "vg",
  html: `<div class="vn-grid">
    <div class="vn-meta vn-c1 vn-w8 vn-r1" data-anim="fade"><b>[00]</b><span>Vernier theme</span><span>Layout grid</span></div>
    <h1 class="s-hero vn-c1 vn-w8 vn-r2 vn-h2" data-anim="up" data-delay="100">The Vernier<br>Grid</h1>
    <p class="s-lead vn-c1 vn-w6 vn-r4" data-anim="up" data-delay="250">Twelve columns, six rows, one 12 px baseline. Every slide in the series stands on it.</p>
    <div class="vn-meta vn-c1 vn-w8 vn-r6" style="align-self:end" data-anim="fade" data-delay="400"><span style="color:var(--deck-text)">[Speaker name]</span><span>[Event]</span><span>Press Shift+G</span></div>
    <div class="vn-c9 vn-w4 vn-r1 vn-h6" data-anim="fade" data-delay="200">
      <svg class="s-svg vn vg-fill" viewBox="0 0 536 828" aria-hidden="true">
        ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 4 }, (_, c) => `<rect class="vn-rule" x="${c * 143}" y="${r * 144}" width="107" height="108" style="${(r + c) % 5 === 2 ? "fill:var(--deck-accent-subtle)" : ""}"/>`).join("")).join("")}
        ${Vernier.reticle({ cx: 286 - 18 + 18, cy: 414, r: 120, spin: true, arc: 100 })}
        ${Vernier.ruler({ x: 0, y: 828, len: 536, step: 12, mid: 3, major: 12, h: 5 })}
      </svg></div>
  </div>`,
  notes: "A demo of the Vernier layout grid. Press Shift+G on any slide to see the 12 × 6 fields and the 12 px baseline.",
});
