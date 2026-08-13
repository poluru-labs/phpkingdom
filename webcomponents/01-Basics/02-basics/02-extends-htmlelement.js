customElements.define("plain-box", class extends HTMLElement {
  connectedCallback() { this.textContent = "I am a custom element"; }
});
