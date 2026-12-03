// Evidence 1 — Adoption is near-universal. DORA 2024/2025, Gartner (2025 trends release).
(() => {
  const rows = [
    ["EARLY 2024", "Enterprise engineers using AI code assistants · Gartner", 14, "<14%", "bar-m"],
    ["2024", "Professionals using AI · DORA", 76, "76%", "bar"],
    ["2025", "Professionals using AI · DORA", 90, "90%", "bar-a"],
    ["2028 · FORECAST", "Enterprise engineers using AI code assistants · Gartner", 90, "90%", "fc"],
  ];
  const W = 760, bx = 0, bw = 620;
  const bars = rows.map(([k, l, v, t, c], i) => {
    const y = 20 + i * 120, w = (v / 100) * bw;
    const bar = c === "fc" ? `<rect x="${bx}" y="${y + 40}" width="${w}" height="44" fill="none" class="vn-acc" style="stroke-dasharray:8 6;stroke-width:2.5"/>` : `<rect class="${c}" x="${bx}" y="${y + 40}" width="${w}" height="44"/>`;
    return `<g data-anim="left" data-delay="${300 + i * 200}"><text class="m" x="0" y="${y + 24}" font-size="18">${k}</text><text class="m" x="${W}" y="${y + 24}" font-size="16" text-anchor="end">${l}</text>${bar}<text x="${w + 14}" y="${y + 72}" font-size="30" font-weight="700">${t}</text></g>`;
  }).join("");
  Deck.slide({
    id: "ev-adoption",
    section: "evidence",
    title: "Adoption is no longer the question",
    html: `
      ${AW.meta("E1", "Evidence", "Adoption")}
      <div class="aw-ev is-wide">
        <div class="aw-stats">
          ${AW.stat("90", "%", "of software development professionals use AI at work — up from 76% a year earlier (DORA 2025).", 100)}
          ${AW.stat("90", "%", "of enterprise software engineers will use AI code assistants by 2028, from under 14% in early 2024 (Gartner forecast).", 250)}
          <p class="s-body aw-so" data-anim="up" data-delay="1100">The question is no longer <i>whether</i> teams use AI, but <span class="aw-acc">how they turn it into reliable delivery.</span></p>
        </div>
        <div class="aw-chart"><svg class="s-svg vn" viewBox="0 0 ${W} 500" aria-label="AI adoption among software engineers, 2024 to 2028">${bars}
          <path class="vn-rule" d="M0 10V500"/></svg></div>
      </div>
      ${AW.src("DORA, State of AI-assisted Software Development 2025", "DORA 2024 via TechTarget", "Gartner, Top strategic trends in software engineering, Jul 2025")}
    `,
    notes: "DORA surveyed nearly 5,000 professionals (2025). Gartner's 90% by 2028 is a forecast — shown dashed. Point: adoption is settled; the open question is the process.",
  });
})();
