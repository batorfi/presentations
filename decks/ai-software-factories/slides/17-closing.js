// Slide 17 — Questions. A reticle locks onto the question mark.
Deck.slide({
  id: "closing",
  section: "close",
  title: "Questions",
  titlebar: false,
  className: "asf-closing",
  html: `
    <svg class="s-svg vn asf-title-frame" viewBox="0 0 1920 1080" aria-hidden="true">
      ${Vernier.regMarks({ x: 60, y: 60, w: 1800, h: 960, s: 36 })}
      <g transform="translate(1340 540)">
        ${Vernier.tickRing({ cx: 0, cy: 0, r: 300, count: 96, major: 8, len: 9, majorLen: 20, spin: "slow" })}
        <circle class="vn-rule vn-dot" r="210"/>
        <circle class="vn-acc vn-ping" r="150"/>
        <text x="0" y="70" text-anchor="middle" font-size="220" font-weight="700" style="fill:var(--vn-accent-line)">?</text>
      </g>
    </svg>
    <div class="asf-title-body">
      <div class="vn-meta" data-anim="fade"><b>[14]</b><span>Q&amp;A</span></div>
      <h1 class="s-hero" data-anim="up" data-delay="120">Questions?</h1>
      <p class="s-lead" data-anim="up" data-delay="260">Type it in the chat, or unmute and ask.</p>
      <div class="vn-meta asf-title-by" data-anim="fade" data-delay="420"><span style="color:var(--deck-text)">[Speaker name]</span><span>[email or handle]</span></div>
      <div class="s-qr" data-anim="zoom" data-delay="600" data-qr="https://batorfi.github.io/presentations/decks/ai-software-factories/" data-label="Scan for the slides" data-caption="" data-size="170" data-layout="side"></div>
    </div>
  `,
  notes: "Open the floor.",
});
