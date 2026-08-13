customElements.define("ex035-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Light DOM vs shadow';
  }
});
document.getElementById("demo").innerHTML = "<ex035-el></ex035-el>";
document.getElementById("out").textContent = 'Explain where children live with a demo.';
