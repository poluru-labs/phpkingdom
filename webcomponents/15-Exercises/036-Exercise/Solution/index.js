customElements.define("ex036-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Fallback slot content';
  }
});
document.getElementById("demo").innerHTML = "<ex036-el></ex036-el>";
document.getElementById("out").textContent = 'Show fallback when nothing slotted.';
