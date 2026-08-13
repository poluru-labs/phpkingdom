customElements.define("ex038-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Event bubbles to parent';
  }
});
document.getElementById("demo").innerHTML = "<ex038-el></ex038-el>";
document.getElementById("out").textContent = 'Parent node listens for bubbled custom event.';
