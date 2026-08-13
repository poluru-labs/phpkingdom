customElements.define("slot-box", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;border:1px dashed #0e7490;padding:.5rem}</style><slot></slot>";
  }
});
