customElements.define("path-el", class extends HTMLElement {
  constructor() {
    super();
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = "<button>Go</button>";
    r.querySelector("button").addEventListener("click", (e) => {
      document.getElementById("out").textContent =
        e.composedPath().map(n => n.localName || n.nodeName).slice(0, 6).join(" → ");
    });
  }
});
