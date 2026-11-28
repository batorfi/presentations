// Slide 8 — Q&A (same design as the Part 1 FAQ slide). A quiet loop (typing bubbles, a pulsing question mark) shows the presenter is waiting for questions.
Deck.slide({
  id: "qa",
  section: "close",
  title: "Q&A",
  navTitle: "Q&A",
  className: "p3q-s",
  html: `<div class="p3q">
    <div class="p3q-text">
      <h2>Questions?</h2>
      <p class="p3q-how">Type it in the chat, or unmute and ask.</p>
    </div>
    <div class="p3q-art" aria-hidden="true">
      <span class="p3q-ring"></span><span class="p3q-ring r2"></span>
      <span class="p3q-mark">?</span>
      <div class="p3q-b b1"><i></i><i></i><i></i></div>
      <div class="p3q-b b2"><i></i><i></i><i></i></div>
      <div class="p3q-b b3"><i></i><i></i><i></i></div>
    </div>
  </div>`,
  notes: "Q&A. Invite questions. Type it in the chat, or unmute and ask. Stay on this slide while people type; the bubbles and the pulsing question mark show we are waiting.",
});
