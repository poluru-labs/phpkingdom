customElements.define("ex033-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Lazy import idea';
  }
});
document.getElementById("demo").innerHTML = "<ex033-el></ex033-el>";
document.getElementById("out").textContent = 'Document dynamic import of a component module.';
