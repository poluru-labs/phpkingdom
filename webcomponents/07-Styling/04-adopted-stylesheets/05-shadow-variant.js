class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>adopted-stylesheets</slot>";
  }
}
if (!customElements.get("pk-adopted-stylesheets-x-s")) customElements.define("pk-adopted-stylesheets-x-s", DemoXS);
