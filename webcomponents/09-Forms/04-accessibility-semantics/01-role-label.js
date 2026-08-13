customElements.define("a11y-toggle", class extends HTMLElement {
  static formAssociated = true;
  #on = false;
  constructor() {
    super();
    this.i = this.attachInternals();
    this.i.role = "switch";
    this.i.ariaChecked = "false";
    this.i.ariaLabel = "Notifications";
    this.tabIndex = 0;
    this.textContent = "Notifications: off";
    this.addEventListener("click", () => {
      this.#on = !this.#on;
      this.i.ariaChecked = String(this.#on);
      this.textContent = "Notifications: " + (this.#on ? "on" : "off");
    });
  }
});
