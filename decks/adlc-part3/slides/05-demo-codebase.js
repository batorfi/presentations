// Slide 5 — Understanding the demo codebase. Spec: Notion "05 – Understanding the demo codebase".
// Four panels, revealed one click at a time: the concept, the Rust architecture, the roadmap, and the customised workflow of the NDAC MCP server (okf-mcp).
// Facts come from the project's own concept, design and roadmap documents and its workflow.yml. Roadmap status (DONE / LIVE) is data below: update it as features land.
(() => {
  const DONE = [1], LIVE = 2;              // feature ids: done / the one implemented in the live demo
  const PHASES = [["Spike", [1, 2]], ["Parity", [3, 4, 5]], ["Semantic", [6, 7, 8, 9]], ["Clients", [10, 11, 12, 13]], ["Distribution", [14, 15, 16]]];
  // standard Spec Kit workflow steps vs the ones added in this project (0 standard, 1 added)
  const PILLS = [["specify", 0], ["clarify", 1], ["spec gate", 0], ["plan", 0], ["checklists", 1], ["plan gate", 0], ["tasks", 0], ["analyze", 1], ["implement", 0], ["converge", 1], ["code review", 1], ["e2e", 1]];

  const v1 = `<svg viewBox="0 0 340 262" class="p3d-svg" aria-hidden="true">
    <rect class="d-box dim" x="5" y="6" width="330" height="58" rx="12"/><text class="d-t s" x="170" y="43">okf.py · reference</text>
    <path class="d-ln d-fl" d="M60 70 V108"/><path class="d-hd" d="M60 118 l-9 -15 h18z"/><text class="d-t xs3" x="84" y="102">same answers</text>
    <rect class="d-box d-pulse" x="5" y="122" width="330" height="58" rx="12"/><text class="d-t s" x="170" y="159">okf-mcp · Rust server</text>
    <path class="d-ln d-fl" d="M215 184 V196"/><path class="d-hd" d="M215 206 l-9 -15 h18z"/>
    <rect class="d-box" x="95" y="206" width="240" height="52" rx="12"/><text class="d-t s" x="215" y="241">any MCP client</text>
    <circle class="d-dot" r="7"><animateMotion dur="2.4s" repeatCount="indefinite" path="M60 70 V108"/></circle></svg>`;
  const L = ["MCP clients", "stdio · HTTP", "MCP layer (rmcp)", "Query engine (okf-core)", "In-memory corpus"];
  const v2 = `<svg viewBox="0 0 340 262" class="p3d-svg" aria-hidden="true">
    ${L.map((t, i) => `<g class="${i === 3 ? "d-pulse" : ""}"><rect class="d-box${i === 0 ? " dim" : ""}" x="30" y="${i * 52}" width="280" height="42" rx="10"/><text class="d-t xs2" x="170" y="${i * 52 + 29}">${t}</text></g>`).join("")}
    ${[0, 1, 2, 3].map((i) => `<path class="d-ln d-fl" d="M170 ${i * 52 + 42} V${i * 52 + 52}" style="stroke-width:3"/>`).join("")}
    <circle class="d-dot" r="6"><animateMotion dur="3s" repeatCount="indefinite" path="M170 0 V250"/></circle></svg>`;
  const v3 = `<svg viewBox="0 0 340 262" class="p3d-svg" aria-hidden="true">
    ${PHASES.map(([n, fs], r) => `<text class="d-t xs3" x="0" y="${r * 44 + 30}">${n}</text>${fs.map((f, i) => {
      const x = 160 + i * 44, y = r * 44 + 22, done = DONE.includes(f), live = f === LIVE;
      return `${live ? `<circle class="d-ring" cx="${x}" cy="${y}" r="17"/>` : ""}<circle class="d-f${done ? " ok" : ""}${live ? " live" : ""}" cx="${x}" cy="${y}" r="13"/>`;
    }).join("")}`).join("")}
    <circle class="d-f ok" cx="14" cy="246" r="9"/><text class="d-t xs3" x="30" y="253">done</text><circle class="d-f live" cx="140" cy="246" r="9"/><circle class="d-ring" cx="140" cy="246" r="13"/><text class="d-t xs3" x="162" y="253">live demo</text></svg>`;
  const v4 = `<div class="p3d-pills">${PILLS.map(([t, a], i) => `<span class="${a ? "add" : ""}" style="--i:${i}">${t}</span>`).join("")}<p><b><i class="s"></i>standard</b><b><i class="a"></i>added here</b></p></div>`;

  const P = [
    { c: "var(--deck-info)", h: "The concept", v: v1, b: ["NDAC knowledge-base retrieval as MCP tools", "The Python skill okf.py is the reference", "Rust, in memory, one binary", "Goal: same answers, low latency"] },
    { c: "var(--deck-ok)", h: "Architecture", v: v2, b: ["Cargo workspace: okf-core, okf-mcp, xtask", "Six tools: search, grep, get, neighbors, index, stats", "stdio and stateless HTTP", "About 3,100 notes held in memory"] },
    { c: "var(--deck-wait)", h: "Roadmap", v: v3, b: ["16 features in 5 phases", "Each feature: own spec, branch and merge request", "Today’s demo: feature 002, the stdio MCP spike"] },
    { c: "color-mix(in srgb, var(--deck-delegated) 55%, var(--deck-danger))", h: "Our workflow", v: v4, b: ["Extra steps: clarify, checklists, analyze, converge", "Own code-review and e2e skills, each with an acceptance gate", "A constitution with 8 principles", "A factory log of every step"] },
  ];
  const html = `<div class="p3d" data-s="0">${P.map((p, k) => `
    <section class="p3d-p" data-n="${k}" style="--c:${p.c};left:${k * 427}px">
      <div class="p3d-bg" style="animation-duration:${12 + k * 2}s;animation-direction:${k % 2 ? "alternate-reverse" : "alternate"}"></div>
      <header><span class="p3d-no">${k + 1}</span><h3>${p.h}</h3></header>
      <div class="p3d-vis">${p.v}</div>
      <ul>${p.b.map((t) => `<li>${t}</li>`).join("")}</ul>
    </section>`).join("")}</div>`;
  const apply = (ctx, step, snap) => {
    const r = ctx.$(".p3d"); if (!r) return;
    if (snap) r.classList.add("p3d-snap");
    r.querySelectorAll(".p3d-p").forEach((c) => { const k = +c.dataset.n; c.classList.toggle("is-on", k <= step); c.classList.toggle("is-cur", k === step); });
    if (snap) { void r.offsetWidth; requestAnimationFrame(() => r.classList.remove("p3d-snap")); }
  };
  Deck.slide({
    id: "demo-codebase",
    section: "run",
    title: "Understanding the demo codebase",
    navTitle: "Demo codebase",
    steps: 3,
    html,
    onEnter(ctx) { apply(ctx, ctx.step, true); },
    onStep(step, dir, ctx) { apply(ctx, step, false); },
    notes: "Message: what I am building with my ADLC workflow. Since Monday last week: an MCP server that makes the NDAC knowledge-base retrieval tools available. The existing Python skill okf.py is the reference implementation; the server is a high-performance in-memory service in Rust. Four panels, one click each: (1) the concept, (2) the Rust architecture, (3) the roadmap, (4) what I customised in the standard full Spec Kit workflow. Today's live demo implements feature 002. The repository is Nokia-internal: keep to architecture level.",
  });
})();
