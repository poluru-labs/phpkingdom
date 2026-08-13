customElements.define("ex060-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Lit greet name';
  }
});
document.getElementById("demo").innerHTML = "<ex060-el></ex060-el>";
document.getElementById("out").textContent = 'Lit element reading name attribute.';
