customElements.define("tpl-card", class extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.append(document.getElementById("card-t").content.cloneNode(true));
  }
});
