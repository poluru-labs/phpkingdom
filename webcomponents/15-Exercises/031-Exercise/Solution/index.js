customElements.define("ex031-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'internals role switch';
  }
});
document.getElementById("demo").innerHTML = "<ex031-el></ex031-el>";
document.getElementById("out").textContent = 'Build a switch with ariaChecked.';
