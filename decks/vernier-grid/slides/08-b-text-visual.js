// 08 — Layout B · Text + visual 4 | 8: argument on columns 1–4, a Tufte line chart on 5–12, rows 3–6. Illustrative data.
(() => {
  const W = 1108, H = 540, X = (i) => 12 + i * 80, Y = (v) => 500 - (v - 60) * 4.4;
  const a = [150, 152, 148, 151, 155, 150, 120, 96, 84, 79, 76, 75], b = [100, 102, 99, 104, 101, 103, 100, 102, 99, 101, 100, 102];
  const d = (v) => "M" + v.map((y, i) => `${X(i)} ${Y(y).toFixed(1)}`).join(" L");
  Deck.slide({
    id: "b-text-visual", section: "layouts", title: "B · Text + visual", className: "vg",
    html: `<div class="vn-grid">
      ${VG.head("B", ["Layouts", "Text + visual", "Illustrative data"], "The cache halved the tail")}
      <div class="vn-c1 vn-w4 vn-r3 vn-h4" style="display:flex;flex-direction:column;justify-content:space-between" data-anim="up" data-delay="200">
        <p class="s-body">Axes stop where the data stops. Labels sit on the lines. One annotation explains the one event that matters.</p>
        <span class="vn-index">Source: [data source]</span>
      </div>
      <div class="vn-c5 vn-w8 vn-r3 vn-h4" data-anim="fade" data-delay="300">
        <svg class="s-svg vn vg-fill" viewBox="0 0 ${W} ${H}" aria-label="Line chart: p95 latency of search falls from 150 to 75 ms after week 7; ingest stays near 100 ms">
          <path class="vn-mute" d="M0 ${Y(155)}V${Y(70)}H${X(11)}"/>
          ${[75, 100, 150].map((v) => `<text class="vn-t-mono" x="-12" y="${Y(v) + 6}" text-anchor="end" font-size="18">${v}</text>`).join("")}
          <path class="vn-rule vn-dash" d="M${X(6)} 0V${Y(70)}"/>
          <path class="vn-mute" d="${d(b)}" style="stroke-width:2"/>
          <path class="vn-acc vn-draw" style="--vn-len:1400;stroke-width:4" d="${d(a)}"/>
          <text x="${X(11) + 14}" y="${Y(75) + 8}" font-size="26" font-weight="700" style="fill:var(--deck-accent)">Search 75</text>
          <text class="vn-t-mute" x="${X(11) + 14}" y="${Y(102) + 8}" font-size="24">Ingest 102</text>
          <text x="${X(6) + 14}" y="36" font-size="26" font-weight="700">Week 7: cache enabled</text>
          <text class="vn-t-mute" x="${X(6) + 14}" y="72" font-size="22">p95 halves within two weeks</text>
        </svg></div>
      ${VG.tag("Layout <b>B</b> · 4 | 8", "vn-c1 vn-w4")}
    </div>`,
    notes: "The default explainer. Text never wider than 4 columns here; the chart gets 8 × 4 fields.",
  });
})();
