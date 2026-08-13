class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>design-tokens</slot>";
  }
}
if (!customElements.get("pk-design-tokens-x-s")) customElements.define("pk-design-tokens-x-s", DemoXS);
