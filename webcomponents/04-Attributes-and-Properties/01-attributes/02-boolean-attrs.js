customElements.define("bool-el", class extends HTMLElement {
  get disabled() { return this.hasAttribute("disabled"); }
  set disabled(v) { v ? this.setAttribute("disabled", "") : this.removeAttribute("disabled"); }
  connectedCallback() { this.textContent = "disabled=" + this.disabled; }
});
