// Slide 13 — An agent run trace: model, tool and gate spans on one time axis. Illustrative.
(() => {
  const steps = [["read spec", "tool", 0, 6], ["plan", "model", 6, 28], ["search context", "tool", 34, 9], ["read 4 files", "tool", 43, 7], ["draft tasks", "model", 50, 34], ["PLAN GATE", "gate", 84, 170], ["implement", "model", 254, 52], ["run tests", "tool", 306, 38], ["fix + rerun", "model", 344, 30], ["open MR", "tool", 374, 8]];
  const X0 = 300, W = 1280, T = 400, X = (s) => X0 + (s / T) * W, RH = 46;
  Deck.slide({
    id: "trace",
    section: "run",
    title: "What a run looks like",
    html: `
      ${ASF.meta("10", "Running it", "Agent run trace", "Illustrative")}
      <div class="s-row" style="justify-content:space-between;align-items:flex-end">
        <h2 class="s-title" data-anim="up">The wait is at the gate</h2>
        <div class="asf-legend" data-anim="fade"><span><i class="is-model"></i>MODEL</span><span><i class="is-tool"></i>TOOL</span><span><i class="is-gate"></i>GATE</span></div>
      </div>
      <svg class="s-svg vn" viewBox="0 0 1680 560" style="width:1680px;height:560px" aria-label="Gantt chart of one agent run; the plan gate wait is the longest span">
        ${[0, 50, 100, 150, 200, 250, 300, 350, 400].map((s) => `<path class="vn-rule" d="M${X(s)} 10V${10 + steps.length * RH}"/><text class="vn-t-mono" x="${X(s)}" y="${40 + steps.length * RH}" text-anchor="middle" font-size="16">${s}s</text>`).join("")}
        ${steps.map(([n, k, s, d], i) => { const y = 20 + i * RH, gate = k === "gate";
          return `<text class="vn-t-mono${gate ? " vn-t-acc" : ""}" x="0" y="${y + 20}" font-size="18">${n.toUpperCase()}</text>
          <rect class="vn-grow-x ${gate ? "vn-acc" : k === "tool" ? "vn-f-ink" : "vn-f-mute"}" style="animation-delay:${0.3 + i * 0.12}s${gate ? ";fill:var(--deck-accent-subtle)" : ""}" x="${X(s)}" y="${y}" width="${Math.max((d / T) * W, 4)}" height="26"/>
          <text class="vn-t-mono" x="${X(s + d) + 10}" y="${y + 20}" font-size="16">${d}s</text>`; }).join("")}
        <g class="vn-scan-x" style="--vn-scan:${W}px;--vn-scan-ms:9s"><path class="vn-acc" d="M${X0} 10V${10 + steps.length * RH}" style="stroke-width:1.5"/></g>
        ${Vernier.dimension({ x1: X0, x2: X(382), y: 535, ext: 8, label: "TOTAL [MM:SS]" })}
      </svg>
    `,
    notes: "Illustrative trace. The model and tool work is short; the plan gate wait dominates. Gate latency is a design target, not a fact of life.",
  });
})();
