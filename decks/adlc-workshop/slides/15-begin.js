// 15 — Let's begin: hand over to Module 1.
Deck.slide({
  id: "begin",
  section: "begin",
  title: "Let's begin",
  titlebar: false,
  className: "aw-begin",
  html: `
    <svg class="s-svg vn aw-frame" viewBox="0 0 1920 1080" aria-hidden="true">
      ${Vernier.cross({ x: 96, y: 96, s: 14 })}${Vernier.cross({ x: 1824, y: 96, s: 14 })}
      <g transform="translate(120 900)">${AW.dayRuler({ w: 1680, y: 40, at: 9.25, label: "MODULE 1 · 09:15" })}</g>
    </svg>
    <div class="aw-begin-body">
      <div class="aw-begin-no" data-anim="up">01</div>
      <div class="aw-begin-main">
        <div class="vn-meta" data-anim="fade"><b>MODULE 1</b><span>09:15</span></div>
        <h2 class="s-title" data-anim="up" data-delay="150">Foundations</h2>
        <p class="s-lead" data-anim="up" data-delay="300">Why agentic engineering needs a lifecycle — and what it takes to build your own.</p>
      </div>
    </div>
  `,
  notes: "Transition into Module 1 content.",
});
