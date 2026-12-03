// Evidence 2 — Trust is falling as use rises. Stack Overflow Developer Survey 2023–2026.
(() => {
  const yrs = ["2023", "2024", "2025"], fav = [77, 72, 60], tru = [42, 43, 33];
  const W = 760, H = 440, x = (i) => 60 + i * 300, y = (v) => H - 40 - ((v - 20) / 70) * (H - 80);
  const line = (d, cls, lbl) => `<path class="${cls}" d="${d.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v)}`).join("")}" style="fill:none;stroke-width:4"/>` +
    d.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="7" class="${cls === "vn-acc" ? "vn-f-acc" : "vn-f-ink"}"/><text x="${x(i)}" y="${y(v) - 18}" text-anchor="middle" font-size="26" font-weight="700">${v}%</text>`).join("") +
    `<text class="m" x="${x(2) + 24}" y="${y(d[2]) + 6}" font-size="18">${lbl}</text>`;
  Deck.slide({
    id: "ev-trust",
    section: "evidence",
    title: "Use is rising. Trust is not.",
    html: `
      ${AW.meta("E2", "Evidence", "Trust")}
      <div class="aw-ev is-wide">
        <div class="aw-stats">
          ${AW.stat("46", "%", "of developers actively distrust the accuracy of AI tools; only 33% trust it and 3% trust it highly (2025).", 100)}
          ${AW.stat("6.6", "%", "would trust AI with an important decision; 78.7% say source attribution matters when judging AI output (2026).", 250)}
          <p class="s-body aw-so" data-anim="up" data-delay="1100">Trust has to be engineered: <span class="aw-acc">specifications, sources and human gates.</span></p>
        </div>
        <div class="aw-chart" data-anim="fade" data-delay="300"><svg class="s-svg vn" viewBox="0 0 ${W + 120} ${H}" aria-label="Favourable view of AI tools and trust in AI accuracy, 2023 to 2025">
          ${[20, 40, 60, 80].map((v) => `<path class="vn-rule" d="M40 ${y(v)}H${x(2) + 20}" style="stroke-dasharray:3 7"/><text class="m" x="30" y="${y(v) + 6}" font-size="16" text-anchor="end">${v}</text>`).join("")}
          ${yrs.map((t, i) => `<text class="m" x="${x(i)}" y="${H - 6}" font-size="18" text-anchor="middle">${t}</text>`).join("")}
          ${line(fav, "vn-ink", "FAVOURABLE")}${line(tru, "vn-acc", "TRUST ACCURACY")}
        </svg></div>
      </div>
      ${AW.src("Stack Overflow Developer Survey 2025 (49,000+ respondents)", "Stack Overflow Developer Survey 2026")}
    `,
    notes: "Series as reported from the Stack Overflow survey: favourable sentiment 77 → 72 → 60; trust in accuracy 42 → 43 → 33. Experienced developers are the most sceptical.",
  });
})();
