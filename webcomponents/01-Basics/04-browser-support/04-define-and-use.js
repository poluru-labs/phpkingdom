class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "browser-support";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-browser-support-x")) customElements.define("pk-browser-support-x", DemoX);
