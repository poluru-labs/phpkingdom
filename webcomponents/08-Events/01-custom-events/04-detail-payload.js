class DetailBtn extends HTMLElement {
  connectedCallback() {
    this.innerHTML = "<button>Emit</button>";
    this.querySelector("button").onclick = () => {
      this.dispatchEvent(new CustomEvent("pick", { detail: { id: 7 }, bubbles: true }));
    };
  }
}
customElements.define("detail-btn", DetailBtn);
document.querySelector("detail-btn").addEventListener("pick", (e) => {
  document.getElementById("out").textContent = JSON.stringify(e.detail);
});
