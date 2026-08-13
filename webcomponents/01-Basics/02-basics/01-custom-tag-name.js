try {
  customElements.define("bad", class extends HTMLElement {});
} catch (e) {
  document.getElementById("out").textContent = e.message;
}
