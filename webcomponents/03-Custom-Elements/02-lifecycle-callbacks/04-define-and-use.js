class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "lifecycle-callbacks";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-lifecycle-callbacks-x")) customElements.define("pk-lifecycle-callbacks-x", DemoX);
