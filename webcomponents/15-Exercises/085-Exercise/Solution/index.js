customElements.define("ex085-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Star rating click';
  }
});
document.getElementById("demo").innerHTML = "<ex085-el></ex085-el>";
document.getElementById("out").textContent = 'Set value 1–5 on click.';
