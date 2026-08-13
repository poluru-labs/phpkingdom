customElements.define("ex084-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Progress value';
  }
});
document.getElementById("demo").innerHTML = "<ex084-el></ex084-el>";
document.getElementById("out").textContent = 'Show value/max as text.';
