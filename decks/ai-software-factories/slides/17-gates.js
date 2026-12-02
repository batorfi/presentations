// Slide 12 — The three gates: what a person decides at each, and on what evidence. One row per click.
(() => {
  const G = [
    ["Spec gate", "Is this the right problem?", "Scope, acceptance scenarios, open questions answered", "spec.md"],
    ["Plan gate", "Is this the right design?", "Architecture fit, constitution rules, task breakdown", "plan.md · tasks.md"],
    ["Accept", "Does it work, and is it safe to merge?", "Review findings, end-to-end run, test evidence", "review.md · e2e log"],
  ];
  Deck.slide({
    id: "gates",
    section: "run",
    title: "Where people decide",
    html: `
      ${ASF.meta("10", "Running it", "Human gates")}
      <h2 class="s-title" data-anim="up">People decide at three gates</h2>
      <div class="asf-gates">
        <div class="asf-gates-head"><span></span><span class="vn-index">GATE</span><span class="vn-index">THE QUESTION</span><span class="vn-index">WHAT YOU CHECK</span><span class="vn-index">EVIDENCE</span></div>
        ${G.map(([n, q, c, e], i) => `<div class="asf-gates-row" data-step="${i + 1}" data-anim="up">
          <svg class="s-svg vn" viewBox="-30 -30 60 60" style="width:52px;height:52px" aria-hidden="true">${Vernier.gate({ cx: 0, cy: 0, s: 24, blink: i === 0 })}</svg>
          <b>${n}</b><span class="asf-q">${q}</span><span class="s-small s-muted">${c}</span><span class="vn-index">${e}</span></div>`).join("")}
      </div>
      <p class="s-small s-muted" data-step="3" data-anim="fade" data-delay="400">Everything between the gates is the agents' job. A rejected gate sends the work back to the spec.</p>
    `,
    notes: "Three gates, three questions. The point: people review decisions and evidence, not every line.",
  });
})();
