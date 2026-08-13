customElements.define("ex019-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'CSS variable accent';
  }
});
document.getElementById("demo").innerHTML = "<ex019-el></ex019-el>";
document.getElementById("out").textContent = 'Use var(--accent) for text color.';
