customElements.define("ex006-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'attributeChanged log';
  }
});
document.getElementById("demo").innerHTML = "<ex006-el></ex006-el>";
document.getElementById("out").textContent = 'Log old→new when value changes.';
