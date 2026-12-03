// Evidence 5 — Fast code is not healthy code. GitClear 2026 (vendor research), Veracode 2025.
(() => {
  const slope = (ox, title, a, b, ya, yb, la, lb, d) => `<g transform="translate(${ox} 0)" data-anim="fade" data-delay="${d}">
    <text class="m" x="0" y="20" font-size="18">${title}</text>
    <path class="vn-rule" d="M40 50V380M240 50V380"/>
    <path class="vn-acc" d="M40 ${ya}L240 ${yb}" style="stroke-width:4"/>
    <circle class="vn-f-ink" cx="40" cy="${ya}" r="8"/><circle class="vn-f-acc" cx="240" cy="${yb}" r="8"/>
    <text x="28" y="${ya + 10}" font-size="32" font-weight="700" text-anchor="end">${a}</text>
    <text x="256" y="${yb + 10}" font-size="32" font-weight="700">${b}</text>
    <text class="m" x="40" y="410" font-size="18" text-anchor="middle">${la}</text><text class="m" x="240" y="410" font-size="18" text-anchor="middle">${lb}</text></g>`;
  Deck.slide({
    id: "ev-code-health",
    section: "evidence",
    title: "Fast code is not healthy code",
    html: `
      ${AW.meta("E5", "Evidence", "Code health")}
      <div class="aw-ev is-wide">
        <div class="aw-stats">
          ${AW.stat("+81", "%", "duplicated code blocks per million changed lines, 2023 → 2026; refactoring (moved code) fell from 21% to 3.8% of changes (GitClear).", 100)}
          ${AW.stat("45", "%", "of AI-generated code samples introduced an OWASP Top 10 vulnerability across 100+ models; newer, larger models were not more secure (Veracode).", 250)}
          <p class="s-body aw-so" data-anim="up" data-delay="1100">Quality must be specified and checked: <span class="aw-acc">constitution, context, independent judges.</span></p>
        </div>
        <div class="aw-chart"><svg class="s-svg vn" viewBox="0 0 820 430" aria-label="GitClear: duplication up, refactoring down">
          ${slope(70, "DUPLICATED BLOCKS / M LINES", "40.3", "73.0", 300, 90, "2023", "2026", 300)}
          ${slope(480, "MOVED CODE (REFACTORING)", "21%", "3.8%", 90, 340, "2022", "2026", 600)}
        </svg></div>
      </div>
      ${AW.src("GitClear, The Maintainability Gap: AI Code Quality in 2026 (623M changes; vendor research)", "Veracode, 2025 GenAI Code Security Report")}
    `,
    notes: "GitClear sells code analytics — say so. The direction is consistent across their 2024 and 2026 reports. Veracode: 80 tasks, 100+ LLMs; Java failed over 70% of the time.",
  });
})();
