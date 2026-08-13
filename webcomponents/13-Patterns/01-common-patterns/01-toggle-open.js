customElements.define("toggle-panel", class extends HTMLElement {
  static get observedAttributes() { return ["open"]; }
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `
      <style>:host(:not([open])) .body{display:none}
      :host{display:block;border:1px solid #94a3b8;padding:.5rem}</style>
      <div><slot name="title"></slot></div>
      <div class="body"><slot></slot></div>`;
  }
  get open() { return this.hasAttribute("open"); }
  set open(v) { v ? this.setAttribute("open", "") : this.removeAttribute("open"); }
});
document.getElementById("tog").onclick = () => {
  const el = document.querySelector("toggle-panel");
  el.open = !el.open;
};
