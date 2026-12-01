// Slide 16 — Recap: four things to take home.
(() => {
  const T = [["The spec is the product", "Agents read it, people review it, code is its expression."], ["Stations, not sessions", "Fixed steps with named inputs and outputs make the work repeatable."], ["People at the gates", "Decide on the problem, the design and the result, on evidence."], ["Measure the flow", "Lead time, rework, gate wait, escaped defects."]];
  Deck.slide({
    id: "recap",
    section: "close",
    title: "What to take home",
    html: `
      ${ASF.meta("13", "Wrap-up", "Recap")}
      <h2 class="s-title" data-anim="up">Four things to take home</h2>
      <div class="asf-recap">
        ${T.map(([t, d], i) => `<section data-anim="up" data-delay="${150 + i * 100}"><span class="vn-index asf-acc">${String(i + 1).padStart(2, "0")}</span><h3 class="s-h3">${t}</h3><p class="s-small s-muted">${d}</p></section>`).join("")}
      </div>
      <p class="asf-remember" data-step="1" data-anim="up"><span class="vn-index asf-acc">REMEMBER</span>A factory turns intent into reviewed, merged change. Agents do the work at every station; people decide at the gates.</p>
    `,
    notes: "Four takeaways, then the one sentence.",
  });
})();
