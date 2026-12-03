// Evidence 3 — Feeling faster is not being faster. METR randomised controlled trial (2025).
(() => {
  const rows = [["Expected before the tasks", -24, "−24%"], ["Believed after the tasks", -20, "−20%"], ["Measured", 19, "+19%"]];
  const W = 820, zero = 420, k = 11;
  const bars = rows.map(([l, v, t], i) => {
    const y = 40 + i * 140, w = Math.abs(v) * k, x0 = v < 0 ? zero - w : zero, m = v > 0;
    return `<g data-anim="fade" data-delay="${300 + i * 300}"><text class="m" x="${m ? zero + 10 : zero - 10}" y="${y}" font-size="18" text-anchor="${m ? "start" : "end"}">${l.toUpperCase()}</text>
      <rect class="${m ? "bar-a" : "bar-m"}" x="${x0}" y="${y + 16}" width="${w}" height="56"/>
      <text x="${m ? zero + w + 16 : x0 - 16}" y="${y + 56}" font-size="34" font-weight="700" text-anchor="${m ? "start" : "end"}">${t}</text></g>`;
  }).join("");
  Deck.slide({
    id: "ev-perception",
    section: "evidence",
    title: "Feeling faster is not being faster",
    html: `
      ${AW.meta("E3", "Evidence", "Perception")}
      <div class="aw-ev is-wide">
        <div class="aw-stats">
          ${AW.stat("+19", "%", "more time to finish real issues when experienced open-source developers could use AI tools — while they believed AI had made them 20% faster.", 100)}
          <p class="s-body s-muted" data-anim="up" data-delay="400">Randomised controlled trial: 16 developers, 246 tasks in mature repositories they know well; early-2025 tools. A narrow setting — but a sharp warning about self-assessment.</p>
          <p class="s-body aw-so" data-anim="up" data-delay="1300">Measure, don't feel: <span class="aw-acc">independent review and end-to-end verification.</span></p>
        </div>
        <div class="aw-chart"><svg class="s-svg vn" viewBox="0 0 ${W} 460" aria-label="Change in task completion time with AI: expected, believed and measured">
          <path class="vn-ink" d="M${zero} 10V450" style="stroke-width:2"/>
          <text class="m" x="${zero}" y="470" font-size="16" text-anchor="middle">0 · CHANGE IN COMPLETION TIME</text>
          <text class="m" x="${zero - 20}" y="440" font-size="16" text-anchor="end">← FASTER</text><text class="m" x="${zero + 20}" y="440" font-size="16">SLOWER →</text>
          ${bars}</svg></div>
      </div>
      ${AW.src("METR, Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity (Jul 2025)")}
    `,
    notes: "Be fair about scope: 16 experienced developers on their own large repos, early-2025 tools. The robust lesson is the perception gap, not a universal slowdown.",
  });
})();
