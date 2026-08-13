customElements.define("ex018-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = ':host display block';
  }
});
document.getElementById("demo").innerHTML = "<ex018-el></ex018-el>";
document.getElementById("out").textContent = 'Style :host as block with padding.';
