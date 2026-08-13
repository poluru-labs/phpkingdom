customElements.define("part-btn", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      '<button part="button"><slot></slot></button>';
  }
});
