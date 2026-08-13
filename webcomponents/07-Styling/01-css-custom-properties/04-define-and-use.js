class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "css-custom-properties";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-css-custom-properties-x")) customElements.define("pk-css-custom-properties-x", DemoX);
