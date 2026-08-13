customElements.define("ex011-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Named title slot';
  }
});
document.getElementById("demo").innerHTML = "<ex011-el></ex011-el>";
document.getElementById("out").textContent = 'Support slot=title and default body slot.';
