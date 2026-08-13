class DemoXS extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;padding:.5rem;border:1px solid #0e7490}</style>" +
      "<slot>event-bubbling</slot>";
  }
}
if (!customElements.get("pk-event-bubbling-x-s")) customElements.define("pk-event-bubbling-x-s", DemoXS);
