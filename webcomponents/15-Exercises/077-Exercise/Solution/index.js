customElements.define("ex077-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Accessible name';
  }
});
document.getElementById("demo").innerHTML = "<ex077-el></ex077-el>";
document.getElementById("out").textContent = 'Set ariaLabel via internals.';
