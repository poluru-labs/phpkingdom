customElements.define("ex009-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Clone template into shadow';
  }
});
document.getElementById("demo").innerHTML = "<ex009-el></ex009-el>";
document.getElementById("out").textContent = 'Stamp a <template> into attachShadow.';
