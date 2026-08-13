class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "template-element";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-template-element-x")) customElements.define("pk-template-element-x", DemoX);
