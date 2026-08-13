customElements.define("ex099-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Version attribute';
  }
});
document.getElementById("demo").innerHTML = "<ex099-el></ex099-el>";
document.getElementById("out").textContent = 'Expose version property string.';
