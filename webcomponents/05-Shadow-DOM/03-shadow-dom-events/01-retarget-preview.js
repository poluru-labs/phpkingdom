customElements.define("evt-el", class extends HTMLElement {
  constructor() {
    super();
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = "<button id='b'>Click</button>";
    r.getElementById("b").onclick = (e) => {
      document.getElementById("out").textContent =
        "inside target=" + e.target.id;
    };
  }
});
document.querySelector("evt-el").addEventListener("click", (e) => {
  document.getElementById("out").textContent +=
    "\noutside target=" + e.target.localName;
});
