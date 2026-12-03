// 09 — Layout C · Visual + text 7 | 5: a pipeline diagram on columns 1–7, explanation on 8–12.
(() => {
  const st = ["Spec", "Plan", "Build", "Verify"];
  Deck.slide({
    id: "c-visual-text", section: "layouts", title: "C · Visual + text", className: "vg",
    html: `<div class="vn-grid">
      ${VG.head("C", ["Layouts", "Visual + text"], "When the picture leads")}
      <div class="vn-c1 vn-w7 vn-r3 vn-h4" data-anim="fade" data-delay="200">
        <svg class="s-svg vn vg-fill" viewBox="0 0 965 540" aria-label="Four stations in a row with human gates between them">
          <path class="vn-rule" d="M0 270H965"/><path class="vn-acc vn-march" d="M0 270H965"/>
          ${st.map((t, i) => `<rect class="vn-ink" x="${i * 250}" y="216" width="214" height="108" style="fill:var(--deck-bg)"/><text x="${i * 250 + 24}" y="282" font-size="32" font-weight="700">${t}</text>`).join("")}
          ${[0, 1, 2].map((i) => Vernier.gate({ cx: i * 250 + 232, cy: 270, s: 16 })).join("")}
          ${Vernier.packet({ path: "M0 270H965", dur: 6 })}
          ${Vernier.dimension({ x1: 0, x2: 965, y: 456, ext: 10, label: "7 COLUMNS · 965" })}
        </svg></div>
      <div class="vn-c8 vn-w5 vn-r3 vn-h4" style="display:flex;flex-direction:column;gap:24px" data-anim="up" data-delay="300">
        <p class="s-body">Four stations, three gates. The diagram takes seven columns; the text keeps five, never fewer than four.</p>
        <p class="s-small s-muted">Diagram boxes are one field tall (108) and a whole number of units wide, so their text sits on the baseline.</p>
      </div>
      ${VG.tag("Layout <b>C</b> · 7 | 5")}
    </div>`,
    notes: "Use C when the diagram is the message.",
  });
})();
