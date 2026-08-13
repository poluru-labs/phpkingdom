customElements.define("ex030-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'setValidity required';
  }
});
document.getElementById("demo").innerHTML = "<ex030-el></ex030-el>";
document.getElementById("out").textContent = 'Mark invalid when empty.';
