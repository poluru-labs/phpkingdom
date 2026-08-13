customElements.define("ex046-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Query inside shadow';
  }
});
document.getElementById("demo").innerHTML = "<ex046-el></ex046-el>";
document.getElementById("out").textContent = 'Read #label text from shadowRoot.';
