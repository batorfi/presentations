// Slide 3 — Understanding the spec-driven development method. Spec: Notion "03 – Understanding the spec-driven development method".
// Source of the thinking: Spec Kit's spec-driven.md (github.com/github/spec-kit). One card per core principle, each in its own colour with its own
// looping visual and a soft background light; the previous card fades out as the next arrives. State 0 is the "why now" opener, states 1-6 are the principles.
(() => {
  const P = [
    { c: "var(--deck-accent)", n: "Specifications as the lingua franca", s: "Lingua franca", t: "The specification is the primary artifact. Code is its expression in a particular language and framework.", note: "The power inversion: code stops being the source of truth." },
    { c: "var(--deck-info)", n: "Executable specifications", s: "Executable", t: "Precise and complete enough to generate working systems. Acceptance scenarios become tests." },
    { c: "var(--deck-wait)", n: "Continuous refinement", s: "Refinement", t: "AI checks the spec for ambiguity, contradictions and gaps throughout the process, not at a single gate." },
    { c: "var(--deck-delegated)", n: "Research-driven context", s: "Research", t: "Research agents gather library compatibility, performance, security and organisational constraints." },
    { c: "var(--deck-ok)", n: "Bidirectional feedback", s: "Feedback", t: "Production metrics and incidents flow back into the spec: bottlenecks become requirements, vulnerabilities become constraints." },
    { c: "color-mix(in srgb, var(--deck-delegated) 55%, var(--deck-danger))", n: "Branching for exploration", s: "Branching", t: "One spec can generate several implementations, each optimised for a different goal such as performance, maintainability, UX or cost." },
  ];
  const L = (y, x1, x2, cls = "") => `<path class="v-line ${cls}" d="M${x1} ${y} H${x2}"/>`;
  const V = [
    // 1 — one spec fans out into code, tests and docs
    `<svg viewBox="0 0 800 560" class="p3s3-svg" aria-hidden="true">
      <rect class="v-box v-pulse" x="300" y="30" width="200" height="150" rx="16"/>${L(75, 330, 470)}${L(105, 330, 440)}${L(135, 330, 470)}
      <text class="v-txt" x="400" y="215">Specification</text>
      <path class="v-line v-flow" d="M360 235 C300 300 220 330 160 390"/><path class="v-line v-flow" d="M400 235 V390"/><path class="v-line v-flow" d="M440 235 C500 300 580 330 640 390"/>
      <g class="v-pulse" style="animation-delay:0s"><rect class="v-box" x="60" y="400" width="200" height="100" rx="14"/><text class="v-txt" x="160" y="462">code</text></g>
      <g class="v-pulse" style="animation-delay:.6s"><rect class="v-box" x="300" y="400" width="200" height="100" rx="14"/><text class="v-txt" x="400" y="462">tests</text></g>
      <g class="v-pulse" style="animation-delay:1.2s"><rect class="v-box" x="540" y="400" width="200" height="100" rx="14"/><text class="v-txt" x="640" y="462">docs</text></g></svg>`,
    // 2 — fuzzy idea becomes a precise spec, then tests
    `<svg viewBox="0 0 800 560" class="p3s3-svg" aria-hidden="true">
      <rect class="v-box dim" x="40" y="50" width="240" height="230" rx="16"/>
      <path class="v-line v-wob" d="M70 100 q20 -14 40 0 t40 0 t40 0 t40 0"/><path class="v-line v-wob" style="animation-delay:-.4s" d="M70 150 q20 -14 40 0 t40 0 t30 0"/><path class="v-line v-wob" style="animation-delay:-.8s" d="M70 200 q20 -14 40 0 t40 0 t40 0 t20 0"/>
      <text class="v-txt dim" x="160" y="330">idea</text>
      <path class="v-line v-flow" d="M300 165 H500"/>
      <rect class="v-box" x="520" y="50" width="240" height="230" rx="16"/>
      <path class="v-line v-draw" d="M550 100 H730"/><path class="v-line v-draw" style="animation-delay:.3s" d="M550 150 H710"/><path class="v-line v-draw" style="animation-delay:.6s" d="M550 200 H730"/><path class="v-line v-draw" style="animation-delay:.9s" d="M550 250 H690"/>
      <text class="v-txt" x="640" y="330">precise spec</text>
      <g class="v-tick" style="animation-delay:0s"><path class="v-line" d="M470 395 l18 18 l34 -38"/><path class="v-line dim2" d="M545 400 H740"/></g>
      <g class="v-tick" style="animation-delay:.9s"><path class="v-line" d="M470 455 l18 18 l34 -38"/><path class="v-line dim2" d="M545 460 H710"/></g>
      <g class="v-tick" style="animation-delay:1.8s"><path class="v-line" d="M470 515 l18 18 l34 -38"/><path class="v-line dim2" d="M545 520 H740"/></g>
      <text class="v-txt" x="250" y="470">acceptance</text><text class="v-txt" x="250" y="508">scenarios</text></svg>`,
    // 3 — ambiguities are flagged, then resolved one by one
    `<svg viewBox="0 0 800 560" class="p3s3-svg" aria-hidden="true">
      <rect class="v-box dim" x="100" y="30" width="600" height="420" rx="18"/>
      ${[0, 1, 2, 3, 4].map((i) => L(95 + i * 70, 150, 470 + (i % 3) * 40, "dim2")).join("")}
      ${[1, 2, 4].map((i, k) => `<rect class="v-hl" style="animation-delay:${k * 1.2}s" x="135" y="${95 + i * 70 - 26}" width="530" height="52" rx="10"/>
        <g class="v-flag" style="animation-delay:${k * 1.2}s"><circle class="v-mk" cx="620" cy="${95 + i * 70}" r="20"/><text class="v-txt" x="620" y="${95 + i * 70 + 10}">!</text></g>
        <g class="v-ok" style="animation-delay:${k * 1.2}s"><circle class="v-mk ok" cx="620" cy="${95 + i * 70}" r="20"/><path class="v-line" d="M608 ${95 + i * 70} l9 9 l17 -19"/></g>`).join("")}
      <text class="v-txt dim" x="400" y="520">ambiguity · contradiction · gap</text></svg>`,
    // 4 — a research sweep gathers context into the spec
    `<svg viewBox="0 0 800 560" class="p3s3-svg" aria-hidden="true">
      <circle class="v-ring" cx="400" cy="280" r="110"/><circle class="v-ring" cx="400" cy="280" r="210"/>
      <g class="v-sweep"><path d="M400 280 L400 70 A210 210 0 0 1 549 131 Z" class="v-wedge"/></g>
      <path class="v-line v-flow" d="M400 112 V230"/><path class="v-line v-flow" d="M590 280 H450"/><path class="v-line v-flow" d="M400 448 V330"/><path class="v-line v-flow" d="M210 280 H350"/>
      <circle class="v-box" cx="400" cy="280" r="48"/><text class="v-txt" x="400" y="290">spec</text>
      <g class="v-src" style="animation-delay:0s"><rect class="v-box" x="310" y="40" width="180" height="62" rx="31"/><text class="v-txt s" x="400" y="80">libraries</text></g>
      <g class="v-src" style="animation-delay:1.5s"><rect class="v-box" x="570" y="250" width="200" height="62" rx="31"/><text class="v-txt s" x="670" y="290">performance</text></g>
      <g class="v-src" style="animation-delay:3s"><rect class="v-box" x="310" y="448" width="180" height="62" rx="31"/><text class="v-txt s" x="400" y="488">security</text></g>
      <g class="v-src" style="animation-delay:4.5s"><rect class="v-box" x="20" y="250" width="200" height="62" rx="31"/><text class="v-txt s" x="120" y="290">org rules</text></g></svg>`,
    // 5 — production feeds back into the spec
    `<svg viewBox="0 0 800 560" class="p3s3-svg" aria-hidden="true">
      <g class="v-pulse" style="animation-delay:0s"><rect class="v-box" x="40" y="150" width="190" height="120" rx="16"/><text class="v-txt" x="135" y="222">Spec</text></g>
      <g class="v-pulse" style="animation-delay:.8s"><rect class="v-box" x="305" y="150" width="190" height="120" rx="16"/><text class="v-txt" x="400" y="222">Code</text></g>
      <g class="v-pulse" style="animation-delay:1.6s"><rect class="v-box" x="570" y="150" width="190" height="120" rx="16"/><text class="v-txt" x="665" y="222">Production</text></g>
      <path class="v-line v-flow" d="M235 210 H300"/><path class="v-line v-flow" d="M500 210 H565"/>
      <path id="p3fb" class="v-line v-flow rev" d="M665 285 C665 470 135 470 135 285"/>
      <circle class="v-dot" r="9"><animateMotion dur="5s" repeatCount="indefinite" path="M665 285 C665 470 135 470 135 285"/></circle>
      <circle class="v-dot" r="9"><animateMotion dur="5s" begin="-2.5s" repeatCount="indefinite" path="M665 285 C665 470 135 470 135 285"/></circle>
      <text class="v-txt dim" x="400" y="520">metrics · incidents</text></svg>`,
    // 6 — one spec, several implementations
    `<svg viewBox="0 0 800 560" class="p3s3-svg" aria-hidden="true">
      <rect class="v-box v-pulse" x="30" y="215" width="180" height="130" rx="16"/><text class="v-txt" x="120" y="290">Spec</text>
      <path class="v-line v-flow" d="M215 255 C340 255 380 110 530 110"/><path class="v-line v-flow" d="M215 280 H530"/><path class="v-line v-flow" d="M215 305 C340 305 380 450 530 450"/>
      <g class="v-pulse" style="animation-delay:0s"><rect class="v-box" x="535" y="65" width="240" height="90" rx="14"/><text class="v-txt s" x="655" y="119">performance</text></g>
      <g class="v-pulse" style="animation-delay:.7s"><rect class="v-box" x="535" y="235" width="240" height="90" rx="14"/><text class="v-txt s" x="655" y="289">maintainability</text></g>
      <g class="v-pulse" style="animation-delay:1.4s"><rect class="v-box" x="535" y="405" width="240" height="90" rx="14"/><text class="v-txt s" x="655" y="459">cost</text></g></svg>`,
  ];
  const cards = P.map((p, i) => `<section class="p3c" data-n="${i + 1}" style="--c:${p.c}">
      <div class="p3c-bg"></div>
      <div class="p3c-txt"><span class="p3c-k">Principle ${i + 1} of 6</span><span class="p3c-no">${i + 1}</span><h2>${p.n}</h2><p>${p.t}</p>${p.note ? `<p class="p3c-note">${p.note}</p>` : ""}</div>
      <div class="p3c-vis">${V[i]}</div></section>`).join("");
  const fin = `<section class="p3c p3c-fin" data-n="0" style="--c:var(--deck-accent)">
      <div class="p3c-bg"></div>
      <h2 class="p3f-h">Why now</h2>
      <div class="p3f-row">
        <div class="p3f-t"><b>AI capability</b><span>Natural-language specs can now reliably generate working code.</span></div>
        <div class="p3f-t"><b>Growing complexity</b><span>Many services and dependencies are hard to keep aligned by hand.</span></div>
        <div class="p3f-t"><b>Faster change</b><span>A pivot becomes a regeneration, not a manual trip through documents, design and code.</span></div>
      </div>
      <p class="p3f-line">Spec-driven development does not replace engineers. It amplifies them by automating the mechanical translation from spec to code.</p></section>`;
  const rail = P.map((p, i) => `<span class="p3r" data-n="${i + 1}" style="--c:${p.c}"><i></i><em>${p.s}</em></span>`).join("");
  const html = `<div class="p3s3" data-s="0"><div class="p3s3-stage">${cards}${fin}</div><div class="p3s3-rail">${rail}</div></div>`;
  const apply = (ctx, step, snap) => {
    const r = ctx.$(".p3s3"); if (!r) return;
    if (snap) r.classList.add("p3s3-snap");
    r.dataset.s = step;
    r.querySelectorAll(".p3c").forEach((c) => { const k = +c.dataset.n; c.classList.toggle("is-cur", k === step); c.classList.toggle("is-past", k < step); });
    r.querySelectorAll(".p3r").forEach((c) => { const k = +c.dataset.n; c.classList.toggle("is-on", k <= step); c.classList.toggle("is-cur", k === step); });
    if (snap) { void r.offsetWidth; requestAnimationFrame(() => r.classList.remove("p3s3-snap")); }
  };
  Deck.slide({
    id: "understanding-sdd",
    section: "method",
    title: "Understanding the spec-driven development method",
    navTitle: "Understanding SDD",
    className: "p3s3-s",
    steps: 6,
    html,
    onEnter(ctx) { apply(ctx, ctx.step, true); },
    onStep(step, dir, ctx) { apply(ctx, step, false); },
    notes: "Message: the specification is the primary artifact; code is its expression. Based on Spec Kit's spec-driven.md. Power inversion: code used to be the source of truth and specs drifted; in spec-driven development the specs generate the code, so maintenance means evolving specs and debugging means fixing the specs and plans. Open on why now (state 0): AI capability, growing complexity, faster change, and the framing point: it amplifies engineers, it does not replace them. Then walk the six principles, one click each: (1) specifications as the lingua franca, (2) executable specifications, (3) continuous refinement, (4) research-driven context, (5) bidirectional feedback, (6) branching for exploration. Note: the article states the benefits as claims without empirical evidence; keep the tone factual. The template mechanisms and the constitution come on later slides.",
  });
})();
