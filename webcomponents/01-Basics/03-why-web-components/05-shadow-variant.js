class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>why-web-components</slot>";
  }
}
if (!customElements.get("pk-why-web-components-x-s")) customElements.define("pk-why-web-components-x-s", DemoXS);
