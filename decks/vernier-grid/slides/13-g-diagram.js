// 13 — Layout G · Full diagram: compact header in row 1 (H2), the layered architecture across 12 × 5 fields.
(() => {
  const L = [["Interface", ["IDE agent", "Chat", "CI trigger", "API"]], ["Orchestration", ["Gateway", "Orchestrator", "Planner", "Human gate"]], ["Agents", ["Spec writer", "Architect", "Implementer", "Reviewer"]], ["Tools · MCP", ["Repo", "Tickets", "Search", "Sandbox"]], ["Context", ["Context service", "Vector index", "Session memory", "Long-term memory"]]];
  // Row r of the diagram = grid row r+2 (108 tall, 36 apart). Label column = 2 grid columns (250), boxes = 2.5 columns each.
  Deck.slide({
    id: "g-diagram", section: "layouts", title: "G · Full diagram", className: "vg",
    html: `<div class="vn-grid">
      ${VG.head("G", ["Layouts", "Full diagram"], "An agent platform, five layers", { cols: 12, rows: 1, size: "s-h2" })}
      ${L.map(([n, comps], r) => `
        <div class="vn-c1 vn-w2 vn-r${r + 2}" style="border-top:1.5px solid var(--deck-text);padding-top:12px" ${r ? `data-step="${r}"` : ""} data-anim="fade"><span class="vn-index" style="color:var(--deck-accent)">L${r + 1}</span><div style="font-size:30px;line-height:36px;font-weight:700">${n}</div></div>
        ${comps.map((c, i) => `<div class="vg-panel vn-c${3 + i * 2 + (i > 1 ? 1 : 0)} vn-w${i === 1 ? 3 : 2} vn-r${r + 2}" style="padding:12px 18px;justify-content:center${r === 1 && i === 3 ? ";border-color:var(--deck-accent)" : ""}" ${r ? `data-step="${r}"` : ""} data-anim="fade"><b style="font-size:24px;line-height:36px">${c}</b></div>`).join("")}`).join("")}
      <div class="vn-c12 vn-w1 vn-r2 vn-h5 vg-panel" style="padding:12px;writing-mode:vertical-rl;justify-content:center" data-step="5" data-anim="fade"><span class="vn-index" style="color:var(--deck-accent)">GOVERNANCE · TRACING · EVALS</span></div>
    </div>`,
    notes: "Header compacted into row 1, so the diagram gets five full rows. Each layer is one row; components snap to columns.",
  });
})();
