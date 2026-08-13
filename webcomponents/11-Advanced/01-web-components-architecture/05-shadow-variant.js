class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>web-components-architecture</slot>";
  }
}
if (!customElements.get("pk-web-components-architecture-x-s")) customElements.define("pk-web-components-architecture-x-s", DemoXS);
