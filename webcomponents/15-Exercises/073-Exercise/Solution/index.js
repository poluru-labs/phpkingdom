customElements.define("ex073-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'cancelable save event';
  }
});
document.getElementById("demo").innerHTML = "<ex073-el></ex073-el>";
document.getElementById("out").textContent = 'preventDefault veto pattern.';
