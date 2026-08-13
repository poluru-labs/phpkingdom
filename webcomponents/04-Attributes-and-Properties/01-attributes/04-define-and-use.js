class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "attributes";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-attributes-x")) customElements.define("pk-attributes-x", DemoX);
