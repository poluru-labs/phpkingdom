customElements.define("face-input", class extends HTMLElement {
  static formAssociated = true;
  #value = "";
  constructor() {
    super();
    this.internals = this.attachInternals();
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = '<input placeholder="email" />';
    r.querySelector("input").addEventListener("input", (e) => {
      this.#value = e.target.value;
      this.internals.setFormValue(this.#value);
    });
  }
});
document.getElementById("f").onsubmit = (e) => {
  e.preventDefault();
  document.getElementById("out").textContent =
    new FormData(e.target).get("email");
};
