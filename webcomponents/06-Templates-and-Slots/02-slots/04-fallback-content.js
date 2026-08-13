class SlotFallback extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<slot>Fallback text</slot>";
  }
}
customElements.define("slot-fallback", SlotFallback);
