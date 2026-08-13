customElements.define("ex091-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Password show toggle';
  }
});
document.getElementById("demo").innerHTML = "<ex091-el></ex091-el>";
document.getElementById("out").textContent = 'Toggle input type in shadow.';
