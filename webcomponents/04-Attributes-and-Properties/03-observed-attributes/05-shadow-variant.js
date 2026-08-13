class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>observed-attributes</slot>";
  }
}
if (!customElements.get("pk-observed-attributes-x-s")) customElements.define("pk-observed-attributes-x-s", DemoXS);
