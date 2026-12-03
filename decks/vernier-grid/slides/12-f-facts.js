// 12 — Layout F · Four facts 3 | 3 | 3 | 3: KPIs as small multiples on one row band. Illustrative data.
(() => {
  const M = [["LEAD TIME · DAYS", "4.1", [7, 6.8, 7.2, 6.5, 6.1, 5.4, 5, 4.6, 4.4, 4.2, 4.1, 4.1], true], ["REWORK · %", "11", [22, 21, 23, 20, 19, 17, 15, 14, 13, 12, 11, 11]], ["GATE WAIT · H", "3.5", [9, 10, 8, 9, 7, 6, 6, 5, 5, 4, 4, 3.5]], ["ESCAPED · /100", "3", [6, 5, 6, 5, 5, 4, 4, 4, 3, 3, 3, 3]]];
  const sp = (v) => { const lo = Math.min(...v), hi = Math.max(...v); return "M" + v.map((x, i) => `${i * 34 + 4} ${(100 - ((x - lo) / (hi - lo)) * 88).toFixed(1)}`).join(" L"); };
  Deck.slide({
    id: "f-facts", section: "layouts", title: "F · Four facts", className: "vg",
    html: `<div class="vn-grid">
      ${VG.head("F", ["Layouts", "Four facts", "Illustrative data"], "Four numbers, one scale each")}
      ${M.map(([k, v, s, hi], i) => `<section class="vg-cell${hi ? " is-acc" : ""} vn-c${i * 3 + 1} vn-w3 vn-r3 vn-h3" data-anim="up" data-delay="${150 + i * 80}">
        <span class="vn-index">${k}</span><span class="vg-big"${hi ? ' style="color:var(--deck-accent)"' : ""}>${v}</span>
        <svg class="s-svg vn" viewBox="0 0 390 108" style="width:100%;height:108px" aria-hidden="true"><path class="vn-rule" d="M0 104H390"/><path class="${hi ? "vn-acc" : "vn-ink"}" d="${sp(s)}"/></svg></section>`).join("")}
      ${VG.tag("Layout <b>F</b> · 3 | 3 | 3 | 3 · 12 weeks", "vn-c1 vn-w8")}
    </div>`,
    notes: "Small multiples: same size, same position for the number, one highlighted.",
  });
})();
