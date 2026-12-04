const panel = document.querySelector("#panel");
document.querySelector("#swap").addEventListener("click", () => {
  const update = () => {
    panel.dataset.state = panel.dataset.state === "b" ? "a" : "b";
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && typeof document.startViewTransition === "function") document.startViewTransition(update);
  else update();
});
