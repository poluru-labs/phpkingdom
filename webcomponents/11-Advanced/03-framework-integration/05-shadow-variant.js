class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>framework-integration</slot>";
  }
}
if (!customElements.get("pk-framework-integration-x-s")) customElements.define("pk-framework-integration-x-s", DemoXS);
