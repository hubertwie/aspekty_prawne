const slides = Array.from(document.querySelectorAll(".slide"));
const doc = document.querySelector("#doc");
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");
const full = document.querySelector("#full");
let slide = 0,
  step = 0;
const clamp = (n, max) => Math.max(0, Math.min(n, max));
const lastStep = (i) =>
  Math.max(0, slides[i].querySelectorAll("[data-step]").length - 1);
function show(index, phase = 0) {
  const prior = slide;
  slide = clamp(index, slides.length - 1);
  step = clamp(phase, lastStep(slide));
  slides.forEach((s, i) => {
    s.hidden = i !== slide;
    s.classList.toggle("enter", i === slide && prior !== slide);
  });
  const active = slides[slide];
  active.querySelectorAll("[data-step]").forEach((el, i) => {
    el.hidden = i !== step;
    el.classList.toggle("active", i === step);
  });
  active
    .querySelectorAll("[data-pick]")
    .forEach((el, i) => el.setAttribute("aria-pressed", String(i === step)));
  active.dataset.phase = String(step);
  prev.disabled = slide === 0 && step === 0;
  next.disabled = slide === slides.length - 1 && step === lastStep(slide);
  document.querySelector(".count").textContent =
    slide + 1 + " / " + slides.length;
  document.querySelector(".track i").style.width =
    ((slide + 1) / slides.length) * 100 + "%";
  document.querySelector("#status").textContent =
    "Slajd " +
    (slide + 1) +
    ". " +
    active.querySelector("h1,h2").textContent +
    (lastStep(slide) ? ". Krok " + (step + 1) + " z " + (lastStep(slide) + 1) + "." : "");
  if (slide !== prior) window.scrollTo(0, 0);
}
function advance(direction) {
  if (direction > 0 && step < lastStep(slide)) show(slide, step + 1);
  else if (direction < 0 && step > 0) show(slide, step - 1);
  else if (direction < 0 && slide > 0) show(slide - 1, lastStep(slide - 1));
  else if (direction > 0 && slide < slides.length - 1) show(slide + 1);
}
prev.onclick = () => advance(-1);
next.onclick = () => advance(1);
document
  .querySelectorAll("[data-pick]")
  .forEach((b) => (b.onclick = () => show(slide, Number(b.dataset.pick))));
const openDoc = document.querySelector("#openDoc");
openDoc.onclick = () => {
  doc.showModal();
  doc.scrollTop = 0;
};
doc.querySelector(".close").onclick = () => doc.close();
doc.addEventListener("close", () => openDoc.focus());
full.hidden = !document.fullscreenEnabled;
full.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    document.querySelector("#status").textContent =
      "Pełny ekran jest niedostępny w tym oknie.";
  }
};
document.addEventListener(
  "fullscreenchange",
  () =>
    (full.textContent = document.fullscreenElement
      ? "Zamknij pełny ekran"
      : "Pełny ekran"),
);
document.addEventListener("keydown", (e) => {
  if (doc.open || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
  if (["ArrowRight", "PageDown", "ArrowLeft", "PageUp"].includes(e.key)) {
    e.preventDefault();
    advance(["ArrowRight", "PageDown"].includes(e.key) ? 1 : -1);
  } else if (e.key === " " && !e.target.closest("button")) {
    e.preventDefault();
    advance(e.shiftKey ? -1 : 1);
  } else if (e.key === "Home" || e.key === "End") {
    e.preventDefault();
    show(e.key === "Home" ? 0 : slides.length - 1);
  } else if (e.key.toLowerCase() === "f" && !full.hidden) full.click();
});
show(0);
