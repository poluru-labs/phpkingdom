customElements.define("mini-view", class extends HTMLElement {
  #n = 0;
  connectedCallback() { this.#paint(); }
  #paint() {
    this.innerHTML = `<button>+ ${this.#n}</button>`;
    this.querySelector("button").onclick = () => { this.#n++; this.#paint(); };
  }
});
