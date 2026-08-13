class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "lit-directives";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-lit-directives-x")) customElements.define("pk-lit-directives-x", DemoX);
