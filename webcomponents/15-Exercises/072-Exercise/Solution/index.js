customElements.define("ex072-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Detail payload id';
  }
});
document.getElementById("demo").innerHTML = "<ex072-el></ex072-el>";
document.getElementById("out").textContent = 'Emit {id:1} in event.detail.';
