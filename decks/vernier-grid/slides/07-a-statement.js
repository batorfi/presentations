// 07 — Layout A · Statement: header 8 columns, body 7 columns from row 3, right third empty.
Deck.slide({
  id: "a-statement", section: "layouts", title: "A · Statement", className: "vg",
  html: `<div class="vn-grid">
    ${VG.head("A", ["Layouts", "Statement"], "Agents do the work.<br>People decide.")}
    <p class="s-lead vn-c1 vn-w7 vn-r3 vn-h2" data-anim="up" data-delay="250">In an AI software factory every station is run by an agent and every gate by a person. The grid gives that sentence room: no picture, no decoration, a third of the slide left empty.</p>
    ${VG.tag("Layout <b>A</b> · title 8 · text 7 · 4 empty")}
  </div>`,
  notes: "One statement, plenty of white. The empty third is part of the layout.",
});
