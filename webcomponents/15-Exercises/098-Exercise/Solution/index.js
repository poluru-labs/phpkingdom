customElements.define("ex098-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Error boundary idea';
  }
});
document.getElementById("demo").innerHTML = "<ex098-el></ex098-el>";
document.getElementById("out").textContent = 'Catch render errors and show fallback.';
