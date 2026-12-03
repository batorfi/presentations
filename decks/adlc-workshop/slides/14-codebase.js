// 10 — Your choice of codebase: A or B.
Deck.slide({
  id: "codebase",
  section: "day",
  title: "Your choice of codebase",
  html: `
    ${AW.meta(9, "The day", "Codebase")}
    <div class="aw-ab">
      <section data-anim="up">
        <span class="aw-ab-letter">A</span>
        <span class="vn-index">OPTION A</span>
        <h3 class="s-h3">Public demo codebase</h3>
        <p class="s-body s-muted">Prepared with a ready feature roadmap — and yours to keep working on afterwards.</p>
      </section>
      <section data-anim="up" data-delay="200">
        <span class="aw-ab-letter">B</span>
        <span class="vn-index">OPTION B</span>
        <h3 class="s-h3">Bring your own codebase</h3>
        <p class="s-body s-muted">Pick a real backlog item. Leave with context, a constitution and a specification you can use the next morning.</p>
      </section>
    </div>
    <p class="aw-note" data-anim="fade" data-delay="400">CHOOSE PER TEAM · YOUR CODE STAYS WITH YOUR TEAM</p>
  `,
  notes: "Confirm which teams brought their own code and that their setup works.",
});
