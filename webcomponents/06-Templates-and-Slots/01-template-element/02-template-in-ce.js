customElements.define("ui-panel", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" })
      .append(document.getElementById("panel-t").content.cloneNode(true));
  }
});
