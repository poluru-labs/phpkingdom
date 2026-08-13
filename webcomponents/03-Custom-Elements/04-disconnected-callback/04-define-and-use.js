class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "disconnected-callback";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-disconnected-callback-x")) customElements.define("pk-disconnected-callback-x", DemoX);
