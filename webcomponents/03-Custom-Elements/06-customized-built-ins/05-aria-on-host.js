class AriaHost extends HTMLElement {
  connectedCallback() {
    this.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') this.click();
    });
  }
}
customElements.define('aria-host', AriaHost);
