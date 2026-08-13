customElements.define("slot-style", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `
      <style>::slotted(p){color:#0e7490;margin:0}</style>
      <slot></slot>`;
  }
});
