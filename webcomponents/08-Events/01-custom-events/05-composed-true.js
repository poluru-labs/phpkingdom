class ComposeHost extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<button>Fire</button>";
    root.querySelector("button").onclick = () => {
      root.querySelector("button").dispatchEvent(
        new CustomEvent("ping", { bubbles: true, composed: true, detail: "ok" })
      );
    };
  }
}
customElements.define("compose-host", ComposeHost);
document.querySelector("compose-host").addEventListener("ping", (e) => {
  document.getElementById("out").textContent = "got " + e.detail;
});
