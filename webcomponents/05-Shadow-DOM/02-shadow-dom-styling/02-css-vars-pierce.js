customElements.define("css-var-el", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>span{color:var(--accent, #0e7490)}</style><span>Themed text</span>";
  }
});
