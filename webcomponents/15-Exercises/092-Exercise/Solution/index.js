customElements.define("ex092-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Character counter';
  }
});
document.getElementById("demo").innerHTML = "<ex092-el></ex092-el>";
document.getElementById("out").textContent = 'Count input length vs maxlength.';
