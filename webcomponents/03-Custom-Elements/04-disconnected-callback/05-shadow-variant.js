class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>disconnected-callback</slot>";
  }
}
if (!customElements.get("pk-disconnected-callback-x-s")) customElements.define("pk-disconnected-callback-x-s", DemoXS);
