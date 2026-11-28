// Slide 4 — General blueprint for ADLC pipelines based on the spec-kit toolchain. Spec: Notion "04 – General blueprint for ADLC pipelines based on the spec-kit toolchain".
// Everything at once, no builds: a band of five one-off set-up panels (0 scaffolding, 1 context, 2 constitution, 3 roadmap, 4 custom workflow)
// fanning into the per-feature pipeline of 13 steps. Steps where the engineer decides or reviews carry a person badge.
(() => {
  const TOP = [
    { c: "var(--deck-info)", n: "0", h: "Scaffolding", t: "Install spec-kit into your repository" },
    { c: "var(--deck-ok)", n: "1", h: "Prepare context", t: "Give agents your codebase and domain knowledge" },
    { c: "var(--deck-wait)", n: "2", h: "Constitution", t: "Project-wide standards and conventions" },
    { c: "var(--deck-delegated)", n: "3", h: "Roadmap", t: "The features to build, in order" },
    { c: "color-mix(in srgb, var(--deck-delegated) 55%, var(--deck-danger))", n: "4", h: "Custom workflow", t: "Your pipeline as a chain of skills" },
  ];
  // [label, you decide / review]
  const STEPS = [
    ["specify", 0], ["clarify", 1], ["spec gate", 1], ["plan", 0], ["checklists", 0], ["plan gate", 1], ["tasks", 0],
    ["analyze", 0], ["implement", 0], ["converge", 0], ["code review", 1], ["e2e verification", 0], ["merge request", 1],
  ];
  const PW = 296, PS = 346, CW = 200, CS = 236, CX0 = 30;
  const person = `<svg class="p3b-hb" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" class="hb"/><circle cx="20" cy="15" r="5.5" class="hi"/><path d="M9 31c1-7 6-10 11-10s10 3 11 10z" class="hi"/></svg>`;
  const panels = TOP.map((p, k) => `
    <div class="p3b-p" style="left:${k * PS}px;--c:${p.c}">
      <div class="p3b-bg" style="animation-duration:${11 + k * 2}s;animation-direction:${k % 2 ? "alternate-reverse" : "alternate"}"></div>
      <div class="p3b-pn">${p.n}</div><h3>${p.h}</h3><p>${p.t}</p>
    </div>`).join("");
  const chips = STEPS.map(([l, h], i) => {
    const r = i < 7 ? 0 : 1, col = i < 7 ? i : i - 7;
    return `<div class="p3b-c${h ? " is-you" : ""}" style="left:${CX0 + col * CS}px;top:${r ? 172 : 0}px;--i:${i}"><span class="p3b-cn">${i + 1}</span><b>${l}</b>${h ? person : ""}</div>`;
  }).join("");
  // top-band arrows (y mid of panels = 174) and fan-in
  const arrows = TOP.slice(0, 4).map((_, k) => {
    const x1 = k * PS + PW + 6, x2 = (k + 1) * PS - 8;
    return `<path id="p3b-a${k}" class="p3b-ln p3b-fl" d="M${x1} 174H${x2}"/><path class="p3b-hd" d="M${x2 + 2} 174l-14 -9v18z"/><circle r="6" class="p3b-dt"><animateMotion dur="${2.2 + k * .3}s" repeatCount="indefinite" begin="${k * .4}s"><mpath href="#p3b-a${k}"/></animateMotion></circle>`;
  }).join("");
  const fan = TOP.map((_, k) => `<path class="p3b-ln dim" d="M${k * PS + PW / 2} 324V346"/>`).join("") +
    `<path class="p3b-ln dim" d="M${PW / 2} 346H${4 * PS + PW / 2}"/><path id="p3b-fan" class="p3b-ln p3b-fl" d="M840 346V366"/><path class="p3b-hd" d="M840 374l-9 -15h18z"/>`;
  // one continuous dotted line behind all 13 chips (row 1 left to right, elbow down, row 2 left to right) with an arrowhead in every gap
  const cx = (c) => CX0 + c * CS + CW / 2, MY1 = 56, MY2 = 172 + 56, EY = 142;
  const fpath = `M${cx(0)} ${MY1}H${cx(6)}V${EY}H${cx(0)}V${MY2}H${CX0 + 6 * CS - 2}`;
  const heads = [];
  for (let c = 1; c <= 6; c++) heads.push(`M${CX0 + c * CS - 3} ${MY1}l-15 -10v20z`);
  heads.push(`M${cx(0)} 170l-10 -15h20z`);
  for (let c = 1; c <= 6; c++) heads.push(`M${CX0 + c * CS - 3} ${MY2}l-15 -10v20z`);
  const flow = `<path id="p3b-el" class="p3b-ln p3b-fl" d="${fpath}"/>${heads.map((d) => `<path class="p3b-hd" d="${d}"/>`).join("")}<circle r="7" class="p3b-dt"><animateMotion dur="9s" repeatCount="indefinite"><mpath href="#p3b-el"/></animateMotion></circle>`;
  const html = `
    <div class="p3b">
      <div class="p3b-tag" style="left:0;top:4px">Once per project</div>
      ${panels}
      <svg class="p3b-svg" viewBox="0 0 1680 800" aria-hidden="true">${arrows}${fan}</svg>
      <div class="p3b-f" style="--c:var(--deck-accent)">
        <div class="p3b-bg" style="animation-duration:14s"></div>
        <div class="p3b-fh"><span class="p3b-pn">5</span><h3>For each feature</h3>
          <div class="p3b-lg"><span><i class="s"></i>Skill runs</span><span>${person}You decide or review</span></div></div>
        <div class="p3b-ch">
          ${chips}
          <svg class="p3b-svg2" viewBox="0 0 1680 300" aria-hidden="true">${flow}</svg>
          <div class="p3b-c p3b-loop" style="left:${CX0 + 6 * CS}px;top:172px"><b>↻ next feature</b></div>
        </div>
      </div>
    </div>`;
  Deck.slide({
    id: "blueprint",
    section: "method",
    title: "General blueprint for ADLC pipelines based on the spec-kit toolchain",
    navTitle: "ADLC blueprint",
    html,
    notes: "Message: you prepare context, conventions, project-wide standards and a roadmap once; the workflow itself is a chain of specialised skills; you are the orchestrator, decider and reviewer during pipeline runs.",
  });
})();
