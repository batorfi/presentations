// Slide 7 — The factory pipeline: six stations on one line, an agent above each, artifacts below.
// Step 1 marks the three human gates; step 2 draws the rejection loop back to the spec.
(() => {
  const S = [["Intent", "Product owner", "issue.md"], ["Specify", "Spec writer", "spec.md"], ["Plan", "Architect", "plan.md · tasks.md"], ["Build", "Implementer", "code · tests"], ["Verify", "Reviewer · e2e", "review.md"], ["Merge", "Release", "merge request"]];
  const W = 200, STEP = (1680 - W) / 5, Y = 300;
  const gx = (i) => i * STEP + W + (STEP - W) / 2;
  Deck.slide({
    id: "pipeline",
    section: "anatomy",
    title: "The factory line",
    html: `
      ${ASF.meta("05", "Anatomy", "One feature, end to end")}
      <h2 class="s-title" data-anim="up">Intent in, merge request out</h2>
      <div class="asf-line">
        <svg class="s-svg vn asf-abs" viewBox="0 0 1680 600" aria-hidden="true">
          <path class="vn-rule" d="M0 ${Y}H1680"/><path class="vn-acc vn-march" d="M0 ${Y}H1680" style="stroke-width:2"/>
          ${Vernier.packet({ path: `M0 ${Y}H1680`, dur: 8, r: 8 })}
          <g data-step="1" data-anim="fade">${[1, 2, 4].map((i, k) => Vernier.gate({ cx: gx(i), cy: Y, s: 24, blink: true }) + `<text class="vn-t-mono vn-t-acc" x="${gx(i)}" y="${Y - 112}" text-anchor="middle" font-size="16">${["SPEC GATE", "PLAN GATE", "ACCEPT"][k]}</text><path class="vn-acc" d="M${gx(i)} ${Y - 102}V${Y - 28}" style="stroke-width:1.5"/>`).join("")}</g>
          <g data-step="2" data-anim="fade">
            <path class="vn-mute vn-dash" d="M${4 * STEP + W - 20} ${Y + 60}V${Y + 210}H${STEP + W - 20}V${Y + 60}"/>
            <path class="vn-f-mute" d="M${STEP + W - 20} ${Y + 60}l-7 14h14z"/>
            <text class="vn-t-mono" x="${(STEP + 4 * STEP) / 2 + W - 20}" y="${Y + 200}" text-anchor="middle" font-size="18">REJECTED AT A GATE → BACK TO THE SPEC</text>
          </g>
        </svg>
        ${S.map(([t, a, o], i) => `
          <div class="asf-st-agent" style="left:${i * STEP}px" data-anim="fade" data-delay="${150 + i * 80}"><span class="vn-index">AGENT</span><span>${a}</span></div>
          <div class="asf-st" style="left:${i * STEP}px;top:${Y - 60}px" data-anim="up" data-delay="${150 + i * 80}"><span class="vn-index">${String(i).padStart(2, "0")}</span><b>${t}</b></div>
          <div class="asf-st-out" style="left:${i * STEP}px;top:${Y + 76}px" data-anim="fade" data-delay="${250 + i * 80}">${o}</div>`).join("")}
      </div>
    `,
    notes: "Six stations, each run by an agent and each leaving an artifact. Click 1: the three gates where a person decides. Click 2: a rejection sends the work back to the spec, not to a patch.",
  });
})();
