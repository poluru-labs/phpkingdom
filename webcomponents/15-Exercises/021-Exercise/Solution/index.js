customElements.define("ex021-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = '::slotted(p)';
  }
});
document.getElementById("demo").innerHTML = "<ex021-el></ex021-el>";
document.getElementById("out").textContent = 'Color slotted paragraphs from shadow CSS.';
