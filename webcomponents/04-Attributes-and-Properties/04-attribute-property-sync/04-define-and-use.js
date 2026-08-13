class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "attribute-property-sync";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-attribute-property-sync-x")) customElements.define("pk-attribute-property-sync-x", DemoX);
