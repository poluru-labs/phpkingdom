customElements.define("fallback-el", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<slot>Fallback content</slot>";
  }
});
