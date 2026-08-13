customElements.define("ex067-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Idle warm work';
  }
});
document.getElementById("demo").innerHTML = "<ex067-el></ex067-el>";
document.getElementById("out").textContent = 'Defer work with requestIdleCallback.';
