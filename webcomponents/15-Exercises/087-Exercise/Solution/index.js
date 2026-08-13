customElements.define("ex087-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Tooltip host title';
  }
});
document.getElementById("demo").innerHTML = "<ex087-el></ex087-el>";
document.getElementById("out").textContent = 'Show title attribute in shadow.';
