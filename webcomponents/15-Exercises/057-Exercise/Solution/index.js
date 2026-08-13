customElements.define("ex057-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'SSR declarative shadow';
  }
});
document.getElementById("demo").innerHTML = "<ex057-el></ex057-el>";
document.getElementById("out").textContent = 'Use shadowrootmode template.';
