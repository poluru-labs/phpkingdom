customElements.define("ex028-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Name tag attribute';
  }
});
document.getElementById("demo").innerHTML = "<ex028-el></ex028-el>";
document.getElementById("out").textContent = "Render getAttribute('name') in shadow.";
