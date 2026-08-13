customElements.define("ex025-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'AbortController listeners';
  }
});
document.getElementById("demo").innerHTML = "<ex025-el></ex025-el>";
document.getElementById("out").textContent = 'Add window listener with signal; abort on disconnect.';
