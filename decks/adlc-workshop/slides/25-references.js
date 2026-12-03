// References — sources for the evidence slides.
Deck.slide({
  id: "references",
  section: "facilitator",
  title: "References",
  html: `
    ${AW.meta("R", "References", "Public sources")}
    <ol class="aw-refs">
      ${[
        ["DORA / Google Cloud — State of AI-assisted Software Development (2025)", "https://dora.dev/dora-report-2025/"],
        ["DORA / Google Cloud — Accelerate State of DevOps (2024)", "https://dora.dev/research/2024/dora-report/"],
        ["Stack Overflow — 2025 Developer Survey results", "https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here/"],
        ["Stack Overflow — 2026 Developer Survey results", "https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/"],
        ["METR — Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity", "https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/"],
        ["GitClear — The Maintainability Gap: AI Code Quality in 2026", "https://gitclear.com/the_ai_code_quality_maintainability_gap"],
        ["Veracode — 2025 GenAI Code Security Report", "https://www.veracode.com/blog/genai-code-security-report/"],
        ["Gartner — Top Strategic Trends in Software Engineering for 2025 and Beyond", "https://www.gartner.com/en/newsroom/press-releases/2025-07-01-gartner-identifies-the-top-strategic-trends-in-software-engineering-for-2025-and-beyond"],
        ["TechTarget — Google DORA: Software delivery caught up to AI coding tools", "https://www.techtarget.com/searchsoftwarequality/news/366631712/Google-DORA-Software-delivery-caught-up-to-AI-coding-tools"],
        ["The New Stack — AI coding spend bought 25% more output; duplication rose 81%", "https://thenewstack.io/ai-coding-duplication-rose/"],
      ].map(([t, u], i) => `<li data-anim="fade" data-delay="${100 + i * 60}"><span class="vn-index">${String(i + 1).padStart(2, "0")}</span><span><b>${t}</b><br><a href="${u}" target="_blank" rel="noopener">${u.replace(/^https:\/\//, "")}</a></span></li>`).join("")}
    </ol>
  `,
  notes: "All figures on the evidence slides come from these public sources; accessed December 2026.",
});
