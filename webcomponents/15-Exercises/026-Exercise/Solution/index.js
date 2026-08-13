customElements.define("ex026-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Toggle panel component';
  }
});
document.getElementById("demo").innerHTML = "<ex026-el></ex026-el>";
document.getElementById("out").textContent = 'Toggle [open] hides/shows body slot.';
