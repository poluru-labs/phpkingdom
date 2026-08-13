customElements.define("ex043-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Remove listener on disconnect';
  }
});
document.getElementById("demo").innerHTML = "<ex043-el></ex043-el>";
document.getElementById("out").textContent = 'No leaked click handlers.';
