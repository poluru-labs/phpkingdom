class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "debugging";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-debugging-x")) customElements.define("pk-debugging-x", DemoX);
