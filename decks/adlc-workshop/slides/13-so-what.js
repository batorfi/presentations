// Evidence 6 — What the evidence asks for, and where the day answers it.
Deck.slide({
  id: "ev-so-what",
  section: "evidence",
  title: "What the evidence asks for",
  html: `
    ${AW.meta("E6", "Evidence", "So what")}
    <div class="aw-map">
      ${[
        ["Adoption is near-universal", "Own the process, not just the licences — your AI factory"],
        ["Trust is low and falling", "Specifications as the source of truth; human gates"],
        ["Feeling faster ≠ being faster", "Independent review and end-to-end verification"],
        ["AI amplifies weak delivery systems", "A defined lifecycle — the ADLC — in small batches"],
        ["Duplication up, security flaws common", "Constitution, curated context, independent judges"],
      ].map(([e, d], i) => `<div data-anim="up" data-delay="${200 + i * 220}"><span class="vn-index">E${i + 1}</span><b>${e}</b><span class="ar">→</span><span>${d}</span></div>`).join("")}
    </div>
    <p class="aw-remember" data-anim="up" data-delay="1500">Every one of these is a hands-on block <span class="aw-acc">in today's three modules.</span></p>
  `,
  notes: "Bridge from evidence to the three priorities and the day.",
});
