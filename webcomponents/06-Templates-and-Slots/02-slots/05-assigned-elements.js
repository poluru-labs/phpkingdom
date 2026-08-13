class AssignDemo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = '<slot name="a"></slot>';
  }
  connectedCallback() {
    const slot = this.shadowRoot.querySelector("slot");
    const names = slot.assignedElements().map((n) => n.textContent).join(",");
    document.getElementById("out").textContent = "assigned: " + names;
  }
}
customElements.define("assign-demo", AssignDemo);
