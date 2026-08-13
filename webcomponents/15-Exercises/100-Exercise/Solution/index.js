customElements.define("ex100-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'README checklist';
  }
});
document.getElementById("demo").innerHTML = "<ex100-el></ex100-el>";
document.getElementById("out").textContent = 'Checklist: a11y, events, docs, tests.';
