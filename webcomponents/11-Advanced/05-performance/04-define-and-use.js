class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "performance";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-performance-x")) customElements.define("pk-performance-x", DemoX);
