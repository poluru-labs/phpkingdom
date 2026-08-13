customElements.define("ex080-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Toast event';
  }
});
document.getElementById("demo").innerHTML = "<ex080-el></ex080-el>";
document.getElementById("out").textContent = 'Emit toast event with message detail.';
