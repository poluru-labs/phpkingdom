class InfoChip extends HTMLElement {
  connectedCallback() {
    this.style.border = "1px solid #0e7490";
    this.style.padding = "0.25rem 0.5rem";
  }
}
customElements.define("info-chip", InfoChip);
