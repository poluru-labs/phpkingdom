let n = 0;
customElements.define("re-el", class extends HTMLElement {
  connectedCallback() { n++; document.getElementById("out").textContent = "connects: " + n; }
});
const el = document.createElement("re-el");
document.body.append(el);
el.remove();
document.body.append(el);
