customElements.define("valid-el", class extends HTMLElement {
  static formAssociated = true;
  constructor() {
    super();
    this.i = this.attachInternals();
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = '<input id="v" />';
    const input = r.getElementById("v");
    const sync = () => {
      if (!input.value) this.i.setValidity({ valueMissing: true }, "Required");
      else this.i.setValidity({});
      this.i.setFormValue(input.value);
    };
    input.addEventListener("input", sync);
    sync();
  }
});
document.getElementById("vf").onsubmit = (e) => {
  e.preventDefault();
  document.getElementById("out").textContent =
    e.target.checkValidity() ? "valid" : "invalid";
};
