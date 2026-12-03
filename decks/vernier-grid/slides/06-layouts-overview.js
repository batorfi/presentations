// 06 — Eight layout templates as miniatures, 4 per row on 3-column cells.
(() => {
  const L = [["A", "Statement", [[1, 8, 1, 2, "text"], [1, 7, 3, 3, "text"]]], ["B", "Text + visual 4 | 8", [[1, 4, 1, 6, "text"], [5, 8, 1, 6, "v"]]], ["C", "Visual + text 7 | 5", [[1, 7, 1, 6, "v"], [8, 5, 1, 6, "text"]]], ["D", "Halves 6 | 6", [[1, 6, 1, 6, "v"], [7, 6, 1, 6, "v"]]],
    ["E", "Three cards", [[1, 12, 1, 1, "text"], [1, 4, 2, 5, "text"], [5, 4, 2, 5, "text"], [9, 4, 2, 5, "text"]]], ["F", "Four facts", [[1, 12, 1, 2, "text"], [1, 3, 3, 4, "v"], [4, 3, 3, 4, "v"], [7, 3, 3, 4, "v"], [10, 3, 3, 4, "v"]]], ["G", "Full diagram", [[1, 12, 1, 1, "text"], [1, 12, 2, 5, "v"]]], ["H", "Poster", [[1, 12, 1, 6, "photo"], [1, 6, 2, 4, "text"]]]];
  Deck.slide({
    id: "layouts", section: "layouts", title: "Eight layouts", className: "vg",
    html: `<div class="vn-grid">
      ${VG.head("05", ["Layouts", "Templates"], "Eight layouts cover<br>almost every slide", { cols: 9 })}
      ${L.map(([k, n, b], i) => `<div class="vn-c${(i % 4) * 3 + 1} vn-w3 vn-r${i < 4 ? 3 : 5} vn-h2" style="display:flex;flex-direction:column;gap:12px" data-anim="up" data-delay="${150 + i * 60}">
        ${VG.mini(b)}<span class="vn-index"><b class="asf-none" style="color:var(--deck-accent);font-weight:500">${k}</b> · ${n}</span></div>`).join("")}
    </div>`,
    notes: "The next eight slides use each template once, with real content.",
  });
})();
