customElements.define("ex005-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'observedAttributes color';
  }
});
document.getElementById("demo").innerHTML = "<ex005-el></ex005-el>";
document.getElementById("out").textContent = 'Observe color and set style.color.';
