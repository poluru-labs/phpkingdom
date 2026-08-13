customElements.define("sync-el", class extends HTMLElement {
  static get observedAttributes() { return ["label"]; }
  get label() { return this.getAttribute("label") ?? ""; }
  set label(v) { this.setAttribute("label", v); }
  attributeChangedCallback() { this.textContent = this.label; }
  connectedCallback() {
    document.getElementById("out").textContent = "prop=" + this.label;
  }
});
