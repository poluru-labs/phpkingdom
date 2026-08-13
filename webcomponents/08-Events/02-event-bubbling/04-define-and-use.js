class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "event-bubbling";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-event-bubbling-x")) customElements.define("pk-event-bubbling-x", DemoX);
