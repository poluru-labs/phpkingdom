customElements.define("ex078-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Dialog open API';
  }
});
document.getElementById("demo").innerHTML = "<ex078-el></ex078-el>";
document.getElementById("out").textContent = 'open property shows/hides panel.';
