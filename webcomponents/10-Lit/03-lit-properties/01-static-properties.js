import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";
class LitGreet extends LitElement {
  static properties = { name: { type: String } };
  render() { return html`<span>Hello, ${this.name}</span>`; }
}
customElements.define("lit-greet", LitGreet);
