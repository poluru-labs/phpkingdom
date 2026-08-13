customElements.define("ex097-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Safe HTML policy note';
  }
});
document.getElementById("demo").innerHTML = "<ex097-el></ex097-el>";
document.getElementById("out").textContent = 'Avoid innerHTML with untrusted strings.';
