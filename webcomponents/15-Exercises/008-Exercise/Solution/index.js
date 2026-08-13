customElements.define("ex008-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Closed shadow root';
  }
});
document.getElementById("demo").innerHTML = "<ex008-el></ex008-el>";
document.getElementById("out").textContent = 'Show element.shadowRoot is null when closed.';
