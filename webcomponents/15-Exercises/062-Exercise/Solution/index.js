customElements.define("ex062-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'classMap idea';
  }
});
document.getElementById("demo").innerHTML = "<ex062-el></ex062-el>";
document.getElementById("out").textContent = 'Show classMap snippet usage.';
