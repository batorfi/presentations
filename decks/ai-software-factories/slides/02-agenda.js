// Slide 2 — Agenda as a measured track: four chapters on a ruler, the current one marked.
(() => {
  const ch = [["01", "Why factories", "From assistants to production lines"], ["02", "Anatomy", "Stations, agents, context, skills"], ["03", "Running it", "Gates, traces, metrics, roll-out"], ["04", "Wrap-up", "What to take home"]];
  Deck.slide({
    id: "agenda",
    section: "opening",
    title: "Agenda",
    html: `
      ${ASF.meta("01", "Agenda", "45 minutes")}
      <h2 class="s-title" data-anim="up">Four chapters, one line</h2>
      <div class="asf-agenda">
        ${ch.map(([n, t, s], i) => `<div class="asf-agenda-item" data-anim="up" data-delay="${200 + i * 120}">
          <span class="vn-index">${n}</span><b>${t}</b><span class="s-small s-muted">${s}</span></div>`).join("")}
      </div>
      <svg class="s-svg vn" viewBox="0 0 1680 60" style="width:1680px;height:60px" aria-hidden="true">
        ${Vernier.ruler({ x: 0, y: 40, len: 1680, step: 20, mid: 5, major: 21, h: 6 })}
        <path class="vn-ink" d="M0 40H420" style="stroke-width:4"/>
        ${Vernier.ping({ cx: 0, cy: 40, r: 8 })}
      </svg>
    `,
    notes: "Walk the four chapters in one breath.",
  });
})();
