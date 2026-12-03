// 06 — The cost of waiting compounds. Qualitative sketch, no numbers.
Deck.slide({
  id: "waiting",
  section: "why",
  title: "The cost of waiting compounds",
  html: `
    ${AW.meta(5, "Why", "Timing")}
    <div class="aw-split">
      <div>
        <p class="s-lead" data-anim="up" style="margin-bottom:34px">Every month without a shared approach:</p>
        <ul class="aw-ticks">
          <li data-anim="up" data-delay="550">individual habits harden</li>
          <li data-anim="up" data-delay="900">unmanaged tools spread</li>
          <li data-anim="up" data-delay="1250">the knowledge your agents need stays locked in people's heads</li>
        </ul>
        <p class="s-body" data-anim="up" data-delay="1600" style="margin-top:44px;padding-top:24px;border-top:1.5px solid var(--deck-accent)">Starting is not a big-bang programme: <b>one pipeline, one codebase, one feature at a time</b> — exactly what we do today.</p>
      </div>
      <div class="aw-fig" data-anim="fade" data-delay="200">
        <svg class="s-svg vn" viewBox="0 0 857 620" aria-hidden="true">
          <path class="vn-ink" d="M60 40V560H830" style="stroke-width:2"/>
          ${Vernier.ruler({ x: 60, y: 560, len: 770, step: 22, mid: 5, major: 10, h: 6 })}
          <path class="vn-acc" d="M60 470C260 430 460 300 820 110" style="stroke-width:4"/>
          <path class="vn-mute" d="M60 470C300 460 520 470 820 500" style="stroke-width:3;stroke-dasharray:10 8"/>
          <path class="vn-rule" d="M820 120V490" style="stroke-dasharray:4 6"/>
          <text class="vn-t-mono vn-t-acc" x="810" y="90" text-anchor="end" font-size="20">SHARED APPROACH</text>
          <text class="vn-t-mono" x="810" y="540" text-anchor="end" font-size="20">AD-HOC USE</text>
          <text class="vn-t-mono" x="830" y="600" text-anchor="end" font-size="18">TIME →</text>
          <text class="vn-t-mono" x="40" y="40" text-anchor="end" font-size="18" transform="rotate(-90 40 40)" style="display:none"></text>
        </svg>
      </div>
    </div>
  `,
  notes: "No figures here on purpose — the sketch shows direction, not a measurement.",
});
