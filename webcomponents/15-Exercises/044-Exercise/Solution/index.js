customElements.define("ex044-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Number value property';
  }
});
document.getElementById("demo").innerHTML = "<ex044-el></ex044-el>";
document.getElementById("out").textContent = 'Parse attribute value as Number.';
