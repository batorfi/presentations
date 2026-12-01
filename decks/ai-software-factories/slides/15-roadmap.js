// Slide 15 — Roll-out in four steps on a measured line, "you are here" on step 1.
(() => {
  const S = [["Pilot one team", "One repository, one feature type, the three gates."], ["Add gates and metrics", "Make the gates explicit and start the four flow metrics."], ["Share the context", "One context service for every agent and team."], ["Scale out", "More teams, more feature types, the same line."]];
  Deck.slide({
    id: "roadmap",
    section: "run",
    title: "Rolling it out",
    html: `
      ${ASF.meta("12", "Running it", "Roll-out")}
      <h2 class="s-title" data-anim="up">Start small, keep the line</h2>
      <svg class="s-svg vn" viewBox="0 0 1680 120" style="width:1680px;height:120px" aria-hidden="true">
        ${Vernier.ruler({ x: 0, y: 80, len: 1680, step: 20, mid: 6, major: 21, h: 7 })}
        <path class="vn-ink" d="M0 80H210" style="stroke-width:4"/>
        ${S.map((_, i) => `<circle class="${i === 0 ? "vn-f-acc" : "vn-ink"}" ${i === 0 ? "" : 'style="fill:var(--deck-bg)"'} cx="${210 + i * 420}" cy="80" r="9"/>`).join("")}
        ${Vernier.ping({ cx: 210, cy: 80, r: 9 })}
        <path class="vn-acc" d="M210 16V64"/><text class="vn-t-mono vn-t-acc" x="222" y="30" font-size="16">YOU ARE HERE</text>
      </svg>
      <div class="asf-road">
        ${S.map(([t, d], i) => `<section ${i ? `data-step="${i}"` : ""} data-anim="up" class="${i === 0 ? "is-now" : ""}"><span class="vn-index">STEP ${i + 1}</span><b>${t}</b><p class="s-small s-muted">${d}</p></section>`).join("")}
      </div>
    `,
    notes: "Four steps, no dates. Step 1 is where most teams are. One click per step after the first.",
  });
})();
