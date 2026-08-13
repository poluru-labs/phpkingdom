class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>design-systems</slot>";
  }
}
if (!customElements.get("pk-design-systems-x-s")) customElements.define("pk-design-systems-x-s", DemoXS);
