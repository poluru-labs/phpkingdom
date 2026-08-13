customElements.define("ex088-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Breadcrumb slot';
  }
});
document.getElementById("demo").innerHTML = "<ex088-el></ex088-el>";
document.getElementById("out").textContent = 'Default slot for crumb links.';
