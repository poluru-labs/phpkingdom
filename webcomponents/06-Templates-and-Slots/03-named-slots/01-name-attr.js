customElements.define("named-card", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `
      <style>:host{display:block;border:1px solid #94a3b8;padding:.75rem}
      h3{margin:0 0 .5rem;color:#0e7490}</style>
      <h3><slot name="title">Untitled</slot></h3>
      <slot></slot>`;
  }
});
