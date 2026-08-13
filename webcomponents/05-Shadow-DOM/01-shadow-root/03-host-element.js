customElements.define("host-box", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:inline-block;padding:.5rem;border:1px solid #0e7490}</style><slot></slot>";
  }
});
