// 07 — Why adoption programs depend on it. Three rows converge into one box.
Deck.slide({
  id: "adoption",
  section: "why",
  title: "Why adoption programs depend on it",
  navTitle: "Adoption programs",
  html: `
    ${AW.meta(6, "Why", "Adoption")}
    <p class="s-lead" data-anim="up">Licences are the easy part. Three things decide whether adoption turns into reliable delivery.</p>
    <div class="aw-conv">
      <div class="aw-rows">
        ${[
          ["A defined lifecycle, not a collection of prompts", "The ADLC: roadmap → specification → plan → implementation → review → verification → merge."],
          ["Context as an engineering asset", "Knowledge graphs, LLM wikis and knowledge vaults — especially in brownfield systems."],
          ["Specifications as the source of truth", "Traceable, reviewable, repeatable agent output."],
        ].map(([h, p], i) => `<div data-anim="up" data-delay="${150 + i * 150}"><span class="vn-index">0${i + 1}</span><div><b>${h}</b><p class="s-body s-muted">${p}</p></div></div>`).join("")}
      </div>
      <svg class="s-svg vn" viewBox="0 0 220 560" preserveAspectRatio="none" aria-hidden="true" data-anim="fade" data-delay="500">
        <path class="vn-rule" d="M0 93C120 93 100 280 220 280M0 280H220M0 467C120 467 100 280 220 280" style="stroke-width:2"/>
        <circle class="vn-f-acc" cx="218" cy="280" r="7"/>
      </svg>
      <div class="aw-box" data-anim="zoom" data-delay="900">
        <span class="vn-index aw-acc">RESULT</span>
        <b>AI software factory</b>
        <p class="s-body">A pipeline your teams own, run on models you choose, with accountability that stays with people.</p>
      </div>
    </div>
  `,
  notes: "Programs that skip these get faster typing and the same delivery problems.",
});
