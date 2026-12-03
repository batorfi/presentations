// 11 — Layout E · Three cards 4 | 4 | 4: three parallel ideas, one per click.
(() => {
  const C = [["01", "From prompts", "to specs", "The written spec, not the chat, is the source of truth."], ["02", "From sessions", "to pipelines", "Fixed stations with named inputs and outputs."], ["03", "From reviewing everything", "to deciding at gates", "People decide on the problem, the design and the result."]];
  Deck.slide({
    id: "e-cards", section: "layouts", title: "E · Three cards", className: "vg",
    html: `<div class="vn-grid">
      ${VG.head("E", ["Layouts", "Three cards"], "Three shifts make it a factory")}
      ${C.map(([n, a, b, t], i) => `<section class="vg-cell vn-c${i * 4 + 1} vn-w4 vn-r3 vn-h4" ${i ? `data-step="${i}"` : ""} data-anim="up">
        <span class="vn-index" style="color:var(--deck-accent)">${n}</span><span class="s-body s-muted" style="text-decoration:line-through">${a}</span><h3 class="s-h3">${b}</h3><p class="s-small s-muted">${t}</p></section>`).join("")}
    </div>`,
    notes: "Equal widths say the three ideas are equal.",
  });
})();
