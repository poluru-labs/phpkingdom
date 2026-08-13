customElements.define("q-el", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = '<em id="x">x</em>';
  }
  connectedCallback() {
    document.getElementById("out").textContent =
      this.shadowRoot.getElementById("x").textContent;
  }
});
