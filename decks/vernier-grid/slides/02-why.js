// 02 — Why a grid. Layout A (statement): header on 8 columns, list on 7, the right third left empty on purpose.
Deck.slide({
  id: "why", section: "intro", title: "Why a grid", className: "vg",
  html: `<div class="vn-grid">
    ${VG.head("01", ["Intro", "After Müller-Brockmann"], "A grid turns many slides<br>into one series")}
    <ul class="vg-list vn-c1 vn-w7 vn-r3 vn-h4" data-focus="reveal" data-focus-release>
      <li><span class="vn-index">01</span><div><b>The grid comes from the type</b><span class="s-small s-muted">Field height is three body lines; every size is a multiple of the 12 px unit.</span></div></li>
      <li><span class="vn-index">02</span><div><b>The gap is one empty line</b><span class="s-small s-muted">36 px between fields, across and down: the body leading.</span></div></li>
      <li><span class="vn-index">03</span><div><b>The same grid on every slide</b><span class="s-small s-muted">People read the content, not a layout that changes each time.</span></div></li>
    </ul>
    ${VG.tag("Layout <b>A</b> · statement · 8 + 7 cols")}
  </div>`,
  notes: "Three principles from Josef Müller-Brockmann's Grid Systems in Graphic Design, translated to slides.",
});
