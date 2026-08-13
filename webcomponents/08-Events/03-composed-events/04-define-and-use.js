class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "composed-events";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-composed-events-x")) customElements.define("pk-composed-events-x", DemoX);
