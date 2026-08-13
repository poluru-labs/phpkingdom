customElements.define("re-el", class extends HTMLElement {
  constructor() {
    super();
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = '<button id="inner">Inner</button>';
  }
});
document.querySelector("re-el").addEventListener("click", (e) => {
  document.getElementById("out").textContent =
    "target=" + e.target.localName + "\ncomposedPath[0]=" +
    (e.composedPath()[0].id || e.composedPath()[0].localName);
});
