// Slide 6 — Demo (intro). Spec: Notion "06 – Demo". A demo intro, three panels revealed one click at a time:
// what feature 002 is, where it stands in the workflow right now, and what the live demo will show.
// Facts: roadmap card and factory log of feature 002 (okf-mcp). Progress is data: set DONE to the number of finished steps before presenting.
(() => {
  const DONE = 2;                          // steps finished so far: 1 specify, 2 clarify; the spec gate (3) is next
  const STEPS = ["specify", "clarify", "spec gate", "plan", "checklists", "plan gate", "tasks", "analyze", "implement", "converge", "code review", "e2e verification", "merge request"];
  const SHOW = [
    { c: "var(--deck-info)", h: "Scaffolding", t: "Install spec-kit into your repository" },
    { c: "var(--deck-ok)", h: "Context", t: "Give agents your codebase and domain knowledge" },
    { c: "var(--deck-wait)", h: "Constitution", t: "Project-wide standards and conventions" },
    { c: "var(--deck-delegated)", h: "Roadmap", t: "The features to build, in order" },
    { c: "var(--deck-accent)", h: "Pipeline runs", t: "Real runs of the ADLC workflow on feature 002" },
  ];
  const chips = STEPS.map((l, i) => {
    const st = i < DONE ? "done" : i === DONE ? "now" : "todo", r = i < 7 ? 0 : 1, col = i < 7 ? i : i - 7;
    return `<div class="p3m-c ${st}" style="left:${col * 150}px;top:${r * 118}px"><span>${i + 1}</span><b>${l}</b>${st === "done" ? `<i class="ck">✓</i>` : ""}${st === "now" ? `<i class="nw">now</i>` : ""}</div>`;
  }).join("");
  const html = `<div class="p3m" data-s="0">
    <section class="p3m-p p3m-a" data-n="0" style="--c:var(--deck-info)">
      <header><h3>Feature 002</h3><span>stdio MCP spike</span></header>
      <ul>
        <li>A local MCP server, started by the client as a child process</li>
        <li>Two tools: search the knowledge base, read a note by id</li>
        <li>Works with the newest and the older protocol handshake</li>
        <li>Done: a real NDAC question answered with citations in ACE and Cursor</li>
      </ul>
    </section>
    <section class="p3m-p p3m-b" data-n="1" style="--c:var(--deck-accent)">
      <header><h3>Where we are in the workflow</h3></header>
      <div class="p3m-ch">${chips}</div>
      <p class="p3m-st"><b>Specify</b> and <b>clarify</b> are done. Next up: the <b>spec gate</b>, where I decide.</p>
    </section>
    <section class="p3m-p p3m-d" data-n="2" style="--c:var(--deck-muted)">
      <header><h3>What you will see in the demo</h3></header>
      <div class="p3m-cards">${SHOW.map((s) => `<div class="p3m-card" style="--c:${s.c}"><b>${s.h}</b><span>${s.t}</span></div>`).join("")}</div>
    </section>
  </div>`;
  const apply = (ctx, step, snap) => {
    const r = ctx.$(".p3m"); if (!r) return;
    if (snap) r.classList.add("p3m-snap");
    r.querySelectorAll(".p3m-p").forEach((c) => c.classList.toggle("is-on", +c.dataset.n <= step));
    if (snap) { void r.offsetWidth; requestAnimationFrame(() => r.classList.remove("p3m-snap")); }
  };
  Deck.slide({
    id: "demo",
    section: "run",
    title: "Demo",
    navTitle: "Demo",
    steps: 2,
    html,
    onEnter(ctx) { apply(ctx, ctx.step, true); },
    onStep(step, dir, ctx) { apply(ctx, step, false); },
    notes: "Demo intro, three clicks. (1) Feature 002, the stdio MCP spike: a local MCP server the client starts as a child process, two tools (search the knowledge base, read a note by id), both protocol revisions, done when a real NDAC question is answered with correct citations in ACE and Cursor. (2) Where we are in the workflow: specify and clarify are done, the spec gate is next (progress is a data line at the top of the slide file). (3) What you will see, in Cursor on my local dev machine: scaffolding, context, constitution, roadmap and real ADLC pipeline runs.",
  });
})();
