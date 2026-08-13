customElements.define("ex089-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Pagination next event';
  }
});
document.getElementById("demo").innerHTML = "<ex089-el></ex089-el>";
document.getElementById("out").textContent = 'Emit next when button clicked.';
