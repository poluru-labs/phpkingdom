customElements.define("ex029-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'FACE setFormValue';
  }
});
document.getElementById("demo").innerHTML = "<ex029-el></ex029-el>";
document.getElementById("out").textContent = 'Form-associated input writing FormData.';
