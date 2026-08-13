customElements.define("ex016-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'composed event from shadow';
  }
});
document.getElementById("demo").innerHTML = "<ex016-el></ex016-el>";
document.getElementById("out").textContent = 'Button in shadow emits composed custom event.';
