customElements.define("misc-ready", class extends HTMLElement {});
customElements.whenDefined("misc-ready").then(() => {
  document.getElementById("out").textContent = "ready";
});
