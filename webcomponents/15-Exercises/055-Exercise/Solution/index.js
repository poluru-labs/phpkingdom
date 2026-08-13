customElements.define("ex055-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Nested components';
  }
});
document.getElementById("demo").innerHTML = "<ex055-el></ex055-el>";
document.getElementById("out").textContent = 'Parent custom element containing child CE.';
