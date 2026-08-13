class FaceEcho extends HTMLElement {
  static formAssociated = true;
  constructor() {
    super();
    this._i = this.attachInternals();
    this.attachShadow({ mode: "open" }).innerHTML =
      '<input id="x" />';
    this.shadowRoot.getElementById("x").oninput = (e) => {
      this._i.setFormValue(e.target.value);
    };
  }
}
customElements.define("face-echo", FaceEcho);
document.getElementById("f").onsubmit = (e) => {
  e.preventDefault();
  document.getElementById("out").textContent = new FormData(e.target).get("q");
};
