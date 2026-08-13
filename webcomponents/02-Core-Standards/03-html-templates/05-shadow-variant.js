class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>html-templates</slot>";
  }
}
if (!customElements.get("pk-html-templates-x-s")) customElements.define("pk-html-templates-x-s", DemoXS);
