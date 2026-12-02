// Slide 8 — Anatomy of an agent: a model in a think-act-observe loop, with instructions, tools, memory and context around it.
Deck.slide({
  id: "agent",
  section: "anatomy",
  title: "Anatomy of an agent",
  html: `
    ${ASF.meta("06", "Anatomy", "Agents")}
    <div class="asf-agent">
      <div class="asf-agent-text">
        <h2 class="s-title" data-anim="up">An agent is a model in a loop</h2>
        <p class="s-lead" data-anim="up" data-delay="120">It reads its context, picks a tool, observes the result and goes again, until the task is done or a gate stops it.</p>
        <ol class="asf-steps" data-focus="reveal" data-focus-release>
          <li><span class="vn-index">01</span><b>Think</b><span class="s-muted">plan the next step</span></li>
          <li><span class="vn-index">02</span><b>Act</b><span class="s-muted">call a tool</span></li>
          <li><span class="vn-index">03</span><b>Observe</b><span class="s-muted">read the result</span></li>
        </ol>
      </div>
      <div class="asf-agent-fig" data-anim="fade" data-delay="200">
        <svg class="s-svg vn" viewBox="0 0 760 700" aria-hidden="true">
          <path class="vn-rule" d="M380 40V660M40 350H720"/>
          <circle class="vn-rule vn-dot" cx="380" cy="350" r="250"/>
          ${Vernier.tickRing({ cx: 380, cy: 350, r: 215, count: 96, major: 8, len: 7, majorLen: 16, spin: "slow" })}
          <circle class="vn-ink" cx="380" cy="350" r="150"/>
          <path class="vn-acc" d="M380 200A150 150 0 0 1 510 425"/>
          ${Vernier.packet({ path: "M380 200A150 150 0 1 1 379.9 200", dur: 5, r: 8 })}
          <circle class="vn-ink" cx="380" cy="350" r="70" style="fill:var(--deck-bg)"/>
          <text x="380" y="360" text-anchor="middle" font-size="30" font-weight="700">Model</text>
          <text class="vn-t-mono vn-t-acc" x="520" y="196" font-size="18">THINK</text>
          <text class="vn-t-mono" x="528" y="520" font-size="18">ACT</text>
          <text class="vn-t-mono" x="160" y="520" font-size="18">OBSERVE</text>
          <text x="380" y="62" text-anchor="middle" font-size="26" font-weight="700">Instructions</text>
          <text class="vn-t-mute" x="380" y="92" text-anchor="middle" font-size="20">role · rules · skills</text>
          <text x="380" y="640" text-anchor="middle" font-size="26" font-weight="700">Memory</text>
          <text class="vn-t-mute" x="380" y="670" text-anchor="middle" font-size="20">session · long-term</text>
          <text x="740" y="340" text-anchor="end" font-size="26" font-weight="700">Tools</text>
          <text class="vn-t-mute" x="740" y="372" text-anchor="end" font-size="20">MCP · shell · APIs</text>
          <text x="20" y="340" font-size="26" font-weight="700">Context</text>
          <text class="vn-t-mute" x="20" y="372" font-size="20">spec · code · docs</text>
        </svg>
      </div>
    </div>
  `,
  notes: "Walk the loop: think, act, observe. Around it: instructions (including skills), tools (MCP servers), memory and context.",
});
