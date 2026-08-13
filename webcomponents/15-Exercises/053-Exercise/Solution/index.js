customElements.define("ex053-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Keyboard activation';
  }
});
document.getElementById("demo").innerHTML = "<ex053-el></ex053-el>";
document.getElementById("out").textContent = 'Toggle on Enter/Space.';
