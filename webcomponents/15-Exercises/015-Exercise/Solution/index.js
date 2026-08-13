customElements.define("ex015-el", class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = "<button>Go</button>";
    this.querySelector("button").onclick = () => {
      this.dispatchEvent(new CustomEvent("notify", { detail: { ok: true }, bubbles: true }));
    };
  }
});
const el = document.createElement("ex015-el");
el.addEventListener("notify", (e) => {
  document.getElementById("out").textContent = JSON.stringify(e.detail);
});
document.getElementById("demo").append(el);
