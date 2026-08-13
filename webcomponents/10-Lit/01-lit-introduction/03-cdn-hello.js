import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";
class LitHello extends LitElement {
  render() { return html`<p>Hello Lit</p>`; }
}
customElements.define("lit-hello", LitHello);
