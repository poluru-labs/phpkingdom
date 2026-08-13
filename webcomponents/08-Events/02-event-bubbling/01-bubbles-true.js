customElements.define("bubble-el", class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = "<button>Bubble</button>";
    this.querySelector("button").onclick = () => {
      this.dispatchEvent(new CustomEvent("ping", { bubbles: true, detail: 1 }));
    };
  }
});
document.getElementById("outer").addEventListener("ping", () => {
  document.getElementById("out").textContent = "caught on ancestor";
});
