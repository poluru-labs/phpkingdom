document.getElementById("go").onclick = () => {
  const p = document.getElementById("panel");
  p.dataset.theme = p.dataset.theme === "light" ? "dark" : "light";
};
