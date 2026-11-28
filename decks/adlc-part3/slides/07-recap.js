// Slide 7 — Webinar part 3 session recap: six key takeaways (same design as the Part 1 wrap-up) and the one sentence to remember.
// Takeaways are drawn from slides 3 to 6; the closing line is the "one sentence to remember" of the Part 3 concept page. Icons are small looping SVGs (SMIL).
(() => {
  const ICONS = {
    // accountable: a gate with a check, a ring that pulses
    1: `<path d="M36 8 L64 36 L36 64 L8 36 Z" class="p3tk-ln"/><path d="M24 37 l9 9 l16-18" class="p3tk-ok"/>
      <circle cx="36" cy="36" r="28" class="p3tk-rip"><animate attributeName="r" values="28;35" dur="3.2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="3.2s" repeatCount="indefinite"/></circle>`,
    // spec: a document, a scan line moving down it
    2: `<rect x="15" y="8" width="42" height="56" rx="6" class="p3tk-ln"/><path d="M24 24 H48 M24 34 H48 M24 44 H40" class="p3tk-mut"/>
      <rect x="19" y="12" width="34" height="5" rx="2.5" class="p3tk-scan"><animate attributeName="y" values="12;52;12" dur="4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;.9;.9" dur="4s" repeatCount="indefinite"/></rect>`,
    // factory lane: a work item pausing at three gates
    3: `<path d="M6 36 H66" class="p3tk-mut"/><circle cx="20" cy="36" r="7" class="p3tk-pip"/><circle cx="36" cy="36" r="7" class="p3tk-pip"/><circle cx="52" cy="36" r="7" class="p3tk-pip"/>
      <circle cy="36" r="5.5" class="p3tk-dot"><animate attributeName="cx" values="6;20;20;36;36;52;52;66" keyTimes="0;.18;.34;.5;.62;.78;.9;1" dur="6s" repeatCount="indefinite"/></circle>`,
    // twelve gates on a ring, one lit
    4: `<g class="p3tk-ring12"></g><g><animateTransform attributeName="transform" type="rotate" from="0 36 36" to="360 36 36" dur="9s" repeatCount="indefinite"/><circle cx="36" cy="9" r="5.5" class="p3tk-dot"/></g>`,
    // moving out of the loop: ripples outward from the centre
    5: `<circle cx="36" cy="36" r="7" class="p3tk-hub"/><circle cx="36" cy="36" r="16" class="p3tk-mut2"/><circle cx="36" cy="36" r="28" class="p3tk-mut2"/>
      <circle cx="36" cy="36" r="9" class="p3tk-rip"><animate attributeName="r" values="9;30" dur="4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="4s" repeatCount="indefinite"/></circle>
      <circle cx="36" cy="36" r="9" class="p3tk-rip"><animate attributeName="r" values="9;30" dur="4s" begin="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="4s" begin="2s" repeatCount="indefinite"/></circle>`,
    // build step by step: a dot climbing four steps
    6: `<rect x="8" y="52" width="13" height="12" rx="3" class="p3tk-step"/><rect x="23" y="40" width="13" height="24" rx="3" class="p3tk-step"/><rect x="38" y="28" width="13" height="36" rx="3" class="p3tk-step"/><rect x="53" y="16" width="13" height="48" rx="3" class="p3tk-step"/>
      <circle r="5.5" class="p3tk-dot"><animate attributeName="cx" values="14.5;29.5;44.5;59.5;59.5;14.5" keyTimes="0;.2;.4;.6;.85;1" dur="6s" repeatCount="indefinite"/><animate attributeName="cy" values="45;33;21;9;9;45" keyTimes="0;.2;.4;.6;.85;1" dur="6s" repeatCount="indefinite"/></circle>`,
  };
  // the twelve gate dots (icon 4)
  ICONS[4] = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * 2 * Math.PI - Math.PI / 2;
    return `<circle cx="${(36 + 27 * Math.cos(a)).toFixed(1)}" cy="${(36 + 27 * Math.sin(a)).toFixed(1)}" r="3.6" class="p3tk-pip2"/>`;
  }).join("") + ICONS[4].replace('<g class="p3tk-ring12"></g>', "");
  const TAKE = [
    ["--deck-accent", "The spec comes first", "Specification is the primary artifact. Code is its expression.", 2],
    ["--deck-info", "Prepare the ground once", "Context, a constitution and a roadmap come before the first feature.", 6],
    ["--deck-wait", "A chain of skills", "The workflow runs specialised skills, from specify to merge request.", 3],
    ["--deck-ok", "You decide at the gates", "You orchestrate, decide and review. The skills do the rest.", 1],
    ["--deck-delegated", "Make the workflow yours", "Add the steps, skills and gates that fit your project.", 5],
    ["--deck-accent", "One feature at a time", "Each feature gets its own spec, branch and merge request.", 4],
  ];
  const cards = TAKE.map(([c, t, b, ic]) => `<article class="p3tk-c" style="--c:var(${c})"><svg viewBox="0 0 72 72" aria-hidden="true">${ICONS[ic]}</svg><div><h3>${t}</h3><p>${b}</p></div></article>`).join("");
  Deck.slide({
    id: "recap",
    section: "close",
    title: "Webinar part 3 session recap",
    navTitle: "Recap",
    className: "p3tk-s",
    steps: 1,
    html: `<div class="p3tk">
      <h2 class="p3tk-h">Key takeaways</h2>
      <div class="p3tk-grid">${cards}</div>
      <section class="p3tk-n" data-step="1" data-anim="up"><h2>Remember</h2>
        <p>Build your spec-driven skills, move near the loop and orchestrate the ADLC pipeline from intent through specification to successful merge requests.</p>
      </section>
    </div>`,
    notes: "Recap of Part 3, six takeaways, then one click for the sentence to remember. 1 The spec comes first: specification is the primary artifact, code is its expression. 2 Prepare the ground once: context, a constitution and a roadmap before the first feature. 3 A chain of skills: the workflow runs specialised skills from specify to merge request. 4 You decide at the gates: you orchestrate, decide and review, the skills do the rest. 5 Make the workflow yours: add the steps, skills and gates that fit your project. 6 One feature at a time: own spec, branch and merge request. Closing click: build your spec-driven skills, move near the loop and orchestrate the ADLC pipeline from intent through specification to successful merge requests.",
  });
})();
