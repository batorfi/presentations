// Why we built this workshop: the reason, our intention, the value. Auto-reveals.
Deck.slide({
  id: "why-built",
  section: "why",
  title: "Why we built this workshop",
  navTitle: "Why we built this",
  html: `
    ${AW.meta(3, "Why", "Why we built this workshop")}
    <h2 class="aw-why-h" data-anim="up">Your teams already code with AI. We built this day so your organisation can <span class="aw-acc">engineer</span> with it.</h2>
    <div class="aw-cols is-3 aw-why-cols">
      ${[
        ["01 · Why", "Tools arrived before practice", "Agentic coding entered most companies through individual tools, not engineering practice. The result is speed without a shared method — and a widening gap between what agents can do and what an organisation can trust."],
        ["02 · Intention", "Capability, not a demo", "Not a tool pitch. Your team leaves able to run an agentic delivery pipeline it owns — under your rules, with people deciding at every gate. Built to outlast any single model or tool."],
        ["03 · Value", "What you take home", "A real feature taken from intent to a reviewed, verified merge request. A pipeline, skills and context your engineers can reuse on Monday. A first plan for your organisation."],
      ].map(([k, h, p], i) => `<div class="aw-col" data-anim="up" data-delay="${350 + i * 300}"><span class="aw-why-k">${k}</span><h3 class="s-h3">${h}</h3><p class="s-body s-muted">${p}</p></div>`).join("")}
    </div>
    <div class="aw-why-band" data-anim="fade" data-delay="1400"><span>From personal productivity</span><span class="aw-acc">→</span><b>to organisational capability.</b><span class="aw-why-tail">In one day, on real code.</span></div>
  `,
  notes: "Why we built this: tools arrived before practice. Our intention is capability, not a demo. The value is a real merge request, a reusable pipeline and a first plan. Land the band: from personal productivity to organisational capability.",
});
