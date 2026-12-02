// Slide 4 — From assistant to factory: the same work, drawn twice. Right panel appears on step 1.
Deck.slide({
  id: "assistant-to-factory",
  section: "why",
  title: "From an assistant to a factory",
  navTitle: "Assistant → factory",
  html: `
    ${ASF.meta("03", "Why factories", "The shift")}
    <h2 class="s-title" data-anim="up">From an assistant to a factory</h2>
    <div class="asf-ba">
      <section class="asf-ba-side" data-anim="up" data-delay="150">
        <span class="vn-index">BEFORE · ASSISTANT</span>
        <h3 class="s-h3">One person, one chat, one change</h3>
        <svg class="s-svg vn" viewBox="0 0 700 260" aria-hidden="true">
          <circle class="vn-ink" cx="90" cy="130" r="44"/><text x="90" y="138" text-anchor="middle" font-size="22">Dev</text>
          <rect class="vn-ink" x="280" y="86" width="150" height="88"/><text x="355" y="138" text-anchor="middle" font-size="22">Chat</text>
          <rect class="vn-mute" x="540" y="86" width="130" height="88"/><text class="vn-t-mute" x="605" y="138" text-anchor="middle" font-size="22">Code</text>
          <path class="vn-mute" d="M140 118H276M276 142H140"/><path class="vn-mute" d="M434 130H536"/>
          <text class="vn-t-mono" x="208" y="104" text-anchor="middle" font-size="16">ASK</text><text class="vn-t-mono" x="208" y="172" text-anchor="middle" font-size="16">ANSWER</text>
        </svg>
        <p class="s-body s-muted">Fast for the person in the chair. Nothing is repeatable, reviewable or shared.</p>
      </section>
      <section class="asf-ba-side is-new" data-step="1" data-anim="up">
        <span class="vn-index asf-acc">AFTER · FACTORY</span>
        <h3 class="s-h3">Intent in, reviewed change out</h3>
        <svg class="s-svg vn" viewBox="0 0 700 260" aria-hidden="true">
          <path class="vn-rule" d="M20 130H680"/><path class="vn-acc vn-march" d="M20 130H680"/>
          ${[0, 1, 2, 3].map((i) => `<rect class="vn-ink vn-f-bg" style="fill:var(--deck-bg)" x="${30 + i * 170}" y="92" width="110" height="76"/><text x="${85 + i * 170}" y="138" text-anchor="middle" font-size="20">${["Spec", "Plan", "Build", "Verify"][i]}</text>`).join("")}
          ${Vernier.gate({ cx: 170, cy: 130, s: 18 })}${Vernier.gate({ cx: 340, cy: 130, s: 18 })}${Vernier.gate({ cx: 680, cy: 130, s: 18 })}
          ${Vernier.packet({ path: "M20 130H680", dur: 5 })}
          <text class="vn-t-mono vn-t-acc" x="425" y="214" text-anchor="middle" font-size="16">AGENTS AT EVERY STATION · PEOPLE AT THE GATES</text>
        </svg>
        <p class="s-body s-muted">Every step leaves an artifact. Every change passes the same gates.</p>
      </section>
    </div>
  `,
  notes: "Left: the assistant model. Right (click): the factory model. Same agents, different system around them.",
});
