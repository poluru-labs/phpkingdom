class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>composed-events</slot>";
  }
}
if (!customElements.get("pk-composed-events-x-s")) customElements.define("pk-composed-events-x-s", DemoXS);
