class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>lifecycle-callbacks</slot>";
  }
}
if (!customElements.get("pk-lifecycle-callbacks-x-s")) customElements.define("pk-lifecycle-callbacks-x-s", DemoXS);
