customElements.define("ex024-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'whenDefined usage';
  }
});
document.getElementById("demo").innerHTML = "<ex024-el></ex024-el>";
document.getElementById("out").textContent = 'await whenDefined before calling a method.';
