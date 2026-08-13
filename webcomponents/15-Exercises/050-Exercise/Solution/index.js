customElements.define("ex050-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Icon part';
  }
});
document.getElementById("demo").innerHTML = "<ex050-el></ex050-el>";
document.getElementById("out").textContent = 'Expose part=icon for sizing.';
