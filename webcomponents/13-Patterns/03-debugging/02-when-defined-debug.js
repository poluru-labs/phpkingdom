customElements.whenDefined("x-el").then(() => {
  document.getElementById("out").textContent = "ready";
});
customElements.define("x-el", class extends HTMLElement {});
