customElements.define("ex095-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Theme toggle';
  }
});
document.getElementById("demo").innerHTML = "<ex095-el></ex095-el>";
document.getElementById("out").textContent = 'Toggle data-theme on documentElement.';
