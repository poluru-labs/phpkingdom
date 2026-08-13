class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "playwright-testing";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-playwright-testing-x")) customElements.define("pk-playwright-testing-x", DemoX);
