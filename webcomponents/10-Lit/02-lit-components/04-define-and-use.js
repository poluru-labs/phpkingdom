class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "lit-components";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-lit-components-x")) customElements.define("pk-lit-components-x", DemoX);
