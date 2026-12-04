const status = document.querySelector("#status");
document.querySelector("#swap").addEventListener("click", () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canTransition = typeof document.startViewTransition === "function";
  const mode = reduce ? "reduced motion" : (canTransition ? "view transition" : "instant fallback");
  const update = () => {
    status.textContent = "Updated at " + new Date().toLocaleTimeString() + " via " + mode + ".";
  };
  if (!reduce && canTransition) document.startViewTransition(update);
  else update();
});
