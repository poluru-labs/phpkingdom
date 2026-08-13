customElements.define("ex013-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Boolean open attribute';
  }
});
document.getElementById("demo").innerHTML = "<ex013-el></ex013-el>";
document.getElementById("out").textContent = 'Implement get/set open reflecting attribute.';
