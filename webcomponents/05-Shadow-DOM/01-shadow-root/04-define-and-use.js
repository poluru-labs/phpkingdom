class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "shadow-root";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-shadow-root-x")) customElements.define("pk-shadow-root-x", DemoX);
