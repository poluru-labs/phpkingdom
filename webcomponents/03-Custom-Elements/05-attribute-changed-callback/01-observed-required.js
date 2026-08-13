customElements.define("color-label", class extends HTMLElement {
  static get observedAttributes() { return ["color"]; }
  attributeChangedCallback(name, oldV, newV) {
    if (name === "color") this.style.color = newV;
  }
});
