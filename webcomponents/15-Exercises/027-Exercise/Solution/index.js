customElements.define("ex027-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Click counter element';
  }
});
document.getElementById("demo").innerHTML = "<ex027-el></ex027-el>";
document.getElementById("out").textContent = 'Increment on each host click.';
