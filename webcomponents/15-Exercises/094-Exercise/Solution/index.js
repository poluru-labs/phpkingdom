customElements.define("ex094-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Color swatch';
  }
});
document.getElementById("demo").innerHTML = "<ex094-el></ex094-el>";
document.getElementById("out").textContent = 'Background from color attribute.';
