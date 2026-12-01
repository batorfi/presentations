// Slide 1 — Title. Rulers on the top and left edge, registration crosses, a reticle with a slow tick ring.
Deck.slide({
  id: "title",
  section: "opening",
  title: "AI Software Factories",
  navTitle: "Title",
  titlebar: false,
  className: "asf-title",
  html: `
    <svg class="s-svg vn asf-title-frame" viewBox="0 0 1920 1080" aria-hidden="true">
      ${Vernier.ruler({ x: 60, y: 60, len: 1800, step: 20, mid: 5, major: 10, h: 7 })}
      ${Vernier.ruler({ x: 60, y: 60, len: 960, step: 20, mid: 5, major: 10, h: 7, dir: "v", baseline: true })}
      ${Vernier.cross({ x: 96, y: 1024, s: 14 })}${Vernier.cross({ x: 1824, y: 1024, s: 14 })}
      <g transform="translate(1390 470)">
        <circle class="vn-rule" r="330"/>
        <circle class="vn-rule vn-dot" r="240"/>
        ${Vernier.tickRing({ cx: 0, cy: 0, r: 330, count: 120, major: 10, len: 9, majorLen: 22, spin: "slow" })}
        ${Vernier.reticle({ cx: 0, cy: 0, r: 150, spin: true, arc: 110 })}
        <g class="vn-scan-y" style="--vn-scan:360px;--vn-scan-ms:7s"><path class="vn-acc" d="M-160 -180H160" style="stroke-width:2"/></g>
        <text class="vn-t-mono" x="168" y="-14" font-size="18">x 0.000 · y 0.000</text>
      </g>
    </svg>
    <div class="asf-title-body">
      <div class="vn-meta" data-anim="fade"><b>[00]</b><span>Technical communications</span><span>Demo deck · Vernier theme</span></div>
      <h1 class="s-hero" data-anim="up" data-delay="120">AI Software<br>Factories</h1>
      <p class="s-lead" data-anim="up" data-delay="260">From one assistant to a production line of agents, with people at the gates.</p>
      <div class="vn-meta asf-title-by" data-anim="fade" data-delay="420"><span style="color:var(--deck-text)">[Speaker name]</span><span>[Event]</span><span>[YYYY-MM-DD]</span></div>
    </div>
  `,
  notes: "Welcome. Today: what an AI software factory is, what it is made of, how it runs end to end, and what to measure. All numbers in this deck are illustrative.",
});
