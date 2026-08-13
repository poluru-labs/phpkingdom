customElements.define("ex090-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Search box submit';
  }
});
document.getElementById("demo").innerHTML = "<ex090-el></ex090-el>";
document.getElementById("out").textContent = 'Emit search with query detail.';
