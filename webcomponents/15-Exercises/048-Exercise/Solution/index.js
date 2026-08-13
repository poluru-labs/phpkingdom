customElements.define("ex048-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Template list stamp';
  }
});
document.getElementById("demo").innerHTML = "<ex048-el></ex048-el>";
document.getElementById("out").textContent = 'Clone template 3 times into a list.';
