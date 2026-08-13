customElements.define("ex059-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Lit counter (CDN)';
  }
});
document.getElementById("demo").innerHTML = "<ex059-el></ex059-el>";
document.getElementById("out").textContent = 'LitElement counter with static properties.';
