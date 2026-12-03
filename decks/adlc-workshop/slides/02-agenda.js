// 13 — Agenda: the day as one band on a 09:00–17:00 ruler (to scale, breaks hatched), with the timetable below.
(() => {
  const W = 1680, x = (h) => ((h - 9) / 8) * W;
  const t = (s) => { const [a, b] = s.split(":").map(Number); return a + b / 60; };
  const rows = [
    ["09:00", "09:15", "Opening", ""],
    ["09:15", "10:30", "Foundations (I)", "1"],
    ["10:30", "10:45", "Coffee break", "brk"],
    ["10:45", "11:45", "Foundations (II)", "1"],
    ["11:45", "12:30", "Building your context (I)", "2"],
    ["12:30", "13:15", "Lunch", "brk"],
    ["13:15", "14:15", "Building your context (II)", "2"],
    ["14:15", "15:15", "Practical SDD (I)", "3"],
    ["15:15", "15:30", "Coffee break", "brk"],
    ["15:30", "16:30", "Practical SDD (II)", "3"],
    ["16:30", "17:00", "Recap, Q&A, close", ""],
  ];
  const band = rows.map(([a, b, , m], i) => {
    const x1 = x(t(a)), w = x(t(b)) - x1, brk = m === "brk";
    const style = brk ? `fill="url(#aw-hatch)" class="vn-rule"` : m ? `class="vn-ink" style="fill:var(--deck-text)"` : `class="vn-ink" style="fill:var(--deck-raised)"`;
    const lbl = m && !brk && w > 60 ? `<text x="${x1 + 12}" y="62" font-size="20" style="fill:var(--deck-bg);font-family:var(--deck-font-mono)">M${m}</text>` : "";
    return `<g data-anim="fade" data-delay="${80 + i * 60}"><rect ${style} x="${x1 + 1}" y="30" width="${w - 2}" height="50"/>${lbl}</g>`;
  }).join("");
  const list = rows.map(([a, b, name, m], i) => {
    const brk = m === "brk";
    return `<div class="aw-ag-row${brk ? " is-brk" : ""}" data-anim="up" data-delay="${200 + i * 50}"><span class="vn-index">${a}–${b}</span><span>${name}</span><span class="vn-index aw-acc">${m && !brk ? "MODULE " + m : ""}</span></div>`;
  }).join("");
  Deck.slide({
    id: "agenda",
    section: "opening",
    title: "Agenda",
    html: `
      ${AW.meta(1, "Opening", "Agenda · 09:00–17:00")}
      <svg class="s-svg vn" viewBox="0 0 1680 140" style="width:1680px;height:140px" aria-label="The day from 09:00 to 17:00">
        <defs><pattern id="aw-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V10" style="stroke:var(--deck-border-strong);stroke-width:2"/></pattern></defs>
        ${band}
        <g transform="translate(0 70)">${AW.dayRuler({ y: 30, at: 9, label: "" })}</g>
      </svg>
      <div class="aw-ag">${list}</div>
    `,
    notes: "Mention breaks and lunch times explicitly.",
  });
})();
