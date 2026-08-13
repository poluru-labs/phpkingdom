customElements.define("ex082-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Avatar initials';
  }
});
document.getElementById("demo").innerHTML = "<ex082-el></ex082-el>";
document.getElementById("out").textContent = 'Show initials from name attr.';
