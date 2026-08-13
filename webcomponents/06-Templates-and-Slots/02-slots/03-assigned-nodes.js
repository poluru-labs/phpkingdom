customElements.define("assign-el", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = "<slot></slot>";
  }
  connectedCallback() {
    const slot = this.shadowRoot.querySelector("slot");
    document.getElementById("out").textContent =
      slot.assignedNodes({ flatten: true }).map(n => n.textContent.trim()).join(",");
  }
});
