const box = document.getElementById("box");
document.getElementById("toggle").onclick = () => {
  box.dataset.state = box.dataset.state === "idle" ? "active" : "idle";
  box.textContent = "state=" + box.dataset.state;
};
