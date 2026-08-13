class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "adopted-stylesheets";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-adopted-stylesheets-x")) customElements.define("pk-adopted-stylesheets-x", DemoX);
