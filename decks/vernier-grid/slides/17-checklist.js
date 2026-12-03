// 17 — Checklist and the overlay key. Layout B mirrored: list on 7 columns, key on 4.
Deck.slide({
  id: "checklist", section: "rules", title: "Checklist", className: "vg",
  html: `<div class="vn-grid">
    ${VG.head("08", ["Rules", "Before you present"], "Five checks per slide")}
    <ul class="vg-list vn-c1 vn-w7 vn-r3 vn-h4" data-focus="reveal" data-focus-release>
      <li><span class="vn-index">☐</span><div><b>Every edge on a column or row line</b></div></li>
      <li><span class="vn-index">☐</span><div><b>Label row, title and source in their usual place</b></div></li>
      <li><span class="vn-index">☐</span><div><b>Body text no wider than 7 columns</b></div></li>
      <li><span class="vn-index">☐</span><div><b>Spacing from 12 · 24 · 36 · 48 · 72 · 108 · 144</b></div></li>
      <li><span class="vn-index">☐</span><div><b>One accent, one main element, an empty field</b></div></li>
    </ul>
    <div class="vn-c9 vn-w4 vn-r3 vn-h4" style="display:flex;flex-direction:column;gap:24px" data-anim="up" data-delay="300">
      <span class="vn-index">SEE THE GRID ON ANY SLIDE</span>
      <div style="display:flex;gap:12px;align-items:center"><span class="vg-key">Shift</span><span class="s-h3">+</span><span class="vg-key">G</span></div>
      <p class="s-small s-muted">Or open the deck with <span class="s-mono">?grid</span> in the address.</p>
    </div>
  </div>`,
  notes: "Close with the overlay: Shift+G on any slide of any Vernier deck.",
});
