customElements.define("num-el", class extends HTMLElement {
  #value = 0;
  get value() { return this.#value; }
  set value(v) { this.#value = Number(v); this.textContent = "value=" + this.#value; }
  connectedCallback() { this.value = 3; document.getElementById("out").textContent = this.value; }
});
