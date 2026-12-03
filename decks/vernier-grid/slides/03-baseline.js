// 03 — The unit: type on the 12 px baseline. Labels on 3 columns, specimens on 9, baseline lines behind.
(() => {
  const S = [["Title 76 / 84 · 7 u", "s-title", "Then mark the result"], ["H2 54 / 60 · 5 u", "s-h2", "Heading for a section"], ["H3 40 / 48 · 4 u", "s-h3", "Card title, lead sentence"], ["Body 30 / 36 · 3 u", "s-body", "Body text sits on 36 px leading: the grid's line."], ["Mono 20 / 24 · 2 u", "vn-meta", "[07] · Labels · units · sources"]];
  Deck.slide({
    id: "baseline", section: "system", title: "The unit", className: "vg",
    html: `<div class="vn-grid">
      ${VG.head("02", ["The system", "Baseline"], "One unit: 12 px")}
      <div class="vn-c1 vn-w12 vn-r3 vn-h4 vg-baseline" style="display:flex;flex-direction:column;gap:24px;padding-top:0">
        ${S.map(([l, k, t], i) => `<div class="vg-spec" data-step="${i + 1}" data-anim="up"><span class="vn-index">${l}</span><span class="${k}">${t}</span></div>`).join("")}
      </div>
      ${VG.tag("Every leading is a whole number of units", "vn-c5 vn-w8")}
    </div>`,
    notes: "Each leading is a multiple of 12. That is what lets a text block start on a field edge and still end on one.",
  });
})();
