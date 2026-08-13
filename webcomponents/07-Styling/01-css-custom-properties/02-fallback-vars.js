customElements.define("fb-el", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>span{color:var(--missing, #be123c)}</style><span>fallback color</span>";
  }
});
