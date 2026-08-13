class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>accessibility-semantics</slot>";
  }
}
if (!customElements.get("pk-accessibility-semantics-x-s")) customElements.define("pk-accessibility-semantics-x-s", DemoXS);
