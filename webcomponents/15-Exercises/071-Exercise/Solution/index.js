customElements.define("ex071-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Slot empty attribute';
  }
});
document.getElementById("demo").innerHTML = "<ex071-el></ex071-el>";
document.getElementById("out").textContent = 'Set empty attr when no assigned nodes.';
