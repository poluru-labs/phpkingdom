customElements.define("once-el", class extends HTMLElement {});
try {
  customElements.define("once-el", class extends HTMLElement {});
} catch (e) {
  document.getElementById("out").textContent = e.name + ": already defined";
}
