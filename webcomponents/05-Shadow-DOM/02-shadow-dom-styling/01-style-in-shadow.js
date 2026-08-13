customElements.define("styled-el", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>p{color:#0e7490;font-weight:bold}</style><p>Styled inside</p>";
  }
});
