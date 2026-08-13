class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "lit-properties";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-lit-properties-x")) customElements.define("pk-lit-properties-x", DemoX);
