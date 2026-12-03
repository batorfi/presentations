// 01 — Title. Rulers, registration crosses, a reticle with a slow tick ring.
Deck.slide({
  id: "title",
  section: "opening",
  title: "Modern Software Engineering with Agentic Development Lifecycle Management",
  navTitle: "Title",
  titlebar: false,
  className: "aw-title",
  html: `
    <svg class="s-svg vn aw-frame" viewBox="0 0 1920 1080" aria-hidden="true">
      ${Vernier.ruler({ x: 60, y: 60, len: 1800, step: 20, mid: 5, major: 10, h: 7 })}
      ${Vernier.ruler({ x: 60, y: 60, len: 960, step: 20, mid: 5, major: 10, h: 7, dir: "v" })}
      ${Vernier.cross({ x: 96, y: 1024, s: 14 })}${Vernier.cross({ x: 1824, y: 1024, s: 14 })}
      <g transform="translate(1520 560)">
        <circle class="vn-rule" r="300"/>
        <circle class="vn-rule vn-dot" r="220"/>
        ${Vernier.tickRing({ cx: 0, cy: 0, r: 300, count: 120, major: 10, len: 9, majorLen: 22, spin: "slow" })}
        ${Vernier.reticle({ cx: 0, cy: 0, r: 130, spin: true, arc: 110 })}
      </g>
    </svg>
    <div class="aw-title-body">
      <div class="vn-meta" data-anim="fade"><b>[00]</b><span>One-day hands-on workshop</span><span>Intent → merge request</span></div>
      <h1 class="aw-title-h" data-anim="up" data-delay="120">Modern Software Engineering with Agentic Development Lifecycle Management</h1>
      <p class="s-lead" data-anim="up" data-delay="260">Build, run and own a spec-driven agentic pipeline on a real codebase.</p>
      <div class="vn-meta" data-anim="fade" data-delay="420"><span style="color:var(--deck-text)">Zsolt Bátorfi</span><span>Senior AI Architect</span><span>09:00–17:00</span></div>
    </div>
  `,
  notes: "Welcome. One day, three modules, one feature from intent to merge request.",
});
