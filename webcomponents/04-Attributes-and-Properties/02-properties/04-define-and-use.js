class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "properties";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-properties-x")) customElements.define("pk-properties-x", DemoX);
