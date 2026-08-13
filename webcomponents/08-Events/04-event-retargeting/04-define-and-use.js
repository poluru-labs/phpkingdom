class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "event-retargeting";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-event-retargeting-x")) customElements.define("pk-event-retargeting-x", DemoX);
