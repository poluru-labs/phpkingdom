customElements.define("tick-el", class extends HTMLElement {
  connectedCallback() {
    this._id = setInterval(() => {
      this.textContent = "t=" + Date.now() % 100000;
    }, 200);
  }
  disconnectedCallback() {
    clearInterval(this._id);
    document.getElementById("out").textContent = "timer cleared";
  }
});
const el = document.createElement("tick-el");
document.getElementById("box").append(el);
document.getElementById("rm").onclick = () => el.remove();
