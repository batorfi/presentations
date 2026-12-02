// Slide 14 — What to measure: four flow metrics as small multiples on their own scales, last point marked. Illustrative.
(() => {
  const M = [
    ["LEAD TIME", "days · intent to merge", [7.0, 6.8, 7.2, 6.5, 6.1, 5.4, 5.0, 4.6, 4.4, 4.2, 4.1, 4.1], "4.1", true],
    ["REWORK", "% of tasks reopened", [22, 21, 23, 20, 19, 17, 15, 14, 13, 12, 11, 11], "11%", false],
    ["GATE WAIT", "hours per gate, median", [9, 10, 8, 9, 7, 6, 6, 5, 5, 4, 4, 3.5], "3.5", false],
    ["ESCAPED DEFECTS", "per 100 merges", [6, 5, 6, 5, 5, 4, 4, 4, 3, 3, 3, 3], "3", false],
  ];
  const spark = (v) => { const lo = Math.min(...v), hi = Math.max(...v), y = (x) => 110 - ((x - lo) / (hi - lo || 1)) * 90;
    return { d: "M" + v.map((x, i) => `${i * 34 + 6} ${y(x).toFixed(1)}`).join(" L"), ex: (v.length - 1) * 34 + 6, ey: y(v[v.length - 1]) }; };
  Deck.slide({
    id: "measure",
    section: "run",
    title: "What to measure",
    html: `
      ${ASF.meta("12", "Running it", "Metrics", "Illustrative data")}
      <h2 class="s-title" data-anim="up">Measure the flow, not the tokens</h2>
      <div class="asf-sm">
        ${M.map(([k, u, v, last, hi], i) => { const s = spark(v); return `<section class="asf-sm-cell" data-anim="up" data-delay="${150 + i * 100}">
          <div class="asf-sm-head"><span class="vn-index">${k}</span><span class="vn-index">${u}</span></div>
          <div class="asf-sm-val${hi ? " asf-acc" : ""}">${last}</div>
          <svg class="s-svg vn" viewBox="0 0 390 120" style="width:100%;height:120px" aria-hidden="true">
            <path class="vn-rule" d="M0 116H390"/>
            <path class="${hi ? "vn-acc" : "vn-ink"} vn-draw" style="--vn-len:600" d="${s.d}"/>
            <circle class="${hi ? "vn-f-acc" : "vn-f-ink"}" cx="${s.ex}" cy="${s.ey}" r="6"/>
          </svg>
          <span class="vn-index">12 WEEKS</span></section>`; }).join("")}
      </div>
      <p class="s-small s-muted" data-anim="fade" data-delay="600">Four numbers, twelve weeks, one highlighted. Replace these illustrative series with your pilot's data.</p>
    `,
    notes: "These are illustrative. The message: track lead time, rework, gate wait and escaped defects. Token counts and lines of code say little about the factory.",
  });
})();
