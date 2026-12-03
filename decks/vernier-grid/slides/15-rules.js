// 15 — Eight rules, two rows of four 3-column cells.
(() => {
  const R = [["Field edges", "Every box, picture and text block starts and ends on a field edge."], ["On the baseline", "Text blocks hang from a field top; lines sit on the 12 px grid."], ["Fixed anchors", "Label row, title and source sit in the same place on every slide."], ["One main element", "At least 6 columns × 3 rows. If it does not fit, split the slide."],
    ["White is part of it", "An empty field is a decision, not a gap to fill."], ["Asymmetry", "4 | 8 or 5 | 7 by default; 6 | 6 only to compare; nothing centred."], ["Charts on the grid", "Axes start on field edges; labels on the lines, not in a legend."], ["Same scale for siblings", "Cards and small multiples share width and scale."]];
  Deck.slide({
    id: "rules", section: "rules", title: "Eight rules", className: "vg",
    html: `<div class="vn-grid">
      ${VG.head("06", ["Rules"], "Eight rules for every slide")}
      ${R.map(([t, d], i) => `<section class="vg-cell vn-c${(i % 4) * 3 + 1} vn-w3 vn-r${i < 4 ? 3 : 5} vn-h2" data-anim="up" data-delay="${120 + i * 60}"><span class="vn-index" style="color:var(--deck-accent)">${String(i + 1).padStart(2, "0")}</span><b style="font-size:30px;line-height:36px">${t}</b><span class="s-small s-muted">${d}</span></section>`).join("")}
    </div>`,
    notes: "The rules behind every slide in this deck.",
  });
})();
