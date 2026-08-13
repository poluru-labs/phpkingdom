customElements.define("int-el", class extends HTMLElement {
  static formAssociated = true;
  constructor() {
    super();
    this._i = this.attachInternals();
    this._i.setFormValue("x");
  }
  connectedCallback() {
    document.getElementById("out").textContent =
      "has internals: " + !!(this._i);
  }
});
