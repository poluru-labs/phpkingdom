customElements.define("ex070-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Host context active';
  }
});
document.getElementById("demo").innerHTML = "<ex070-el></ex070-el>";
document.getElementById("out").textContent = ':host([active]) border style.';
