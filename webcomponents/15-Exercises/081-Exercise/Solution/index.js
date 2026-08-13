customElements.define("ex081-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Copy button component';
  }
});
document.getElementById("demo").innerHTML = "<ex081-el></ex081-el>";
document.getElementById("out").textContent = 'Copy attribute text to clipboard.';
