class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>browser-support</slot>";
  }
}
if (!customElements.get("pk-browser-support-x-s")) customElements.define("pk-browser-support-x-s", DemoXS);
