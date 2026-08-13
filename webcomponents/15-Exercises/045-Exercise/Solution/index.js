customElements.define("ex045-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'toggleAttribute API';
  }
});
document.getElementById("demo").innerHTML = "<ex045-el></ex045-el>";
document.getElementById("out").textContent = 'Use toggleAttribute for boolean attrs.';
