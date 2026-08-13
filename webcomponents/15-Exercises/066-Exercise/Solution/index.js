customElements.define("ex066-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Playwright pierce';
  }
});
document.getElementById("demo").innerHTML = "<ex066-el></ex066-el>";
document.getElementById("out").textContent = 'Write locator with >> piercing.';
