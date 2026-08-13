customElements.define("ex061-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Lit list map';
  }
});
document.getElementById("demo").innerHTML = "<ex061-el></ex061-el>";
document.getElementById("out").textContent = 'Render array with html map.';
