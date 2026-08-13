customElements.define("ex054-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'tabIndex focusable host';
  }
});
document.getElementById("demo").innerHTML = "<ex054-el></ex054-el>";
document.getElementById("out").textContent = 'Make host focusable.';
