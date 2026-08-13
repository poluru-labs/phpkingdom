customElements.define("ex007-el", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = "<p>Inside shadow</p>";
  }
});
document.getElementById("demo").innerHTML = "<ex007-el></ex007-el>";
document.getElementById("out").textContent = "open shadow created";
