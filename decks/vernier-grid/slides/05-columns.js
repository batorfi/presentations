// 05 — Derived column sets: merge whole columns, keep the gutter. One set per click.
(() => {
  const sets = [[12, 1], [6, 2], [4, 3], [3, 4]];
  Deck.slide({
    id: "columns", section: "system", title: "Derived columns", className: "vg",
    html: `<div class="vn-grid">
      ${VG.head("04", ["The system", "Column sets"], "Merge columns,<br>keep the gutter")}
      ${sets.map(([n, w], k) => `<div class="vn-c1 vn-w12 vn-r${k + 3}" style="display:grid;grid-template-columns:repeat(${n}, minmax(0,1fr));gap:36px" ${k ? `data-step="${k}"` : ""} data-anim="up">
        ${Array.from({ length: n }, (_, i) => `<div class="vg-panel${i === 0 ? " is-acc" : ""}" style="padding:12px 18px;justify-content:space-between"><span class="vn-index">${i === 0 ? `${n} × ${w * 107 + (w - 1) * 36}` : ""}</span><span class="vn-index">${w} COL${w > 1 ? "S" : ""}</span></div>`).join("")}
      </div>`).join("")}
    </div>`,
    notes: "12, 6, 4 and 3 columns all come from the same 12. Two columns of 822 work the same way.",
  });
})();
