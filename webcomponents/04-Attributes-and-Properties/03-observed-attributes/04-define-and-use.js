class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "observed-attributes";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-observed-attributes-x")) customElements.define("pk-observed-attributes-x", DemoX);
