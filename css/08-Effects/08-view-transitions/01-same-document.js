const button = document.querySelector("#swap");
const panel = document.querySelector("#panel");
button.addEventListener("click", () => {
  const update = () => {
    const next = panel.dataset.state === "a" ? "b" : "a";
    panel.dataset.state = next;
    panel.textContent = next === "b"
      ? "Panel B — the incoming view"
      : "Panel A — the current view";
  };
  if (typeof document.startViewTransition === "function") {
    document.startViewTransition(update);
  } else {
    update();
  }
});
