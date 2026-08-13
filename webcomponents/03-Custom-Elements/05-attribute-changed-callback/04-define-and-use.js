class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "attribute-changed-callback";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-attribute-changed-callback-x")) customElements.define("pk-attribute-changed-callback-x", DemoX);
