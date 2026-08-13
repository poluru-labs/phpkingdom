customElements.define("ex004-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'disconnectedCallback cleanup';
  }
});
document.getElementById("demo").innerHTML = "<ex004-el></ex004-el>";
document.getElementById("out").textContent = 'Clear an interval in disconnectedCallback.';
