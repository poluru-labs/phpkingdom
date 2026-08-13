class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>server-side-rendering</slot>";
  }
}
if (!customElements.get("pk-server-side-rendering-x-s")) customElements.define("pk-server-side-rendering-x-s", DemoXS);
