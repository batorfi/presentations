// 04 — Statement. Typewriter thesis on a ruled frame.
Deck.slide({
  id: "statement",
  section: "why",
  title: "Code has become cheap",
  titlebar: false,
  className: "aw-st",
  html: `
    <svg class="s-svg vn aw-frame" viewBox="0 0 1920 1080" aria-hidden="true">
      ${Vernier.regMarks({ x: 96, y: 150, w: 1728, h: 780, s: 36 })}
      ${Vernier.ruler({ x: 120, y: 1000, len: 1680, step: 24, mid: 5, major: 10, h: 6 })}
    </svg>
    ${AW.meta(3, "Why", "Thesis")}
    <div class="s-typewriter" data-size="xl" data-cps="22" data-width="88%" data-style="bar" style="margin-top:40px">
      <p>Code has become cheap. **Judgement, context and control have not.**</p>
    </div>
    <p class="s-lead aw-st-sub" data-anim="up" data-delay="2600">The teams that win the next few years are not the ones with the most AI licences, but the ones that own the process that turns intent into trustworthy software.</p>
  `,
  notes: "Pause after the statement. This is the thesis of the day.",
});
