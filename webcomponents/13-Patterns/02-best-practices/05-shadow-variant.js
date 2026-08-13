class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>best-practices</slot>";
  }
}
if (!customElements.get("pk-best-practices-x-s")) customElements.define("pk-best-practices-x-s", DemoXS);
