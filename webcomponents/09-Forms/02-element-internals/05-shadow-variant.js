class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>element-internals</slot>";
  }
}
if (!customElements.get("pk-element-internals-x-s")) customElements.define("pk-element-internals-x-s", DemoXS);
