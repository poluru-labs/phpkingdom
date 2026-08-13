customElements.define("ex093-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Tag input sketch';
  }
});
document.getElementById("demo").innerHTML = "<ex093-el></ex093-el>";
document.getElementById("out").textContent = 'Add chips from input Enter.';
