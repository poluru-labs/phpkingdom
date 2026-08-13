class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "framework-integration";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-framework-integration-x")) customElements.define("pk-framework-integration-x", DemoX);
