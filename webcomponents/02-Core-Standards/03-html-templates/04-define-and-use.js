class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "html-templates";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-html-templates-x")) customElements.define("pk-html-templates-x", DemoX);
