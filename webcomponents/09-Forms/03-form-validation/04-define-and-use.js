class DemoX extends HTMLElement {
  connectedCallback() {
    this.textContent = "form-validation";
    document.getElementById("out").textContent = "ok: " + this.localName;
  }
}
if (!customElements.get("pk-form-validation-x")) customElements.define("pk-form-validation-x", DemoX);
