customElements.define("encap-demo", class extends HTMLElement {
  constructor() {
    super();
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = '<span class="x">Not red from page .x</span>';
  }
});
