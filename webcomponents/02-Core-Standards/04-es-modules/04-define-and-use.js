class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "es-modules";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-es-modules-x")) customElements.define("pk-es-modules-x", DemoX);
