customElements.define("ex063-el", class extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Unit test fixture sketch';
  }
});
document.getElementById("demo").innerHTML = "<ex063-el></ex063-el>";
document.getElementById("out").textContent = 'Write a fixture setup snippet.';
