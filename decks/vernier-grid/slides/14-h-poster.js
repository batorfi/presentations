// 14 — Layout H · Poster: the photo bleeds to the stage edge; the text still sits on columns 1–6, rows 2–5.
Deck.slide({
  id: "h-poster", section: "layouts", title: "H · Poster", titlebar: false, className: "vg",
  html: `
    <figure class="vg-ph" data-anim="fade"><img src="assets/photos/window-grid.jpg" alt="A grey facade with a regular grid of identical windows, one of them open"></figure>
    <div class="vn-grid" style="position:relative">
      <div class="vn-meta vn-c1 vn-w6 vn-r1" data-anim="fade"><b>H</b><span>Layouts</span><span>Poster</span></div>
      <div class="vn-c1 vn-w6 vn-r2 vn-h4" style="display:flex;flex-direction:column;gap:36px">
        <span class="vg-bar" data-anim="left" data-delay="300"></span>
        <h2 class="vg-poster-h" data-anim="up" data-delay="200">One cell.<br>Repeat.</h2>
        <p class="s-lead" style="max-width:822px" data-anim="up" data-delay="400">The facade is a grid too. Break the frame with the photo, never with the text.</p>
      </div>
      <div class="vn-meta vn-c1 vn-w6 vn-r6" style="align-self:end" data-anim="fade" data-delay="500"><span>Photo · Unsplash · CC0</span><span>Layout H</span></div>
    </div>`,
  notes: "The photo may leave the grid; the type may not.",
});
