// 11 — Three modules over the day ruler.
Deck.slide({
  id: "modules",
  section: "day",
  title: "Three modules",
  html: `
    ${AW.meta(10, "The day", "Modules")}
    <div class="aw-cols is-3" style="flex:1">
      ${[
        ["MORNING", "Foundations", "Why agentic engineering needs a lifecycle; tools and models; the ADLC; the engineer's changing role; building your own pipeline."],
        ["MIDDAY", "Building your context", "Graphify the codebase into a knowledge graph, generate an LLM wiki, assemble a knowledge vault, connect it to the harness — and compare with and without."],
        ["AFTERNOON", "Practical spec-driven development", "Scaffolding, constitution, roadmap; one feature through specify, clarify, gates, plan, tasks, implement, independent review, e2e verification, docs, merge request."],
      ].map(([t, h, p], i) => `<div class="aw-col" data-anim="up" data-delay="${400 + i * 350}"><span class="vn-index aw-acc">MODULE ${i + 1} · ${t}</span><h3 class="s-h3">${h}</h3><p class="s-body s-muted">${p}</p></div>`).join("")}
    </div>
    <svg class="s-svg vn" viewBox="0 0 1680 90" style="width:1680px;height:90px" aria-hidden="true">${AW.dayRuler({ y: 40 })}</svg>
  `,
  notes: "Point out that Module 3 reuses the context built in Module 2.",
});
