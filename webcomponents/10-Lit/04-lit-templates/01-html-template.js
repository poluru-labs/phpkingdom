import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";
class LitList extends LitElement {
  static properties = { items: { type: Array } };
  constructor() { super(); this.items = ["A", "B", "C"]; }
  render() {
    return html`<ul>${this.items.map(i => html`<li>${i}</li>`)}</ul>`;
  }
}
customElements.define("lit-list", LitList);
