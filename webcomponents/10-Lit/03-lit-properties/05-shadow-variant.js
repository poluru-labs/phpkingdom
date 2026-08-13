class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>lit-properties</slot>";
  }
}
if (!customElements.get("pk-lit-properties-x-s")) customElements.define("pk-lit-properties-x-s", DemoXS);
