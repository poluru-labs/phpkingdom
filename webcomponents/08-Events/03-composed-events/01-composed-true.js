customElements.define("comp-el", class extends HTMLElement {
  constructor() {
    super();
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = "<button>Fire</button>";
    r.querySelector("button").onclick = () => {
      this.dispatchEvent(new CustomEvent("from-shadow", {
        bubbles: true, composed: true, detail: "hi"
      }));
    };
  }
});
document.querySelector("comp-el").addEventListener("from-shadow", (e) => {
  document.getElementById("out").textContent = "host heard: " + e.detail;
});
