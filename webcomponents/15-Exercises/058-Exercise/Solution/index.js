customElements.define("ex058-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Hydration caution note';
  }
});
document.getElementById("demo").innerHTML = "<ex058-el></ex058-el>";
document.getElementById("out").textContent = 'Write a note page on not wiping DSD.';
