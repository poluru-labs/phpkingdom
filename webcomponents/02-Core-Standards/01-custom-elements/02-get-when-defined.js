customElements.define("x-ready", class extends HTMLElement {});
customElements.whenDefined("x-ready").then(() => {
  document.getElementById("out").textContent =
    "defined: " + customElements.get("x-ready").name;
});
