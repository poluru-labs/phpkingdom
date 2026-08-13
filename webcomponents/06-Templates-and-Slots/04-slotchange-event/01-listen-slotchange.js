customElements.define("watch-slot", class extends HTMLElement {
  constructor() {
    super();
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = "<slot></slot>";
    r.querySelector("slot").addEventListener("slotchange", () => {
      const n = r.querySelector("slot").assignedNodes().length;
      document.getElementById("out").textContent = "assigned nodes: " + n;
    });
  }
});
document.getElementById("add").onclick = () => {
  document.getElementById("ws").append(" more");
};
