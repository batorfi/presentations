// 05 — Three priorities, one per click.
Deck.slide({
  id: "priorities",
  section: "why",
  title: "Three priorities for every engineering team",
  navTitle: "Three priorities",
  html: `
    ${AW.meta(4, "Why", "Top priority")}
    <div class="aw-cols is-3" style="flex:1;margin-top:36px">
      ${[
        ["Build your own AI factory", "Don't rent your delivery capability.", "Models and harnesses change every few months; your pipeline, skills, context and gates last. Code, intent and knowledge stay in-house — you decide where models run."],
        ["Adopt the ADLC", "Speed without accountability is not progress.", "Stages, specialised skills, independent judges and human gates let quality and accountability scale with the output."],
        ["Master spec-driven development", "The core engineering skill of the agentic era.", "The specification is the source of truth; the engineer's leverage moves to intent and judgement."],
      ].map(([h, k, p], i) => `<div class="aw-col" data-anim="up" data-delay="${400 + i * 350}"><span class="aw-big">0${i + 1}</span><h3 class="s-h3">${h}</h3><p class="s-body" style="font-weight:600">${k}</p><p class="s-body s-muted">${p}</p></div>`).join("")}
    </div>
  `,
  notes: "One click per priority. Tie each to a module: factory → Module 1, context → Module 2, SDD → Module 3.",
});
