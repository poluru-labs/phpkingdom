customElements.define("ex086-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Accordion section';
  }
});
document.getElementById("demo").innerHTML = "<ex086-el></ex086-el>";
document.getElementById("out").textContent = 'Toggle open on header click.';
