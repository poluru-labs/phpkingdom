class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>css-custom-properties</slot>";
  }
}
if (!customElements.get("pk-css-custom-properties-x-s")) customElements.define("pk-css-custom-properties-x-s", DemoXS);
