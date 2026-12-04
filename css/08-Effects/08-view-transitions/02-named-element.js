const card = document.querySelector("#card");
document.querySelector("#swap").addEventListener("click", () => {
  const update = () => {
    card.dataset.state = card.dataset.state === "b" ? "a" : "b";
  };
  if (typeof document.startViewTransition === "function") document.startViewTransition(update);
  else update();
});
