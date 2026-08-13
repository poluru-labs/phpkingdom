customElements.define("val-watch", class extends HTMLElement {
  static get observedAttributes() { return ["value"]; }
  attributeChangedCallback(n, o, v) {
    this.textContent = "value=" + v;
    document.getElementById("out").textContent = o + " → " + v;
  }
});
document.getElementById("bump").onclick = () => {
  const el = document.querySelector("val-watch");
  el.setAttribute("value", String(Number(el.getAttribute("value")) + 1));
};
