const btn = document.getElementById("like-btn");
const out = document.getElementById("out");
btn.addEventListener("click", () => {
  const next = btn.getAttribute("aria-pressed") !== "true";
  btn.setAttribute("aria-pressed", String(next));
  out.textContent = "aria-pressed=" + next + " · data-toggle=" + btn.dataset.toggle;
});
