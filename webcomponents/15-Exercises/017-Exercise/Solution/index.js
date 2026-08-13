customElements.define("ex017-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Listen composedPath';
  }
});
document.getElementById("demo").innerHTML = "<ex017-el></ex017-el>";
document.getElementById("out").textContent = 'Print first 3 composedPath names on click.';
