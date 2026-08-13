customElements.define("ex034-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Avoid double define';
  }
});
document.getElementById("demo").innerHTML = "<ex034-el></ex034-el>";
document.getElementById("out").textContent = 'Catch error on second define of same name.';
