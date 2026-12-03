// 10 — Layout D · Halves 6 | 6: before / after, the only case for a symmetric split.
Deck.slide({
  id: "d-halves", section: "layouts", title: "D · Halves", className: "vg",
  html: `<div class="vn-grid">
    ${VG.head("D", ["Layouts", "Halves"], "Before and after, side by side")}
    <section class="vg-panel vn-c1 vn-w6 vn-r3 vn-h4" data-anim="up" data-delay="200"><span class="vn-index">BEFORE · ASSISTANT</span><h3 class="s-h3">One person, one chat</h3><p class="s-body s-muted">Fast for the person in the chair. Nothing is repeatable or shared.</p></section>
    <section class="vg-panel is-acc vn-c7 vn-w6 vn-r3 vn-h4" data-step="1" data-anim="up"><span class="vn-index" style="color:var(--deck-accent)">AFTER · FACTORY</span><h3 class="s-h3">Intent in, reviewed change out</h3><p class="s-body s-muted">Every step leaves an artifact. Every change passes the same gates.</p></section>
    ${VG.tag("Layout <b>D</b> · 6 | 6 · comparisons only")}
  </div>`,
  notes: "Symmetry signals comparison. Use it for nothing else.",
});
