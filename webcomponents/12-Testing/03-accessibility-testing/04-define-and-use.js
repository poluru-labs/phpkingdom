class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "accessibility-testing";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-accessibility-testing-x")) customElements.define("pk-accessibility-testing-x", DemoX);
