customElements.define("ex049-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Custom select-like API';
  }
});
document.getElementById("demo").innerHTML = "<ex049-el></ex049-el>";
document.getElementById("out").textContent = 'value property + change event (simple).';
