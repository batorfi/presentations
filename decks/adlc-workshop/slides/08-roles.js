// 08 — Three roles, one pipeline.
Deck.slide({
  id: "roles",
  section: "whom",
  title: "Three roles, one pipeline",
  html: `
    ${AW.meta(7, "For whom", "Who should attend")}
    <div class="aw-cols is-3" style="flex:1">
      ${[
        ["TL", "Technical leads", "Decide how the team works with agents and where a person must decide; leave with a first adoption canvas."],
        ["SA", "Senior architects", "Where models run, what leaves the building, how independent agents check each other, how context is built and kept current."],
        ["SWE", "Practising engineers", "From writing every line to specifying, orchestrating and reviewing: context, a defended spec, a gate decision, an independent review, a merge request."],
      ].map(([k, h, p], i) => `<div class="aw-col" data-anim="up" data-delay="${i * 150}"><span class="aw-big">${k}</span><h3 class="s-h3">${h}</h3><p class="s-body s-muted">${p}</p></div>`).join("")}
    </div>
    <svg class="s-svg vn" viewBox="0 0 1680 60" style="width:1680px;height:60px" aria-hidden="true">
      ${Vernier.ruler({ x: 0, y: 30, len: 1680, step: 24, mid: 5, major: 10, h: 6 })}
      <path class="vn-ink" d="M0 30H1680" style="stroke-width:3"/>
      ${[280, 840, 1400].map((x) => `<circle class="vn-f-acc" cx="${x}" cy="30" r="8"/>`).join("")}
      <text class="vn-t-mono" x="1680" y="58" text-anchor="end" font-size="18">ONE PIPELINE</text>
    </svg>
  `,
  notes: "Ask people to raise a hand per role and adjust emphasis.",
});
