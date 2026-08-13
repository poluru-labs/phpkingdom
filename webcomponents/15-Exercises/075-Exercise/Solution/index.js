customElements.define("ex075-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Boolean disabled FACE';
  }
});
document.getElementById("demo").innerHTML = "<ex075-el></ex075-el>";
document.getElementById("out").textContent = 'Reflect disabled to inner input.';
