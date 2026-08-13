customElements.define("hello-world", class extends HTMLElement {
  connectedCallback() { this.textContent = "Hello"; }
});
document.getElementById("demo").innerHTML = "<hello-world></hello-world>";
document.getElementById("out").textContent = "done";
