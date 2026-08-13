class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>es-modules</slot>";
  }
}
if (!customElements.get("pk-es-modules-x-s")) customElements.define("pk-es-modules-x-s", DemoXS);
