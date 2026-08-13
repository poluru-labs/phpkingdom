customElements.define("ex042-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Busy host state';
  }
});
document.getElementById("demo").innerHTML = "<ex042-el></ex042-el>";
document.getElementById("out").textContent = ':host([busy]) opacity style.';
