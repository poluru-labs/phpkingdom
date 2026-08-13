class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "why-web-components";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-why-web-components-x")) customElements.define("pk-why-web-components-x", DemoX);
