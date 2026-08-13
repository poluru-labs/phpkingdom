customElements.define("ex068-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Intersection lazy define';
  }
});
document.getElementById("demo").innerHTML = "<ex068-el></ex068-el>";
document.getElementById("out").textContent = 'Sketch IO → import → define.';
