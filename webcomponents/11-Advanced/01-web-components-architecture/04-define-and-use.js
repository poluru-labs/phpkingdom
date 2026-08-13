class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "web-components-architecture";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-web-components-architecture-x")) customElements.define("pk-web-components-architecture-x", DemoX);
