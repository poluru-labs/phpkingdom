customElements.define("ex020-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = '::part button';
  }
});
document.getElementById("demo").innerHTML = "<ex020-el></ex020-el>";
document.getElementById("out").textContent = 'Expose part=button and style from outside.';
