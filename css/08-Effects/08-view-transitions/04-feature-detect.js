const status = document.querySelector("#status");
document.querySelector("#swap").addEventListener("click", () => {
  const update = () => {
    status.textContent = "DOM updated at " + new Date().toLocaleTimeString();
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && typeof document.startViewTransition === "function") {
    document.startViewTransition(update);
    status.dataset.mode = "transition";
  } else {
    update();
    status.dataset.mode = reduce ? "reduced" : "instant";
  }
});
