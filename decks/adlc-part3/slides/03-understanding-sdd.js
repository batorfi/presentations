// Slide 3 — Understanding the spec-driven development method. Spec: Notion "03 – Understanding the spec-driven development method".
// Source of the thinking: Spec Kit's spec-driven.md (github.com/github/spec-kit). Deliberately simple: the power inversion (before / after),
// then ONE click reveals the three messages the rest of the session builds on, plus a one-line "why now".
(() => {
  const M = [
    { c: "var(--deck-accent)", n: "1", h: "Spec first, code second", t: "Precise enough to generate working code, tests and docs." },
    { c: "var(--deck-wait)", n: "2", h: "Refined continuously", t: "AI checks it for ambiguity, contradictions and gaps." },
    { c: "var(--deck-ok)", n: "3", h: "Amplifies engineers", t: "You decide at the gates. The machine does the translation." },
  ];
  const html = `<div class="p3w" data-s="0">
    <div class="p3w-top">
      <section class="p3w-side is-old">
        <span class="p3w-k">Before</span><h3>Code is the source of truth</h3>
        <div class="p3w-dia"><div class="p3w-b dim">Spec</div><span class="p3w-ar">…</span><div class="p3w-b big">Code</div></div>
        <span class="p3w-cap">The spec is scaffolding. It drifts, then it is forgotten.</span>
      </section>
      <div class="p3w-mid" aria-hidden="true">→</div>
      <section class="p3w-side is-new">
        <span class="p3w-k">Spec-driven</span><h3>The spec is the source of truth</h3>
        <div class="p3w-dia"><div class="p3w-b sp">Spec</div><span class="p3w-ar">→</span><div class="p3w-out"><div class="p3w-b">Code</div><div class="p3w-b">Tests</div><div class="p3w-b">Docs</div></div></div>
        <span class="p3w-cap">Code is its expression. Change the spec, regenerate.</span>
      </section>
    </div>
    <div class="p3w-msgs">${M.map((m) => `<div class="p3w-m" style="--c:${m.c}"><i>${m.n}</i><b>${m.h}</b><span>${m.t}</span></div>`).join("")}</div>
    <p class="p3w-foot"><b>Why now:</b> AI can turn natural-language specs into working code, systems are too complex to keep aligned by hand, and change keeps getting faster.</p>
  </div>`;
  const apply = (ctx, step, snap) => {
    const r = ctx.$(".p3w"); if (!r) return;
    if (snap) r.classList.add("p3w-snap");
    r.dataset.s = step;
    if (snap) { void r.offsetWidth; requestAnimationFrame(() => r.classList.remove("p3w-snap")); }
  };
  Deck.slide({
    id: "understanding-sdd",
    section: "method",
    title: "Understanding the spec-driven development method",
    navTitle: "Understanding SDD",
    steps: 1,
    html,
    onEnter(ctx) { apply(ctx, ctx.step, true); },
    onStep(step, dir, ctx) { apply(ctx, step, false); },
    notes: "Message: the specification is the primary artifact; code is its expression. Based on Spec Kit's spec-driven.md. Start on the before/after: code used to be the source of truth and specs drifted; in spec-driven development the specs generate the code, so maintenance means evolving specs. One click: three messages the rest of the session builds on. (1) The spec is the source of truth and executable: generates code, tests, docs. (2) The spec is refined continuously: AI flags ambiguity, contradictions and gaps (clarify and analyze later in the pipeline). (3) It amplifies engineers, it does not replace them: you decide at the gates. Footer, why now: AI capability, growing complexity, faster change. If asked, the article names three more principles: research-driven context, bidirectional feedback (production metrics flow back into the spec) and branching for exploration (one spec, several implementations). Not covered here. The article states the benefits as claims without empirical evidence; keep the tone factual.",
  });
})();
