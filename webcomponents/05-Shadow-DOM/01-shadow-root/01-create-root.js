customElements.define("root-el", class extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<p>Shadow content</p>";
  }
});
