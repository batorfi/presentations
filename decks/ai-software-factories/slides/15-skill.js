// Slide 10 — A skill is a spec the agent can run. Code with three numbered annotations, focused one per click.
(() => {
  const src = [
    ["---", "m"], ["name: code-review", "k"], ["description: Review a change against", "k", 1], ["  its spec before it is merged.", "s", 1], ["---", "m"],
    ["## Inputs", "h"], ["- specs/<feature>/spec.md", "s", 2], ["- specs/<feature>/plan.md", "s", 2], ["- the diff of the branch", "s"],
    ["## Steps", "h"], ["1. Check each requirement is met", "s"], ["2. Flag drift from the plan", "s"], ["3. Write review.md, then STOP", "k", 3], ["   and wait for approval", "s", 3],
  ];
  const esc = (s) => s.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const first = {}; src.forEach(([, , g], i) => { if (g && !(g in first)) first[g] = i; });
  Deck.slide({
    id: "skill",
    section: "anatomy",
    title: "Skills",
    html: `
      ${ASF.meta("09", "Anatomy", "skills/code-review/SKILL.md")}
      <h2 class="s-title" data-anim="up">A skill is a spec the agent can run</h2>
      <div class="asf-code-wrap">
        <pre class="asf-code" data-anim="fade" data-delay="150">${src.map(([t, k, g], i) => `<span class="asf-ln k-${k}${g ? ` g-${g}` : ""}"><i>${String(i + 1).padStart(2, "0")}</i>${esc(t)}${first[g] === i ? `<em>${"①②③"[g - 1]}</em>` : ""}</span>`).join("")}</pre>
        <ol class="asf-notes" data-focus="reveal" data-focus-release>
          <li><span class="asf-acc">①</span><div><b>The trigger</b><p class="s-small s-muted">The description decides when the agent loads the skill.</p></div></li>
          <li><span class="asf-acc">②</span><div><b>The context</b><p class="s-small s-muted">Inputs come from the spec and the plan, never guessed.</p></div></li>
          <li><span class="asf-acc">③</span><div><b>The gate</b><p class="s-small s-muted">The skill stops and a person approves before anything merges.</p></div></li>
        </ol>
      </div>
    `,
    notes: "A skill is a small, versioned spec. One click per annotation: trigger, context, gate.",
  });
})();
