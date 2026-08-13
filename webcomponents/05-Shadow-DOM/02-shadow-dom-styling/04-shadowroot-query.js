class ShadowQuery extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = "<p id='msg'>inside</p>";
  }
  connectedCallback() {
    const el = this.shadowRoot.querySelector("#msg");
    document.getElementById("out").textContent = el.textContent;
  }
}
customElements.define("shadow-query", ShadowQuery);
