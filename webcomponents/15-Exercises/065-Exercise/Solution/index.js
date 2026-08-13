customElements.define("ex065-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'axe-core sketch';
  }
});
document.getElementById("demo").innerHTML = "<ex065-el></ex065-el>";
document.getElementById("out").textContent = 'Show axe.run(el) expectation.';
