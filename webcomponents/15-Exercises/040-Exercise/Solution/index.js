customElements.define("ex040-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Retargeting observation';
  }
});
document.getElementById("demo").innerHTML = "<ex040-el></ex040-el>";
document.getElementById("out").textContent = 'Compare e.target outside vs inside.';
