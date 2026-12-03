// 12 — What you will do and take home.
Deck.slide({
  id: "take-home",
  section: "day",
  title: "What you will do and take home",
  navTitle: "Take home",
  html: `
    ${AW.meta(11, "The day", "Definition of done")}
    <div class="aw-th">
      <ol>
        ${[
          "Build a knowledge graph, an LLM wiki and a knowledge vault for a real codebase",
          "Write a constitution and see how it frames every agent decision",
          "Take one feature from intent to a merge request through every gate",
          "Review and decide on another team's specification and plan",
          "Draft an AI factory adoption canvas",
        ].map((t, i) => `<li data-anim="up" data-delay="${150 + i * 200}"><span class="vn-index">0${i + 1}</span><span>${t}</span></li>`).join("")}
      </ol>
      <div class="aw-kit" data-anim="left" data-delay="200">
        <span class="vn-index aw-acc">TAKE-HOME KIT</span>
        <ul>
          <li>Workshop deck</li>
          <li>Golden set of ADLC agent skills</li>
          <li>Constitution template</li>
          <li>Context recipes</li>
          <li>Gate checklists</li>
          <li>Adoption canvas</li>
          <li>Curated resources</li>
        </ul>
      </div>
    </div>
  `,
  notes: "This is the definition of done for the day.",
});
