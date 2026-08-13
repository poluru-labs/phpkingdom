customElements.define("click-count", class extends HTMLElement {
  #n = 0;
  #onClick = () => { this.#n++; this.textContent = "clicks: " + this.#n; };
  connectedCallback() {
    this.textContent = "clicks: 0";
    this.addEventListener("click", this.#onClick);
  }
  disconnectedCallback() {
    this.removeEventListener("click", this.#onClick);
  }
});
