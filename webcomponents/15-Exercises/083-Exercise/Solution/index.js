customElements.define("ex083-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Badge count';
  }
});
document.getElementById("demo").innerHTML = "<ex083-el></ex083-el>";
document.getElementById("out").textContent = 'Display count attribute.';
