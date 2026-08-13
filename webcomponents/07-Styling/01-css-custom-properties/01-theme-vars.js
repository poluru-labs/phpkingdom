customElements.define("themed-btn", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `
      <style>
        button {
          background: var(--btn-bg, #334155);
          color: var(--btn-fg, #fff);
          border: 0; padding: .5rem 1rem; cursor: pointer;
        }
      </style>
      <button><slot></slot></button>`;
  }
});
