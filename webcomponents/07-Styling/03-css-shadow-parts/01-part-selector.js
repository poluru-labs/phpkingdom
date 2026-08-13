customElements.define("icon-el", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = '<span part="icon">★</span>';
  }
});
