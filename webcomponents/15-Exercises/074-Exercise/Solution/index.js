customElements.define("ex074-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Dataset mode';
  }
});
document.getElementById("demo").innerHTML = "<ex074-el></ex074-el>";
document.getElementById("out").textContent = 'Read data-mode on host.';
