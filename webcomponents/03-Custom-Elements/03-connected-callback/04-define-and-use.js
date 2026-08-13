class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "connected-callback";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-connected-callback-x")) customElements.define("pk-connected-callback-x", DemoX);
