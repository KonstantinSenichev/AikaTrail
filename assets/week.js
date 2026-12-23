// The rug at the top of the page: choosing an activity keeps its bands and fades the others,
// and the note below says how much of the week it took. Choosing it again shows the whole week.
(() => {
  const week = document.getElementById("week");
  const picks = document.getElementById("picks");
  const note = document.getElementById("week-note");
  if (!week || !picks || !note) return;
  const buttons = [...picks.querySelectorAll("button")];
  const wholeWeek = [...note.childNodes];
  picks.addEventListener("click", e => {
    const button = e.target.closest("button");
    if (!button) return;
    const on = button.getAttribute("aria-pressed") !== "true";
    for (const b of buttons) b.setAttribute("aria-pressed", on && b === button);
    if (on) week.dataset.pick = button.dataset.activity;
    else delete week.dataset.pick;
    note.replaceChildren(...(on ? [button.dataset.share] : wholeWeek));
  });
})();
