customElements.define("shadow-closed", class extends HTMLElement {
  constructor() {
    super();
    this._root = this.attachShadow({ mode: "closed" });
    this._root.textContent = "closed";
  }
  connectedCallback() {
    document.getElementById("out").textContent =
      "element.shadowRoot=" + this.shadowRoot;
  }
});
