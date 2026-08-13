class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "custom-elements";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-custom-elements-x")) customElements.define("pk-custom-elements-x", DemoX);
