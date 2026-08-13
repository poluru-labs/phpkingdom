customElements.define("ex079-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Tabs sketch';
  }
});
document.getElementById("demo").innerHTML = "<ex079-el></ex079-el>";
document.getElementById("out").textContent = 'Named slots for tab buttons + panels (simple).';
