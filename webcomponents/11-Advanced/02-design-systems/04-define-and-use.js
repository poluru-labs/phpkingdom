class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "design-systems";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-design-systems-x")) customElements.define("pk-design-systems-x", DemoX);
