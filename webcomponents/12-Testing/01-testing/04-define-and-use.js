class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "testing";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-testing-x")) customElements.define("pk-testing-x", DemoX);
