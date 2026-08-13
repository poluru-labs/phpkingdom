customElements.define("on-connect", class extends HTMLElement {
  connectedCallback() { this.textContent = "connected at " + new Date().toLocaleTimeString(); }
});
