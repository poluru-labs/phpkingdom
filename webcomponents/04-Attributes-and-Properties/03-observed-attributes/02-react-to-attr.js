customElements.define("name-tag", class extends HTMLElement {
  static get observedAttributes() { return ["name"]; }
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = "<span></span>";
  }
  attributeChangedCallback() {
    this.shadowRoot.querySelector("span").textContent = this.getAttribute("name");
  }
});
document.getElementById("rename").onclick = () =>
  document.querySelector("name-tag").setAttribute("name", "Grace");
