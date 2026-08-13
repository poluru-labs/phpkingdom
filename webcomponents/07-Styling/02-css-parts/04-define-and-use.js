class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "css-parts";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-css-parts-x")) customElements.define("pk-css-parts-x", DemoX);
