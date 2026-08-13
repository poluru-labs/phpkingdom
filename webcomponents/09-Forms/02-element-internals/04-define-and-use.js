class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "element-internals";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-element-internals-x")) customElements.define("pk-element-internals-x", DemoX);
