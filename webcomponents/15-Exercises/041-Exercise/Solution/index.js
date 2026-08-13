customElements.define("ex041-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Design token chip';
  }
});
document.getElementById("demo").innerHTML = "<ex041-el></ex041-el>";
document.getElementById("out").textContent = 'Chip using --ds-accent.';
