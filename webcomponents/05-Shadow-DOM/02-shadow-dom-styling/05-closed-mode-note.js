class ClosedBox extends HTMLElement {
  constructor() {
    super();
    this._root = this.attachShadow({ mode: "closed" });
    this._root.innerHTML = "<span>secret</span>";
  }
}
customElements.define("closed-box", ClosedBox);
const el = document.querySelector("closed-box");
document.getElementById("out").textContent = "element.shadowRoot === " + el.shadowRoot;
