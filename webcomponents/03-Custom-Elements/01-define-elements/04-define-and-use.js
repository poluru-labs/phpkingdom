class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "define-elements";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-define-elements-x")) customElements.define("pk-define-elements-x", DemoX);
