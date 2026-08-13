customElements.define("ex052-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'reportValidity demo';
  }
});
document.getElementById("demo").innerHTML = "<ex052-el></ex052-el>";
document.getElementById("out").textContent = 'Call internals.reportValidity().';
