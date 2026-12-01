// Slide 9 — Context service: sources feed one service; agents query it through MCP.
(() => {
  const SRC = [["Docs", "PDF · HTML"], ["Code", "GIT"], ["Tickets", "ISSUES"], ["Wiki", "PAGES"], ["Data", "SQL"]];
  const CON = [["IDE agents", "SEARCH · GET"], ["Factory pipeline", "SPEC · PLAN"], ["Chat assistants", "ASK"], ["Reviewers", "NEIGHBOURS"]];
  const st = [["Ingest", "PARSE"], ["Chunk", "SPLIT"], ["Index", "EMBED · LEX"], ["Retrieve", "RANK"]];
  Deck.slide({
    id: "context",
    section: "anatomy",
    title: "The context service",
    html: `
      ${ASF.meta("07", "Anatomy", "Context")}
      <h2 class="s-title" data-anim="up">Agents ask one service, not ten systems</h2>
      <div class="asf-ctx">
        <svg class="s-svg vn asf-abs" viewBox="0 0 1680 640" aria-hidden="true">
          ${SRC.map((_, i) => `<path class="vn-mute" d="M300 ${50 + i * 124}C400 ${50 + i * 124} 400 300 500 300"/>`).join("")}
          ${CON.map((_, i) => `<path class="vn-acc vn-march" d="M1180 300C1280 300 1280 ${70 + i * 150} 1380 ${70 + i * 150}" style="stroke-width:2"/>`).join("")}
          <rect class="vn-ink" x="500" y="40" width="680" height="540" style="fill:var(--deck-bg)"/>
          <path class="vn-rule" d="M560 300H1120M500 410H1180"/>
          ${st.map(([t, s], i) => `<circle class="vn-ink" cx="${560 + i * 186.7}" cy="300" r="9" style="fill:var(--deck-bg)"/>
            <text x="${560 + i * 186.7}" y="268" text-anchor="middle" font-size="24" font-weight="700">${t}</text>
            <text class="vn-t-mono" x="${560 + i * 186.7}" y="340" text-anchor="middle" font-size="16">${s}</text>`).join("")}
          <g class="vn-scan-x" style="--vn-scan:560px;--vn-scan-ms:4s"><path class="vn-acc" d="M560 278V322" style="stroke-width:3"/></g>
          <text class="vn-t-mono vn-t-acc" x="530" y="86" font-size="16">CONTEXT SERVICE</text>
          <text x="530" y="128" font-size="32" font-weight="700">Index once, serve everywhere</text>
          ${[["ACCESS", "Per-user rights on every call"], ["CITATIONS", "Every answer points to its source"], ["FRESHNESS", "Re-index on change"]].map(([k, v], i) => `
            <text class="vn-t-mono" x="${530 + i * 216}" y="452" font-size="15">${k}</text>
            <foreignObject x="${530 + i * 216}" y="464" width="200" height="90"><div class="asf-fo">${v}</div></foreignObject>`).join("")}
          ${Vernier.dimension({ x1: 500, x2: 1180, y: 620, ext: 10, label: "MCP · ONE INTERFACE" })}
        </svg>
        ${SRC.map(([t, k], i) => `<div class="asf-box" style="left:0;top:${22 + i * 124}px;width:300px" data-anim="left" data-delay="${100 + i * 60}"><b>${t}</b><span class="vn-index">${k}</span></div>`).join("")}
        ${CON.map(([t, k], i) => `<div class="asf-box is-strong" style="left:1380px;top:${30 + i * 150}px;width:300px" data-step="1" data-anim="right"><b>${t}</b><span class="vn-index">${k}</span></div>`).join("")}
      </div>
    `,
    notes: "Sources on the left feed one service: ingest, chunk, index, retrieve. Click: the consumers on the right all use the same MCP interface. Three promises: access, citations, freshness.",
  });
})();
