customElements.define("ex096-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Locale hello';
  }
});
document.getElementById("demo").innerHTML = "<ex096-el></ex096-el>";
document.getElementById("out").textContent = 'Hello based on lang attribute.';
