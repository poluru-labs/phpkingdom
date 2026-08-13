customElements.define("ex069-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Shared sheet theme';
  }
});
document.getElementById("demo").innerHTML = "<ex069-el></ex069-el>";
document.getElementById("out").textContent = 'Two elements one stylesheet.';
