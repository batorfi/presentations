// 14 — Your facilitator.
Deck.slide({
  id: "facilitator",
  section: "facilitator",
  title: "Your facilitator",
  html: `
    ${AW.meta(13, "Facilitator", "Who leads the day")}
    <div class="aw-fac">
      <div class="aw-fac-name" data-anim="up">
        <b>Zsolt<br>Bátorfi</b>
        <span class="aw-fac-role">Senior AI Architect<br>Nokia</span>
      </div>
      <div class="aw-fac-rows">
        ${[
          ["NOW", "Leads the architecture of AI agent platforms and engineering copilots for R&amp;D and operations engineers; advises Nokia's R&amp;D software engineering teams on AI factory and ADLC adoption; architects KILN, an open-source AI software factory."],
          ["BEFORE", "25+ years in software engineering; 15+ years at Microsoft as Principal Technical Evangelist (Platinum Club, FY12); service design at Telenor; enterprise cloud and AI adoption advisor."],
          ["ALSO", "Speaker at Craft Conference and Nokia AI Forward; Prosci-certified change management practitioner."],
        ].map(([k, v], i) => `<div data-anim="up" data-delay="${150 + i * 150}"><span class="vn-index aw-acc">${k}</span><span>${v}</span></div>`).join("")}
      </div>
    </div>
  `,
  notes: "Keep it under a minute.",
});
