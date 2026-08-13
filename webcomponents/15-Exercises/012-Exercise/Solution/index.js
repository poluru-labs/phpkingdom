customElements.define("ex012-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'slotchange counter';
  }
});
document.getElementById("demo").innerHTML = "<ex012-el></ex012-el>";
document.getElementById("out").textContent = 'Display assignedNodes length on slotchange.';
