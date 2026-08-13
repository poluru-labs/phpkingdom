class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "unit-testing";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-unit-testing-x")) customElements.define("pk-unit-testing-x", DemoX);
