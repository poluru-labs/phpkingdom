customElements.define("ex010-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Default slot card';
  }
});
document.getElementById("demo").innerHTML = "<ex010-el></ex010-el>";
document.getElementById("out").textContent = 'Project light DOM via <slot>.';
