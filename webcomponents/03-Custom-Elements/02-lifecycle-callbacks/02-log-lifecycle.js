const log = [];
customElements.define("life-el", class extends HTMLElement {
  connectedCallback() { log.push("connected"); render(); }
  disconnectedCallback() { log.push("disconnected"); render(); }
});
function render() { document.getElementById("out").textContent = log.join(" → "); }
const el = document.createElement("life-el");
document.getElementById("host").append(el);
setTimeout(() => el.remove(), 50);
