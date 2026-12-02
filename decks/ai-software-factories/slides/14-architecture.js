// Slide 10 — Reference architecture of an agent platform: six layers, their components, a cross-cutting governance column,
// then the connections. Built step by step:
//   0  the layer frame (names only)
//   1–6  components, one layer per click, top to bottom
//   7  governance & observability column (taps into every layer)
//   8  the request path: client → gateway → orchestrator → planner → agent → tools, with a packet travelling it
//   9  context and model calls, the human gate, and the trace taps
(() => {
  const X0 = 250, BW = 1150, GX = 1440, GW = 240, BH = 104, GAP = 14, Y0 = 8;
  const N = 4, CG = 24, CW = (BW - (N - 1) * CG) / N, CH = 64;
  const LAYERS = [
    ["L1", "Interface", ["IDE agent", "Chat", "CI trigger", "API"]],
    ["L2", "Orchestration", ["Gateway", "Orchestrator", "Planner", "Human gate"]],
    ["L3", "Agents", ["Spec writer", "Architect", "Implementer", "Reviewer"]],
    ["L4", "Tools · MCP", ["Repo", "Tickets", "Search", "Sandbox shell"]],
    ["L5", "Context & memory", ["Context service", "Vector index", "Session memory", "Long-term memory"]],
    ["L6", "Platform", ["Model gateway", "Models", "Runtime", "Identity & secrets"]],
  ];
  const SUB = [
    ["IDE · CLI", "web · Teams", "pipeline event", "REST · MCP"],
    ["auth · routing", "state machine", "task graph", "approve · reject"],
    ["sub-agent", "sub-agent", "sub-agent", "sub-agent"],
    ["git · MR", "issues", "code · docs", "build · test"],
    ["retrieve · cite", "embed · lexical", "this run", "decisions · facts"],
    ["route · budget", "frontier · local", "containers", "OIDC · vault"],
  ];
  const GOV = ["Policy & guardrails", "Evals", "Tracing", "Cost & quotas", "Audit log"];
  const ly = (l) => Y0 + l * (BH + GAP);                     // band top
  const cx = (i) => X0 + i * (CW + CG) + CW / 2;              // component centre x
  const cy = (l) => ly(l) + BH / 2;                           // component centre y
  const top = (l) => cy(l) - CH / 2, bot = (l) => cy(l) + CH / 2, lft = (i) => cx(i) - CW / 2, rgt = (i) => cx(i) + CW / 2;
  const H = ly(6) - GAP;

  const box = (l, i) => {
    const gate = l === 1 && i === 3;
    const shape = gate
      ? `<path class="vn-acc" style="fill:var(--deck-bg)" d="M${lft(i) + 12} ${cy(l)}L${lft(i) + 34} ${top(l) + 10}L${lft(i) + 56} ${cy(l)}L${lft(i) + 34} ${bot(l) - 10}Z"/>`
      : "";
    return `<g>
      <rect class="${l === 2 ? "vn-ink" : "vn-hair"}" style="fill:var(--deck-bg)" x="${lft(i)}" y="${top(l)}" width="${CW}" height="${CH}"/>
      ${shape}
      <text x="${lft(i) + (gate ? 68 : 18)}" y="${cy(l) - 3}" font-size="23" font-weight="600">${LAYERS[l][2][i]}</text>
      <text class="vn-t-mono" x="${lft(i) + (gate ? 68 : 18)}" y="${cy(l) + 22}" font-size="15">${SUB[l][i].toUpperCase()}</text></g>`;
  };

  // Orthogonal connector helpers (vertical first, then horizontal, then vertical).
  const down = (l1, i1, l2, i2) => {
    const x1 = cx(i1), y1 = bot(l1), x2 = cx(i2), y2 = top(l2), ym = y2 - GAP / 2 - (BH - CH) / 2 + 6;
    return x1 === x2 ? `M${x1} ${y1}V${y2}` : `M${x1} ${y1}V${ym}H${x2}V${y2}`;
  };
  const side = (l, i1, i2) => `M${rgt(i1)} ${cy(l)}H${lft(i2)}`;

  const request = [down(0, 0, 1, 0), side(1, 0, 1), side(1, 1, 2), down(1, 2, 2, 2), down(2, 2, 3, 0), down(2, 2, 3, 3)];
  const packetPath = `M${cx(0)} ${bot(0)}V${cy(1)}H${cx(2)}V${cy(2)}`;  // client → gateway → planner → implementer
  const ctx = [
    `M${lft(2) + 24} ${bot(2)}V${bot(2) + 8}H${lft(2) - 8}V${top(4) - 14}H${cx(0)}V${top(4)}`,   // agent → context service (through the column gap)
    side(4, 0, 1),                                                                              // context service → vector index
    `M${lft(2) + 44} ${bot(2)}V${bot(2) + 16}H${lft(2) - 16}V${top(5) - 14}H${cx(0) - 40}V${top(5)}`, // agent → model gateway
  ];

  Deck.slide({
    id: "architecture",
    section: "anatomy",
    title: "An agent platform, layer by layer",
    navTitle: "Platform architecture",
    className: "asf-arch-slide",
    html: `
      ${ASF.meta("08", "Anatomy", "Reference architecture")}
      <h2 class="s-title asf-arch-title" data-anim="up">An agent platform, layer by layer</h2>
      <svg class="s-svg vn asf-arch" viewBox="0 0 1680 724" aria-label="Six-layer agent platform architecture with a governance column; components and connections appear step by step">
        <!-- frame: layer bands and names -->
        ${LAYERS.map(([k, n], l) => `<g>
          <path class="vn-rule" d="M0 ${ly(l)}H${X0 + BW}"/>
          <text class="vn-t-mono vn-t-acc" x="0" y="${ly(l) + 34}" font-size="16">${k}</text>
          <text x="0" y="${ly(l) + 64}" font-size="23" font-weight="700">${n}</text></g>`).join("")}
        <path class="vn-rule" d="M0 ${H}H${X0 + BW}"/>
        ${Vernier.ruler({ x: X0 - 12, y: Y0, len: H - Y0, step: 12, mid: 5, major: 10, h: 5, dir: "v", baseline: false })}

        <!-- 1–6: components, one layer per click -->
        ${LAYERS.map((_, l) => `<g data-step="${l + 1}" data-anim="fade">${[0, 1, 2, 3].map((i) => box(l, i)).join("")}</g>`).join("")}

        <!-- 7: governance column, tapping every layer -->
        <g data-step="7" data-anim="fade">
          <rect class="vn-ink" style="fill:var(--deck-raised)" x="${GX}" y="${Y0}" width="${GW}" height="${H - Y0}"/>
          <text class="vn-t-mono vn-t-acc" x="${GX + 20}" y="${Y0 + 34}" font-size="16">CROSS-CUTTING</text>
          <text x="${GX + 20}" y="${Y0 + 66}" font-size="24" font-weight="700">Governance &amp;</text>
          <text x="${GX + 20}" y="${Y0 + 94}" font-size="24" font-weight="700">observability</text>
          ${GOV.map((g, k) => `<path class="vn-rule" d="M${GX + 20} ${Y0 + 150 + k * 108}H${GX + GW - 20}"/>
            <text x="${GX + 20}" y="${Y0 + 186 + k * 108}" font-size="21">${g.replace("&", "&amp;")}</text>`).join("")}
          ${LAYERS.map((_, l) => `<path class="vn-mute vn-dot" d="M${X0 + BW} ${cy(l)}H${GX}"/><circle class="vn-f-mute" cx="${GX}" cy="${cy(l)}" r="4"/>`).join("")}
        </g>

        <!-- 8: the request path -->
        <g data-step="8" data-anim="fade">
          ${request.map((d) => `<path class="vn-acc vn-march" d="${d}"/>`).join("")}
          <path class="vn-f-acc" d="M${lft(1)} ${cy(1)}l-12 -6v12zM${lft(2)} ${cy(1)}l-12 -6v12z"/>
          ${Vernier.packet({ path: packetPath, dur: 4, r: 8 })}
          <text class="vn-t-mono vn-t-acc" x="${cx(0) + 14}" y="${bot(0) + 22}" font-size="15">REQUEST</text>
        </g>

        <!-- 9: context, models, the gate, and the trace -->
        <g data-step="9" data-anim="fade">
          ${ctx.map((d) => `<path class="vn-ink vn-dash" d="${d}"/>`).join("")}
                    <path class="vn-acc vn-dash" d="M${rgt(2)} ${cy(1) + 4}H${lft(3) + 12}"/>
          ${Vernier.gate({ cx: lft(3) + 34, cy: cy(1), s: 22, blink: true })}
          <text class="vn-t-mono" x="${cx(0) + 12}" y="${top(4) - 22}" font-size="15">RETRIEVE · CITE</text>
          <text class="vn-t-mono" x="${cx(0) - 28}" y="${top(5) - 22}" font-size="15">MODEL CALLS</text>
          ${LAYERS.map((_, l) => `<circle class="vn-f-acc" cx="${GX}" cy="${cy(l)}" r="5"/>`).join("")}
                    <text class="vn-t-mono vn-t-acc" x="${GX + 20}" y="${Y0 + 126}" font-size="14">EVERY CALL TRACED</text>
        </g>
      </svg>
    `,
    notes: "Build it layer by layer. 1 Interface: where work enters (IDE, chat, CI, API). 2 Orchestration: gateway, orchestrator, planner and the human gate. 3 Agents: specialised sub-agents. 4 Tools, all behind MCP. 5 Context and memory: one context service, an index, session and long-term memory. 6 Platform: model gateway, models, runtime, identity. 7 Governance cuts across every layer: policy, evals, tracing, cost, audit. 8 The request path, top to bottom. 9 The side calls: context retrieval, model calls through one gateway, the human gate, and every call traced.",
  });
})();
