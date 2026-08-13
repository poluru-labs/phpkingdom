customElements.define("ex039-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Non-composed stays inside';
  }
});
document.getElementById("demo").innerHTML = "<ex039-el></ex039-el>";
document.getElementById("out").textContent = 'Demonstrate event not leaving shadow.';
