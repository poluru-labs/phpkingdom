customElements.define("token-chip", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `
      <style>
        :host {
          display: inline-block;
          padding: .35rem .7rem;
          border-radius: var(--ds-radius, 4px);
          background: var(--ds-accent, #334155);
          color: #fff;
        }
      </style>
      <slot></slot>`;
  }
});
