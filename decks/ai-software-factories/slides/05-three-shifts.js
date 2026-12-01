// Slide 5 — Three shifts, one per click.
(() => {
  const S = [
    ["From prompts", "to specs", "The written spec, not the chat history, is the source of truth. Agents read it; people review it."],
    ["From sessions", "to pipelines", "Work moves through fixed stations with named inputs and outputs, so it can be repeated and audited."],
    ["From reviewing everything", "to deciding at gates", "People stop proofreading every line and decide where it matters: the problem, the design, the result."],
  ];
  Deck.slide({
    id: "three-shifts",
    section: "why",
    title: "Three shifts",
    html: `
      ${ASF.meta("04", "Why factories", "Three shifts")}
      <h2 class="s-title" data-anim="up">Three shifts make it a factory</h2>
      <div class="asf-shifts">
        ${S.map(([a, b, t], i) => `<section class="asf-shift" data-step="${i + 1}" data-anim="up">
          <span class="vn-index asf-acc">${String(i + 1).padStart(2, "0")}</span>
          <p class="asf-shift-from">${a}</p>
          <svg class="s-svg vn" viewBox="0 0 120 24" style="width:120px;height:24px" aria-hidden="true"><path class="vn-acc" d="M0 12H112"/><path class="vn-f-acc" d="M120 12l-14 -7v14z"/></svg>
          <h3 class="s-h3">${b}</h3>
          <p class="s-small s-muted">${t}</p></section>`).join("")}
      </div>
    `,
    notes: "One click per shift. The third is the cultural one.",
  });
})();
