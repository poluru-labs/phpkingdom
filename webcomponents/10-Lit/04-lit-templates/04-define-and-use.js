class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "lit-templates";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-lit-templates-x")) customElements.define("pk-lit-templates-x", DemoX);
