customElements.define("ex014-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Reflect label property';
  }
});
document.getElementById("demo").innerHTML = "<ex014-el></ex014-el>";
document.getElementById("out").textContent = 'Sync label property with label attribute.';
