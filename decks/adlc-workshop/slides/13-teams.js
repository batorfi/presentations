// 09 — How we work today: teams of two or three, rotating roles.
(() => {
  const icon = {
    driver: `<rect class="vn-ink" x="14" y="24" width="92" height="72" rx="4"/><path class="vn-acc" d="M30 48l14 12-14 12" style="stroke-width:3"/><path class="vn-ink" d="M54 74H80"/>`,
    gate: `<path class="vn-acc" d="M60 16L104 60L60 104L16 60Z" style="stroke-width:3"/><path class="vn-ink" d="M42 60l12 12 24-26"/>`,
    observer: `<path class="vn-ink" d="M10 60C30 28 90 28 110 60C90 92 30 92 10 60Z"/><circle class="vn-acc" cx="60" cy="60" r="16" style="stroke-width:3"/><circle class="vn-f-acc" cx="60" cy="60" r="5"/>`,
  };
  Deck.slide({
    id: "teams",
    section: "day",
    title: "How we work today",
    html: `
      ${AW.meta(8, "The day", "Format")}
      <p class="s-lead" data-anim="up">Mostly hands-on. Teams of two or three; roles rotate every block.</p>
      <div class="aw-cols is-3" style="margin-top:40px">
        ${[
          ["driver", "Driver", "Runs the agents and the skills."],
          ["gate", "Gatekeeper", "Owns the decision at the gate — and never types the prompt they will approve."],
          ["observer", "Observer", "Captures what works and what breaks."],
        ].map(([k, h, p], i) => `<div class="aw-col aw-role" data-anim="up" data-delay="${400 + i * 350}"><svg class="s-svg vn" viewBox="0 0 120 120" aria-hidden="true">${icon[k]}</svg><h3 class="s-h3">${h}</h3><p class="s-body s-muted">${p}</p></div>`).join("")}
      </div>
      <p class="aw-note" data-anim="fade" data-delay="300">EVERY HANDS-ON BLOCK STARTS WITH A SHORT LIVE DEMONSTRATION</p>
    `,
    notes: "Form teams now if not done; agree the first driver.",
  });
})();
