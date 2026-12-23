// The rug at the top of the page: choosing an activity keeps its bands and fades the others,
// and the note below says how much of the week it took. Choosing it again shows the whole week.
(() => {
  const rug = document.getElementById("rug");
  const picks = document.getElementById("picks");
  const note = document.getElementById("week-note");
  if (!rug || !picks || !note) return;
  const buttons = [...picks.querySelectorAll("button")];
  const wholeWeek = note.textContent;
  picks.addEventListener("click", e => {
    const button = e.target.closest("button");
    if (!button) return;
    const on = button.getAttribute("aria-pressed") !== "true";
    for (const b of buttons) b.setAttribute("aria-pressed", on && b === button);
    if (on) rug.dataset.pick = button.dataset.activity;
    else delete rug.dataset.pick;
    note.textContent = on ? button.dataset.share : wholeWeek;
  });
})();
