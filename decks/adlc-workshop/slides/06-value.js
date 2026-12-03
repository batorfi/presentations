// 03 — The value of the day. Statement plus a ruler pipeline with amber gates.
(() => {
  const phases = ["INTENT", "CONTEXT", "SPEC · PLAN", "BUILD · PROVE", "RELEASE", "MERGE REQUEST"];
  const W = 1680, y = 150, gap = W / (phases.length - 1);
  const ticks = phases.map((p, i) => {
    const x = Math.min(Math.max(i * gap, 0), W);
    const anchor = i === 0 ? "start" : i === phases.length - 1 ? "end" : "middle";
    return `<g data-anim="fade" data-delay="${300 + i * 150}"><circle class="vn-f-acc" cx="${x}" cy="${y}" r="${i === phases.length - 1 ? 10 : 6}"/><text class="vn-t-mono" x="${x}" y="${y + 50}" text-anchor="${anchor}" font-size="22">${p}</text></g>`;
  }).join("");
  const gates = [1, 2, 3, 4].map((i) => `<g data-anim="zoom" data-delay="${500 + i * 180}">${Vernier.gate({ cx: (i + 0.5) * gap, cy: y, s: 18, label: "GATE" })}</g>`).join("");
  Deck.slide({
    id: "value",
    section: "why",
    title: "The value of the day",
    html: `
      ${AW.meta(2, "Why", "The promise")}
      <p class="aw-statement" data-anim="up">You leave having taken a real feature from intent, through a specification your team approved, to a reviewed, verified and documented merge request — with agents doing the work and <span class="aw-acc">people deciding at every gate.</span></p>
      <p class="s-lead" data-anim="up" data-delay="150" style="margin-top:20px">And with a first plan for building that capability in your own organisation.</p>
      <svg class="s-svg vn aw-pipe" viewBox="0 0 1680 240" aria-hidden="true">
        ${Vernier.ruler({ x: 0, y, len: W, step: 21, mid: 5, major: 10, h: 7 })}
        <path class="vn-ink" d="M0 ${y}H${W}" style="stroke-width:3"/>
        ${ticks}${gates}
      </svg>
    `,
    notes: "This is the promise of the day. Every team reaches a merge request; people decide at each gate.",
  });
})();
