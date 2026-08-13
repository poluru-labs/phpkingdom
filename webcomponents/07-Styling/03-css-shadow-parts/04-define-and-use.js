class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "css-shadow-parts";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-css-shadow-parts-x")) customElements.define("pk-css-shadow-parts-x", DemoX);
