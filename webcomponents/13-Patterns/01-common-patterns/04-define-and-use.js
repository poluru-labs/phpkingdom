class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "common-patterns";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-common-patterns-x")) customElements.define("pk-common-patterns-x", DemoX);
