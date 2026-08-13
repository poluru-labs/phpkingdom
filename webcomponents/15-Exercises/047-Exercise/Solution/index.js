customElements.define("ex047-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Upgrade existing element';
  }
});
document.getElementById("demo").innerHTML = "<ex047-el></ex047-el>";
document.getElementById("out").textContent = 'Define after element already in DOM.';
