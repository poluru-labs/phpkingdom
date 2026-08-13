class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "server-side-rendering";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-server-side-rendering-x")) customElements.define("pk-server-side-rendering-x", DemoX);
