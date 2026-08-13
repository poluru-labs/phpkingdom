customElements.define("ex076-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'fieldset disabled callback';
  }
});
document.getElementById("demo").innerHTML = "<ex076-el></ex076-el>";
document.getElementById("out").textContent = 'Implement formDisabledCallback.';
