customElements.define("state-el", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `
      <style>
        :host { display:inline-block; padding:.4rem .6rem; border:1px solid #94a3b8; }
        :host([active]) { background:#ecfeff; border-color:#0e7490; }
      </style>
      <span>active host</span>`;
  }
});
