customElements.define("ex003-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'connectedCallback message';
  }
});
document.getElementById("demo").innerHTML = "<ex003-el></ex003-el>";
document.getElementById("out").textContent = 'On connect, set text to Connected.';
