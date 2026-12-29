"use strict";
const divider = document.querySelector(".colour-divider");
const slider = document.getElementById("colour-split");
const surface = document.body;
let split = 50;
let pointer = null;

function setSplit(value) {
  split = Math.max(5, Math.min(95, Math.round(value)));
  surface.style.setProperty("--split", split + "%");
  slider.setAttribute("aria-valuenow", split);
  slider.setAttribute("aria-valuetext", split + "% violet, " + (100 - split) + "% crimson");
}

slider.addEventListener("keydown", event => {
  const values = {
    ArrowLeft: split - 1, ArrowRight: split + 1,
    ArrowDown: split - 1, ArrowUp: split + 1,
    PageDown: split - 10, PageUp: split + 10, Home: 5, End: 95
  };
  if (!Object.hasOwn(values, event.key)) return;
  event.preventDefault();
  setSplit(values[event.key]);
});

surface.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  const nearLine = Math.abs(event.clientX - surface.clientWidth * split / 100) <= 10;
  if (!slider.contains(event.target) && (!nearLine || event.target.closest("a,button"))) return;
  event.preventDefault();
  pointer = event.pointerId;
  slider.focus({preventScroll:true});
  slider.setPointerCapture(pointer);
  surface.classList.add("adjusting-split");
});

window.addEventListener("pointermove", event => {
  if (event.pointerId === pointer) setSplit(100 * event.clientX / surface.clientWidth);
});
function finishDrag(event) {
  if (event.pointerId !== pointer) return;
  pointer = null;
  surface.classList.remove("adjusting-split");
}
window.addEventListener("pointerup", finishDrag);
window.addEventListener("pointercancel", finishDrag);
window.addEventListener("blur", () => {
  pointer = null;
  surface.classList.remove("adjusting-split");
});
divider.hidden = false;
