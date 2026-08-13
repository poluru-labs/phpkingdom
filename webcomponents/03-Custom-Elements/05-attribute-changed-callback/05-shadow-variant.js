class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>attribute-changed-callback</slot>";
  }
}
if (!customElements.get("pk-attribute-changed-callback-x-s")) customElements.define("pk-attribute-changed-callback-x-s", DemoXS);
