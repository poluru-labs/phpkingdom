const panel = document.querySelector("#panel");
document.querySelector("#swap").addEventListener("click", () => {
  const update = () => {
    const next = panel.dataset.state === "b" ? "a" : "b";
    panel.dataset.state = next;
    panel.textContent = next === "b" ? "Incoming panel" : "Slide between states";
  };
  if (typeof document.startViewTransition === "function") document.startViewTransition(update);
  else update();
});
