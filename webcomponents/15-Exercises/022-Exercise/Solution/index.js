customElements.define("ex022-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Constructable stylesheet';
  }
});
document.getElementById("demo").innerHTML = "<ex022-el></ex022-el>";
document.getElementById("out").textContent = 'Share one CSSStyleSheet via adoptedStyleSheets.';
