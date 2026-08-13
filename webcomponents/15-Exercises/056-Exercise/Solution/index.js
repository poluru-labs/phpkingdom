customElements.define("ex056-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Document public API';
  }
});
document.getElementById("demo").innerHTML = "<ex056-el></ex056-el>";
document.getElementById("out").textContent = 'List attrs/events/slots for a card.';
