import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";
class LitCounter extends LitElement {
  static properties = { n: { type: Number } };
  constructor() { super(); this.n = 0; }
  render() {
    return html`<button @click=${() => this.n++}>Count: ${this.n}</button>`;
  }
}
customElements.define("lit-counter", LitCounter);
