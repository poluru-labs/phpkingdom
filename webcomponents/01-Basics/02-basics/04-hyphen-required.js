try {
  customElements.define("nohyphen", class extends HTMLElement {});
} catch (e) {
  document.getElementById("out").textContent = e.name + ": " + e.message;
}
