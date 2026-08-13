class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "accessibility-semantics";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-accessibility-semantics-x")) customElements.define("pk-accessibility-semantics-x", DemoX);
