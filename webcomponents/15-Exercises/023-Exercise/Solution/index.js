customElements.define("ex023-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'define once helper';
  }
});
document.getElementById("demo").innerHTML = "<ex023-el></ex023-el>";
document.getElementById("out").textContent = 'Write defineOnce(name, Ctor) guard.';
