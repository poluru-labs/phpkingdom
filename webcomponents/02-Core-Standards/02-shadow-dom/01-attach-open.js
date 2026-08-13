customElements.define("shadow-open", class extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<strong>Inside shadow</strong>";
  }
  connectedCallback() {
    document.getElementById("out").textContent =
      "shadowRoot? " + !!(this.shadowRoot);
  }
});
