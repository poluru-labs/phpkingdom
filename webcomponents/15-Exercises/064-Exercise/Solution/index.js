customElements.define("ex064-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Assert shadow button';
  }
});
document.getElementById("demo").innerHTML = "<ex064-el></ex064-el>";
document.getElementById("out").textContent = 'Test idea: query shadow button exists.';
