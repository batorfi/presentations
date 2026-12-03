// 02 — The question. Four problems, one per click; closing line on an amber rule.
Deck.slide({
  id: "question",
  section: "why",
  title: "AI can now write most of a feature. Who owns it?",
  navTitle: "Who owns it?",
  html: `
    ${AW.meta(1, "Why", "The question")}
    <p class="s-lead" data-anim="up">Coding agents draft specifications, write code across many files, run tests and open pull requests — usually one person, one agent, one chat window at a time.</p>
    <div class="aw-cols is-4">
      ${[
        ["Trust", "A model that writes code and then judges it is grading its own homework."],
        ["Control", "Agents that run for hours make thousands of small decisions nobody shaped."],
        ["Ownership", "Code and intent flow to servers you do not control."],
        ["Collaboration", "When everyone drives their own agent, nobody sees who builds what, or how a change came to be."],
      ].map(([h, p], i) => `<div class="aw-col" data-anim="up" data-delay="${400 + i * 350}"><span class="vn-index">0${i + 1}</span><h3 class="s-h3">${h}</h3><p class="s-body s-muted">${p}</p></div>`).join("")}
    </div>
    <p class="aw-remember" data-anim="up" data-delay="1900">Vibe coding does not scale into an engineering organisation. <span class="aw-acc">An engineered process does.</span></p>
  `,
  notes: "Ask the room: who already uses a coding agent daily? Then walk the four problems, one per click.",
});
