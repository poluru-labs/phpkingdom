class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>debugging</slot>";
  }
}
if (!customElements.get("pk-debugging-x-s")) customElements.define("pk-debugging-x-s", DemoXS);
