// Evidence 4 — AI amplifies the system it lands in. DORA 2024 and 2025.
(() => {
  const W = 760, zero = 520, k = 52;
  const b = (y, l, v, t, d) => `<g data-anim="fade" data-delay="${d}"><text class="m" x="${zero - Math.abs(v) * k - 14}" y="${y + 34}" font-size="18" text-anchor="end">${l}</text><rect class="bar-a" x="${zero - Math.abs(v) * k}" y="${y}" width="${Math.abs(v) * k}" height="52"/><text x="${zero + 16}" y="${y + 38}" font-size="32" font-weight="700">${t}</text></g>`;
  Deck.slide({
    id: "ev-stability",
    section: "evidence",
    title: "AI amplifies the system it lands in",
    html: `
      ${AW.meta("E4", "Evidence", "Delivery")}
      <div class="aw-ev is-wide">
        <div class="aw-stats">
          ${AW.stat("−7.2", "%", "delivery stability for every 25% increase in AI adoption — alongside −1.5% throughput (DORA 2024).", 100)}
          <div class="aw-stat" data-anim="up" data-delay="250"><span class="aw-stat-l"><b>2025:</b> AI adoption now improves throughput — but software delivery instability still rises. AI <i>amplifies</i> what is already there: strong teams get better, struggling teams get worse.</span></div>
          <p class="s-body aw-so" data-anim="up" data-delay="1100">Speed needs a system: <span class="aw-acc">a defined lifecycle, small batches, gates.</span></p>
        </div>
        <div class="aw-chart"><svg class="s-svg vn" viewBox="0 0 ${W} 460" aria-label="DORA 2024: estimated effect of a 25% increase in AI adoption">
          <text class="m" x="0" y="20" font-size="18">DORA 2024 · EFFECT OF +25% AI ADOPTION</text>
          <path class="vn-ink" d="M${zero} 40V250" style="stroke-width:2"/>
          ${b(80, "THROUGHPUT", -1.5, "−1.5%", 300)}${b(180, "STABILITY", -7.2, "−7.2%", 550)}
          <text class="m" x="0" y="320" font-size="18">DORA 2025</text>
          <g data-anim="fade" data-delay="800"><text x="0" y="370" font-size="28" font-weight="600">Throughput</text><text class="a" x="${zero}" y="370" font-size="34" font-weight="700" text-anchor="end">↑</text>
          <text x="0" y="430" font-size="28" font-weight="600">Instability</text><text class="a" x="${zero}" y="430" font-size="34" font-weight="700" text-anchor="end">↑</text></g>
        </svg></div>
      </div>
      ${AW.src("DORA, Accelerate State of DevOps 2024", "DORA, State of AI-assisted Software Development 2025")}
    `,
    notes: "2024: estimated effects per 25% increase in AI adoption. 2025: the throughput penalty disappeared, the stability problem did not. DORA's framing: AI is an amplifier.",
  });
})();
