customElements.define("greet-user", class extends HTMLElement {
  connectedCallback() { this.textContent = "Hi!"; }
});
