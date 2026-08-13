class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "slotchange-event";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-slotchange-event-x")) customElements.define("pk-slotchange-event-x", DemoX);
