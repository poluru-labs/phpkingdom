customElements.define("notify-el", class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = "<button>Emit</button>";
    this.querySelector("button").onclick = () => {
      this.dispatchEvent(new CustomEvent("notify", { detail: { ok: true }, bubbles: true }));
    };
  }
});
document.querySelector("notify-el").addEventListener("notify", (e) => {
  document.getElementById("out").textContent = JSON.stringify(e.detail);
});
