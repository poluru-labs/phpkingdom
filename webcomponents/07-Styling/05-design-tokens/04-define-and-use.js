class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "design-tokens";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-design-tokens-x")) customElements.define("pk-design-tokens-x", DemoX);
