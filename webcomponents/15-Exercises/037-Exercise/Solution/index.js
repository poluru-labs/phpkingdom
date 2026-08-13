customElements.define("ex037-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Multiple named slots';
  }
});
document.getElementById("demo").innerHTML = "<ex037-el></ex037-el>";
document.getElementById("out").textContent = 'header/main/footer slots.';
