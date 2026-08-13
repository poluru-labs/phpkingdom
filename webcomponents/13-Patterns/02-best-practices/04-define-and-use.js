class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "best-practices";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-best-practices-x")) customElements.define("pk-best-practices-x", DemoX);
