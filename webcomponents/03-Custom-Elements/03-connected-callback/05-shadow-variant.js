class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>connected-callback</slot>";
  }
}
if (!customElements.get("pk-connected-callback-x-s")) customElements.define("pk-connected-callback-x-s", DemoXS);
