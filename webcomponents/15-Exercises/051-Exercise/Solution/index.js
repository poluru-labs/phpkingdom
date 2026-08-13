customElements.define("ex051-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Form name serialization';
  }
});
document.getElementById("demo").innerHTML = "<ex051-el></ex051-el>";
document.getElementById("out").textContent = 'Include FACE control in FormData.';
